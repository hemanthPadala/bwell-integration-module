import { LoggerSeverity } from "../severity.js";
/**
 * Returns a log format to be logged like so:
 * [2024-04-30T21:36:36.580Z] INFO (loggername): This is an info log { hello: 'world' }
 */
export class ConsoleFormatter {
    format(severity, message, name, data) {
        const ts = new Date();
        let logMessage = `[${ts.toISOString()}] ${LoggerSeverity.severityText(severity)}`;
        if (name !== undefined) {
            logMessage += ` (${name})`;
        }
        logMessage += `: ${message}`;
        if (data === undefined) {
            return [logMessage];
        }
        return [logMessage, data];
    }
}
