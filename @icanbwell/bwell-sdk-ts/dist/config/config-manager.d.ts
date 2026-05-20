import { IdentityManager } from "../api/base/identity/index.js";
import { InvalidClientKeyError, OperationOutcomeError } from "../errors/index.js";
import { LoggerProvider } from "../logger/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { BWellConfig } from "./bwell-config.js";
import { SdkConfig } from "./sdk-config.js";
export declare class ConfigManager {
    #private;
    constructor(identityManager: IdentityManager, loggerProvider?: LoggerProvider);
    /**
     * Creates an SDKConfig from a user provided BWellConfig. Requests a client's
     * remote config from the IdentityManager and merges the results into the SDKConfig
     *
     * @throws {InvalidClientKeyError | OperationOutcomeError} Error if clientKey is invalid
     */
    initialize(config: BWellConfig): Promise<BWellTransactionResult<SdkConfig, InvalidClientKeyError | OperationOutcomeError>>;
}
