import { ConsoleLoggerProvider } from "../logger/index.js";
import { AuthCodeStrategy } from "./auth-code-strategy.js";
import { isAuthCodeCredentials, isOauthCredentials, isUserPassCredentials, } from "./credentials.js";
import { OAuthStrategy } from "./oauth-strategy.js";
import { UsernamePasswordStrategy } from "./username-password-strategy.js";
/**
 * Factory class to create an AuthStrategy based on a user's configuration
 */
export class AuthStrategyFactory {
    createAuthStrategy(config, identityManager, credentials, loggerProvider = new ConsoleLoggerProvider()) {
        if (isUserPassCredentials(credentials)) {
            return new UsernamePasswordStrategy(config, identityManager, loggerProvider);
        }
        if (isOauthCredentials(credentials)) {
            return new OAuthStrategy(config, identityManager, loggerProvider);
        }
        if (isAuthCodeCredentials(credentials)) {
            return new AuthCodeStrategy(config, identityManager, loggerProvider);
        }
        throw new Error("Invalid credentials type provided; expected UserPassCredentials, OauthCredentials or AuthCodeCredentials.");
    }
}
