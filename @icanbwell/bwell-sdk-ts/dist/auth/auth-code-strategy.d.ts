import { IdentityManager } from "../api/base/identity/index.js";
import { SdkConfig } from "../config/index.js";
import { LoggerProvider } from "../logger/index.js";
import { AuthTokens } from "../models/identity/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { AuthenticateErrors, AuthStrategy } from "./auth-strategy.js";
import { Credentials } from "./credentials.js";
export declare class AuthCodeStrategy implements AuthStrategy {
    #private;
    constructor(sdkConfig: SdkConfig, identityManager: IdentityManager, loggerProvider?: LoggerProvider);
    authenticate(credentials: Credentials): Promise<BWellTransactionResult<AuthTokens, AuthenticateErrors>>;
}
