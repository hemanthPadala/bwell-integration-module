import * as logApi from "@opentelemetry/api-logs";
import { BWellTransactionResult } from "../../results/index.js";
import { Logger } from "../logger.js";
import { Severity } from "../severity.js";
export declare class OTelLogger implements Logger {
    #private;
    constructor(severity: Severity, logger: logApi.Logger, name: string);
    name(): string;
    severity(): Severity;
    verbose<D>(message: string, data?: D): void;
    debug<D>(message: string, data?: D): void;
    info<D>(message: string, data?: D): void;
    warn<D>(message: string, data?: D): void;
    error<D>(message: string, data?: D | undefined): void;
    error(message: string, error?: Error): void;
    error<D>(message: string, result: BWellTransactionResult<D>): void;
    fatal<D>(message: string, data?: D): void;
    static otelSeverityNumber(severity: Severity): logApi.SeverityNumber;
}
