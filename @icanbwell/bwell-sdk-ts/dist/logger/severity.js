var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _LoggerSeverity_severity;
export var Severity;
(function (Severity) {
    Severity[Severity["VERBOSE"] = 0] = "VERBOSE";
    Severity[Severity["DEBUG"] = 1] = "DEBUG";
    Severity[Severity["INFO"] = 2] = "INFO";
    Severity[Severity["WARN"] = 3] = "WARN";
    Severity[Severity["ERROR"] = 4] = "ERROR";
    Severity[Severity["FATAL"] = 5] = "FATAL";
})(Severity || (Severity = {}));
/**
 * Object mapping a severity level number to a readable string
 */
export const SeverityText = {
    [Severity.VERBOSE]: "VERBOSE",
    [Severity.DEBUG]: "DEBUG",
    [Severity.INFO]: "INFO",
    [Severity.WARN]: "WARN",
    [Severity.ERROR]: "ERROR",
    [Severity.FATAL]: "FATAL",
};
/**
 * Class to standardize the usage of logger severity enums.
 */
export class LoggerSeverity {
    constructor(severity) {
        /**
         * Severity level to compare against
         */
        _LoggerSeverity_severity.set(this, void 0);
        __classPrivateFieldSet(this, _LoggerSeverity_severity, severity, "f");
    }
    get severity() {
        return __classPrivateFieldGet(this, _LoggerSeverity_severity, "f");
    }
    /**
     * Returns if a logger should log at a provided severity level compared to
     * the inner severity
     */
    shouldLog(severity) {
        return severity >= __classPrivateFieldGet(this, _LoggerSeverity_severity, "f");
    }
    /**
     * Return the readable text version of a given severity level
     */
    static severityText(severity) {
        return SeverityText[severity];
    }
    static severityFromText(severityText) {
        switch (severityText) {
            case "VERBOSE":
                return Severity.VERBOSE;
            case "DEBUG":
                return Severity.DEBUG;
            case "INFO":
                return Severity.INFO;
            case "WARN":
                return Severity.WARN;
            case "ERROR":
                return Severity.ERROR;
            case "FATAL":
                return Severity.FATAL;
            default:
                throw new Error(`Invalid severity text: ${severityText}`);
        }
    }
}
_LoggerSeverity_severity = new WeakMap();
