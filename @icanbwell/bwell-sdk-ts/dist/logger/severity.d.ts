export declare enum Severity {
    VERBOSE = 0,
    DEBUG = 1,
    INFO = 2,
    WARN = 3,
    ERROR = 4,
    FATAL = 5
}
/**
 * Object mapping a severity level number to a readable string
 */
export declare const SeverityText: {
    readonly 0: "VERBOSE";
    readonly 1: "DEBUG";
    readonly 2: "INFO";
    readonly 3: "WARN";
    readonly 4: "ERROR";
    readonly 5: "FATAL";
};
/**
 * Union of the values of the SeverityText object values
 */
export type SeverityText = (typeof SeverityText)[Severity];
/**
 * Class to standardize the usage of logger severity enums.
 */
export declare class LoggerSeverity {
    #private;
    constructor(severity: Severity);
    get severity(): Severity;
    /**
     * Returns if a logger should log at a provided severity level compared to
     * the inner severity
     */
    shouldLog(severity: Severity): boolean;
    /**
     * Return the readable text version of a given severity level
     */
    static severityText(severity: Severity): SeverityText;
    static severityFromText(severityText: SeverityText): Severity;
}
