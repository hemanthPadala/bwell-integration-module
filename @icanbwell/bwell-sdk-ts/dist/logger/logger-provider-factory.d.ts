import { SdkConfig } from "../config/index.js";
import { Telemetry } from "../telemetry/index.js";
import { LoggerProvider } from "./logger-provider.js";
export declare class LoggerFactory {
    #private;
    createLogProvider(config: SdkConfig, telemetry?: Telemetry): LoggerProvider;
}
