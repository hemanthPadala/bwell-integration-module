import { IdentityManager } from "../api/base/identity/index.js";
import { BWellError, InvalidTokenError, OperationOutcomeError } from "../errors/index.js";
import { LoggerProvider } from "../logger/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { TokenManager } from "./token-manager.js";
import { TokenStorage } from "./token-storage.js";
export type TokenManagerConfig = {
    accessToken: string;
    idToken: string;
    clientKey: string;
    refreshToken: string;
};
export declare class JWTTokenManager implements TokenManager {
    #private;
    private constructor();
    /**
     * Instantiates a new JWTTokenManager after parsing and validating the provided
     * accessToken.
     *
     * This static method publicly takes the place of new JWTTokenManager() for
     * the purposes of returning a BWellTransactionResult with potential failures
     * since you shouldn't return anything from the constructor other than a JWTTokenManager
     *
     * @returns {BWellTransactionResult<JWTTokenManager, InvalidTokenError>}
     */
    static initialize(config: TokenManagerConfig, identManager: IdentityManager, loggerProvider?: LoggerProvider, tokenStorage?: TokenStorage): Promise<BWellTransactionResult<JWTTokenManager, InvalidTokenError | BWellError>>;
    getAccessToken(): Promise<BWellTransactionResult<string, OperationOutcomeError | InvalidTokenError>>;
    getIdToken(): Promise<string | undefined>;
    refreshAccessToken(): Promise<BWellTransactionResult<null, OperationOutcomeError | InvalidTokenError>>;
}
