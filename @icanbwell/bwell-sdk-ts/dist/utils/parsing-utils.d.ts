import { IllegalArgumentError } from "../errors/index.js";
import { BWellTransactionResult } from "../index.js";
import type { Coding, User } from "../models/index.js";
export declare function retrieveEnvironmentFromClientKey(clientKey: string): string;
/**
 * Returns the JSON parsed payload section of a JWT
 *
 * @param {string} token - token to parse
 * @returns {T} parsed data
 * @throws {InvalidTokenError} - If token is corrupt or cannot be JSON parsed
 */
export declare function parseJWTPayload<T>(token: string): T;
/**
 * Parses a JWT and gets the expiration from the JWT payload.
 *
 * @param {string} token - JWT to parse
 * @returns {number} Expiration date expressed in milliseconds
 * @throws {InvalidTokenError} if token is invalid base64, JWT, JSON paylaod or expiration
 */
export declare function parseTokenExpiration(token: string): number;
/**
 * Parses a JWT and pulls BWell user data from the payload.
 *
 * @param {string} token - JWT to parse
 * @returns {User | null} pulled from the JWT payload
 * @throws {InvalidTokenError} if token is invalid base64, JWT or JSON payload
 */
export declare function parseUserFromIdToken(token: string): User | null;
/**
 * Parse string to JSON array of coding objects.
 * @param {string} json - JSON array string
 * @returns {Coding[]} parsed coding objects
 * @throws {BWellError} If parsing fails
 * @throw {BWellError} If coding is missing code or system
 */
export declare function parseJSONCodings(json: string): BWellTransactionResult<Coding[], IllegalArgumentError>;
