import { GraphQLError } from "graphql/error";
import { OperationOutcomeError } from "../../../errors/index.js";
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
export declare function hasServerExceptionError(errors: GraphQLError[]): boolean;
/**
 * Flattens all OperationOutcome issues from the provided GraphQLErrors if they
 * are valid FHIR Error types
 *
 * @param {GraphQLError[]} errors - list of errors returned from a graphql query
 * @returns {BWellError | null} Returns null if list does not contain any valid FHIR errors
 */
export declare function getBwellErrorFromGraphQLResponse(errors?: GraphQLError[]): OperationOutcomeError | null;
