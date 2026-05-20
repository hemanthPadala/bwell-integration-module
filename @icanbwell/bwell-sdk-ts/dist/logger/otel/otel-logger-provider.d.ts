import { Telemetry } from "../../telemetry/index.js";
import { LoggerProvider } from "../logger-provider.js";
import { Severity } from "../severity.js";
import { OTelLogger } from "./otel-logger.js";
export declare class OTelLoggerProvider implements LoggerProvider {
    #private;
    constructor(severity: Severity, telemetry: Telemetry);
    getLogger(name?: string): OTelLogger;
}
