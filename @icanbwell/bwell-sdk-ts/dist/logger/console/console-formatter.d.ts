import { LogFormatter } from "../logger-formatter.js";
import { Severity } from "../severity.js";
/**
 * Returns a log format to be logged like so:
 * [2024-04-30T21:36:36.580Z] INFO (loggername): This is an info log { hello: 'world' }
 */
export declare class ConsoleFormatter implements LogFormatter {
    format<D>(severity: Severity, message: string, name?: string, data?: D | undefined): [message: string, data?: D];
}
