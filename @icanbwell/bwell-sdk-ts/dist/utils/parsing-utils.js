import { IllegalArgumentError, InvalidTokenError } from "../errors/index.js";
import { BWellTransactionResult } from "../index.js";
import { base64Decode } from "./base64.js";
import { isNotNullOrUndefined } from "./type-utils.js";
export function retrieveEnvironmentFromClientKey(clientKey) {
    const decodeClientKeyJson = JSON.parse(base64Decode(clientKey));
    return decodeClientKeyJson["env"];
}
const JWT_PART_SIZE = 3;
/**
 * Returns the JSON parsed payload section of a JWT
 *
 * @param {string} token - token to parse
 * @returns {T} parsed data
 * @throws {InvalidTokenError} - If token is corrupt or cannot be JSON parsed
 */
export function parseJWTPayload(token) {
    const splitToken = token.split(".");
    const tokenPayload = splitToken[1];
    if (tokenPayload === undefined || splitToken.length !== JWT_PART_SIZE) {
        throw new InvalidTokenError("Token is missing data and may be corrupted");
    }
    try {
        const tokenJson = JSON.parse(base64Decode(tokenPayload));
        return tokenJson;
    }
    catch (err) {
        const cause = err;
        throw new InvalidTokenError(`Unable to parse token payload: ${cause.name} - ${cause.message}`);
    }
}
/**
 * Parses a JWT and gets the expiration from the JWT payload.
 *
 * @param {string} token - JWT to parse
 * @returns {number} Expiration date expressed in milliseconds
 * @throws {InvalidTokenError} if token is invalid base64, JWT, JSON paylaod or expiration
 */
export function parseTokenExpiration(token) {
    const tokenJson = parseJWTPayload(token);
    // Parse out the seconds till expiration and convert them to milliseconds.
    const expiration = tokenJson.exp;
    if (typeof expiration !== "number") {
        throw new InvalidTokenError("The access token is missing an expiration date and is most likely corrupted.");
    }
    return expiration * 1000;
}
const CLIENT_PERSON_ID_KEY = "custom:clientFhirPersonId";
const BWELL_FHIR_PERSON_ID_KEY = "custom:bwellFhirPatientId";
/**
 * Parses a JWT and pulls BWell user data from the payload.
 *
 * @param {string} token - JWT to parse
 * @returns {User | null} pulled from the JWT payload
 * @throws {InvalidTokenError} if token is invalid base64, JWT or JSON payload
 */
export function parseUserFromIdToken(token) {
    const idTokenJson = parseJWTPayload(token);
    const bwellFhirPersonId = idTokenJson[BWELL_FHIR_PERSON_ID_KEY];
    const clientFhirPersonId = idTokenJson[CLIENT_PERSON_ID_KEY];
    if (isNotNullOrUndefined(bwellFhirPersonId) &&
        isNotNullOrUndefined(clientFhirPersonId)) {
        return {
            bwellFhirPersonId,
            clientFhirPersonId,
        };
    }
    // A guest JWT payload will be a valid token but without the FHIR IDs.
    return null;
}
/**
 * Parse string to JSON array of coding objects.
 * @param {string} json - JSON array string
 * @returns {Coding[]} parsed coding objects
 * @throws {BWellError} If parsing fails
 * @throw {BWellError} If coding is missing code or system
 */
export function parseJSONCodings(json) {
    // Parse into a JSON:
    let parsed;
    try {
        parsed = JSON.parse(json);
    }
    catch (_a) {
        return BWellTransactionResult.failure(new IllegalArgumentError("Failed to parse JSON"));
    }
    // Validate it is an array:
    if (!Array.isArray(parsed)) {
        return BWellTransactionResult.failure(new IllegalArgumentError("Expected array of codings"));
    }
    // Validate array elements are codings:
    for (const coding of parsed) {
        if (typeof coding.code !== "string") {
            return BWellTransactionResult.failure(new IllegalArgumentError("Invalid coding.code"));
        }
        if (typeof coding.system !== "string") {
            return BWellTransactionResult.failure(new IllegalArgumentError("Invalid coding.system"));
        }
    }
    return BWellTransactionResult.success(parsed);
}
