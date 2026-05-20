import { SdkConfig } from "../config/index.js";
import { LoggerProvider } from "../logger/index.js";
import { IdentityManager } from "./base/identity/identity-manager.js";
export declare class IdentityManagerFactory {
    createIdentityManager(config: SdkConfig, loggerProvider: LoggerProvider): IdentityManager;
}
