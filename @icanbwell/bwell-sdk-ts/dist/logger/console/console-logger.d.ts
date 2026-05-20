import { BWellTransactionResult } from "../../results/index.js";
import { Logger } from "../logger.js";
import { Severity } from "../severity.js";
/**
 * Implementation of Logger interface which wraps the standard js console
 */
export declare class ConsoleLogger implements Logger {
    #private;
    constructor(severity: Severity, name?: string);
    name(): string | undefined;
    severity(): Severity;
    verbose<D>(message: string, data?: D): void;
    debug<D>(message: string, data?: D): void;
    info<D>(message: string, data?: D): void;
    warn<D>(message: string, data?: D): void;
    error<D>(message: string, data?: D | undefined): void;
    error(message: string, error?: Error): void;
    error<D>(message: string, result: BWellTransactionResult<D>): void;
    fatal<D>(message: string, data?: D): void;
}
