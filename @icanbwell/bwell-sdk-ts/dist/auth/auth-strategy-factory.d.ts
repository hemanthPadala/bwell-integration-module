import { IdentityManager } from "../api/base/identity/identity-manager.js";
import { SdkConfig } from "../config/index.js";
import { LoggerProvider } from "../logger/index.js";
import { AuthStrategy } from "./auth-strategy.js";
import { Credentials } from "./credentials.js";
/**
 * Factory class to create an AuthStrategy based on a user's configuration
 */
export declare class AuthStrategyFactory {
    createAuthStrategy(config: SdkConfig, identityManager: IdentityManager, credentials: Credentials, loggerProvider?: LoggerProvider): AuthStrategy;
}
