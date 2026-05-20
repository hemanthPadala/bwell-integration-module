import { Logger } from "./logger.js";
/**
 * Interface used to provide named loggers to be used in their own scopes
 */
export interface LoggerProvider {
    getLogger(name?: string): Logger;
}
