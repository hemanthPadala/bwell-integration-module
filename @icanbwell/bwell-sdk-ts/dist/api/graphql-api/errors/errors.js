import { OperationOutcomeError } from "../../../errors/index.js";
import { OperationOutcome } from "../../../results/index.js";
import { isNullOrUndefinedOrEmptyString } from "../../../utils/type-utils.js";
/**
 * Checks errors object for an error that should represent an 500 Internal Server Error.
 *
 * We've received errors in the form of the following JSON. This function is meant
 * to catch them:
 *
 * [
 *   {
 *     "message": "Internal Server Error",
 *       "extensions": {
 *         "resource": {
 *           "resourceType": "OperationOutcome",
 *           "issue": [
 *             {
 *               "severity": "error",
 *               "code": "exception"
 *             }
 *           ]
 *         },
 *         "code": "500"
 *       }
 *     }
 *  ]
 *
 *  @param {GraphQLError[]} errors - Errors returned from a GraphQL request
 *  @returns {boolean} - Whether the errors object contains an "500" error
 */
export function hasServerExceptionError(errors) {
    for (const error of errors) {
        const fhirError = getFhirErrorFromGraphQLError(error);
        if (fhirError === null) {
            continue;
        }
        if (fhirError.code === "500") {
            return true;
        }
        for (const issue of fhirError.resource.issue) {
            if (issue.code === "exception") {
                return true;
            }
        }
    }
    return false;
}
/**
 * Flattens all OperationOutcome issues from the provided GraphQLErrors if they
 * are valid FHIR Error types
 *
 * @param {GraphQLError[]} errors - list of errors returned from a graphql query
 * @returns {BWellError | null} Returns null if list does not contain any valid FHIR errors
 */
export function getBwellErrorFromGraphQLResponse(errors = []) {
    const issues = [];
    let hasFhirError = false;
    for (const error of errors) {
        const fhirError = getFhirErrorFromGraphQLError(error);
        if (fhirError === null) {
            continue;
        }
        hasFhirError = true;
        for (const issue of fhirError.resource.issue) {
            issues.push(issue);
        }
    }
    if (!hasFhirError) {
        return null;
    }
    const operationOutcome = new OperationOutcome(issues);
    const result = new OperationOutcomeError(operationOutcome);
    // If there is no message, we will set the message to be the concatenated error messages
    // If that is also empty, we will set the message to be a generic error message
    if (isNullOrUndefinedOrEmptyString(result.message)) {
        const errorMessages = errors.map((e) => e.message).join(", ");
        result.message = isNullOrUndefinedOrEmptyString(errorMessages)
            ? "Unknown error. Contact b.well support for further assistance."
            : errorMessages;
    }
    return result;
}
function getFhirErrorFromGraphQLError(error) {
    const extension = error.extensions;
    const code = extension === null || extension === void 0 ? void 0 : extension.code;
    const resource = extension === null || extension === void 0 ? void 0 : extension.resource;
    if (code === undefined || resource === undefined) {
        return null;
    }
    if (!isValidResource(resource)) {
        return null;
    }
    return {
        code,
        resource,
    };
}
function isValidResource(resource) {
    const issue = resource.issue;
    if (issue === undefined) {
        return false;
    }
    return Array.isArray(issue);
}
