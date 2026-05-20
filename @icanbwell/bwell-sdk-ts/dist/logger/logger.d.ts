import { BWellTransactionResult } from "../results/index.js";
import { Severity } from "./severity.js";
export interface Logger {
    /**
     * Returns the name of the logger
     */
    name(): string | undefined;
    /**
     * Returns the severity of the logger
     */
    severity(): Severity;
    /**
     * Logs a message and optional data when log level is VERBOSE
     *
     * @param {string} message - Message to log
     * @param {object} data - Optional data to log
     */
    verbose<D>(message: string, data?: D): void;
    /**
     * Logs a message and optional data when log level is DEBUG or lower
     *
     * @param {string} message - Message to log
     * @param {object} data - Optional data to log
     */
    debug<D>(message: string, data?: D): void;
    /**
     * Logs a message and optional data when log level is INFO or lower
     *
     * @param {string} message - Message to log
     * @param {object} data - Optional data to log
     */
    info<D>(message: string, data?: D): void;
    /**
     * Logs a message and optional data when log level is WARN or lower
     *
     * @param {string} message - Message to log
     * @param {object} data - Optional data to log
     */
    warn<D>(message: string, data?: D): void;
    /**
     * Logs a message and optional data when log level is ERROR or lower
     *
     * @param {string} message - Message to log
     * @param {object} data - Optional data to log
     */
    error<D>(message: string, data?: D): void;
    error(message: string, error?: Error): void;
    error(message: string, result: BWellTransactionResult<unknown>): void;
    /**
     * Logs a message and optional data when log level is FATAL or lower
     *
     * @param {string} message - Message to log
     * @param {object} data - Optional data to log
     */
    fatal<D>(message: string, data?: D): void;
}
