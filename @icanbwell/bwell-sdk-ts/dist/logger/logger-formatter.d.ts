import { Severity } from "./severity.js";
/**
 * Interface to be used when building custom log formatters.
 */
export interface LogFormatter {
    /**
     * Returns a tuple containing a formatted message based on the severity, message
     * and name and the data passed.
     *
     * This returns a tuple specifically so it can be spread into a console method
     * that of type log<D>(message: string, data?: D). If data exists, it will be passed
     * as the second argument when used as so:
     *
     * @example
     * console.log(
     *   ...formatter.format(Severity.INFO, 'log message', 'logger-name', {data: 'test'})
     * );
     */
    format<D>(severity: Severity, message: string, name?: string, data?: D): [message: string, data?: D];
}
