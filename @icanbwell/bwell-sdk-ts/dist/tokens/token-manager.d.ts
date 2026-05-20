import { InvalidTokenError, OperationOutcomeError } from "../errors/index.js";
import { BWellTransactionResult } from "../results/index.js";
export declare const ID_TOKEN_STORAGE_KEY = "idToken";
export declare const CLIENT_KEY_STORAGE_KEY = "clientKey";
export declare const ACCESS_TOKEN_STORAGE_KEY = "accessToken";
export declare const REFRESH_TOKEN_STORAGE_KEY = "refreshToken";
export declare const EXPRIATION_TOKEN_STORAGE_KEY = "expiration";
export interface TokenManager {
    getAccessToken(): Promise<BWellTransactionResult<string, OperationOutcomeError | InvalidTokenError>>;
    refreshAccessToken(): Promise<BWellTransactionResult<null, OperationOutcomeError | InvalidTokenError>>;
    getIdToken(): Promise<string | undefined>;
}
