import { LoggerProvider } from "../logger-provider.js";
import { Severity } from "../severity.js";
import { ConsoleLogger } from "./console-logger.js";
export declare class ConsoleLoggerProvider implements LoggerProvider {
    #private;
    constructor(severity?: Severity);
    getLogger(name?: string): ConsoleLogger;
}
