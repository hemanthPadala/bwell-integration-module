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
var _ConsoleLogger_name, _ConsoleLogger_severity, _ConsoleLogger_formatter;
import { BWellTransactionResult } from "../../results/index.js";
import { LoggerSeverity, Severity } from "../severity.js";
import { ConsoleFormatter } from "./console-formatter.js";
/**
 * Implementation of Logger interface which wraps the standard js console
 */
export class ConsoleLogger {
    constructor(severity, name) {
        _ConsoleLogger_name.set(this, void 0);
        _ConsoleLogger_severity.set(this, void 0);
        _ConsoleLogger_formatter.set(this, void 0);
        __classPrivateFieldSet(this, _ConsoleLogger_severity, new LoggerSeverity(severity), "f");
        __classPrivateFieldSet(this, _ConsoleLogger_name, name, "f");
        __classPrivateFieldSet(this, _ConsoleLogger_formatter, new ConsoleFormatter(), "f");
    }
    name() {
        return __classPrivateFieldGet(this, _ConsoleLogger_name, "f");
    }
    severity() {
        return __classPrivateFieldGet(this, _ConsoleLogger_severity, "f").severity;
    }
    verbose(message, data) {
        if (__classPrivateFieldGet(this, _ConsoleLogger_severity, "f").shouldLog(Severity.VERBOSE)) {
            console.debug(...__classPrivateFieldGet(this, _ConsoleLogger_formatter, "f").format(Severity.VERBOSE, message, __classPrivateFieldGet(this, _ConsoleLogger_name, "f"), data));
        }
    }
    debug(message, data) {
        if (__classPrivateFieldGet(this, _ConsoleLogger_severity, "f").shouldLog(Severity.DEBUG)) {
            console.debug(...__classPrivateFieldGet(this, _ConsoleLogger_formatter, "f").format(Severity.DEBUG, message, __classPrivateFieldGet(this, _ConsoleLogger_name, "f"), data));
        }
    }
    info(message, data) {
        if (__classPrivateFieldGet(this, _ConsoleLogger_severity, "f").shouldLog(Severity.INFO)) {
            console.info(...__classPrivateFieldGet(this, _ConsoleLogger_formatter, "f").format(Severity.INFO, message, __classPrivateFieldGet(this, _ConsoleLogger_name, "f"), data));
        }
    }
    warn(message, data) {
        if (__classPrivateFieldGet(this, _ConsoleLogger_severity, "f").shouldLog(Severity.WARN)) {
            console.warn(...__classPrivateFieldGet(this, _ConsoleLogger_formatter, "f").format(Severity.WARN, message, __classPrivateFieldGet(this, _ConsoleLogger_name, "f"), data));
        }
    }
    error(message, data) {
        let logData = data;
        if (data instanceof BWellTransactionResult) {
            logData = data.failure() ? data.error() : data.data();
        }
        if (__classPrivateFieldGet(this, _ConsoleLogger_severity, "f").shouldLog(Severity.ERROR)) {
            console.error(...__classPrivateFieldGet(this, _ConsoleLogger_formatter, "f").format(Severity.ERROR, message, __classPrivateFieldGet(this, _ConsoleLogger_name, "f"), logData));
        }
    }
    fatal(message, data) {
        if (__classPrivateFieldGet(this, _ConsoleLogger_severity, "f").shouldLog(Severity.FATAL)) {
            console.error(...__classPrivateFieldGet(this, _ConsoleLogger_formatter, "f").format(Severity.FATAL, message, __classPrivateFieldGet(this, _ConsoleLogger_name, "f"), data));
        }
    }
}
_ConsoleLogger_name = new WeakMap(), _ConsoleLogger_severity = new WeakMap(), _ConsoleLogger_formatter = new WeakMap();
