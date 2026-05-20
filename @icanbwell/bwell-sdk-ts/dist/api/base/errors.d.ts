import { InvalidTokenError, NetworkError, OperationOutcomeError, UnknownError } from "../../errors/index.js";
/**
 * Standardized error type used by all API operations.
 * @title BaseManagerError
 * @excerpt Standardized error type used by all API operations.
 * @category Errors
 */
export type BaseManagerError = OperationOutcomeError | InvalidTokenError | NetworkError | UnknownError;
