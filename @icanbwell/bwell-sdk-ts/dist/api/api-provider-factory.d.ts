import { SdkConfig } from "../config/index.js";
import { LoggerProvider } from "../logger/index.js";
import { TokenManager } from "../tokens/index.js";
import { ApiProvider } from "./base/api-provider.js";
export declare class ApiProviderFactory {
    createApiProvider(config: SdkConfig, loggerProvider: LoggerProvider, tokenManager?: TokenManager): ApiProvider;
}
