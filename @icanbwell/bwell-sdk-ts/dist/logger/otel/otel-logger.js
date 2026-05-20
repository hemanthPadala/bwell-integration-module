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
var _OTelLogger_instances, _a, _OTelLogger_name, _OTelLogger_severity, _OTelLogger_logger, _OTelLogger_log;
import * as logApi from "@opentelemetry/api-logs";
import { BWellTransactionResult } from "../../results/index.js";
import { LoggerSeverity, Severity } from "../severity.js";
export class OTelLogger {
    constructor(severity, logger, name) {
        _OTelLogger_instances.add(this);
        _OTelLogger_name.set(this, void 0);
        _OTelLogger_severity.set(this, void 0);
        _OTelLogger_logger.set(this, void 0);
        __classPrivateFieldSet(this, _OTelLogger_name, name, "f");
        __classPrivateFieldSet(this, _OTelLogger_severity, new LoggerSeverity(severity), "f");
        __classPrivateFieldSet(this, _OTelLogger_logger, logger, "f");
    }
    name() {
        return __classPrivateFieldGet(this, _OTelLogger_name, "f");
    }
    severity() {
        return __classPrivateFieldGet(this, _OTelLogger_severity, "f").severity;
    }
    verbose(message, data) {
        __classPrivateFieldGet(this, _OTelLogger_instances, "m", _OTelLogger_log).call(this, Severity.VERBOSE, message, data);
    }
    debug(message, data) {
        __classPrivateFieldGet(this, _OTelLogger_instances, "m", _OTelLogger_log).call(this, Severity.DEBUG, message, data);
    }
    info(message, data) {
        __classPrivateFieldGet(this, _OTelLogger_instances, "m", _OTelLogger_log).call(this, Severity.INFO, message, data);
    }
    warn(message, data) {
        __classPrivateFieldGet(this, _OTelLogger_instances, "m", _OTelLogger_log).call(this, Severity.WARN, message, data);
    }
    error(message, data) {
        let logData;
        if (data instanceof BWellTransactionResult) {
            logData = {
                error: data.failure() ? data.error().message : data.data(),
            };
        }
        if (data instanceof Error) {
            logData = { error: data.message };
        }
        if (logData === undefined) {
            logData = data;
        }
        __classPrivateFieldGet(this, _OTelLogger_instances, "m", _OTelLogger_log).call(this, Severity.ERROR, message, logData);
    }
    fatal(message, data) {
        __classPrivateFieldGet(this, _OTelLogger_instances, "m", _OTelLogger_log).call(this, Severity.FATAL, message, data);
    }
    static otelSeverityNumber(severity) {
        switch (severity) {
            case Severity.VERBOSE:
                return logApi.SeverityNumber.TRACE;
            case Severity.DEBUG:
                return logApi.SeverityNumber.DEBUG;
            case Severity.INFO:
                return logApi.SeverityNumber.INFO;
            case Severity.WARN:
                return logApi.SeverityNumber.WARN;
            case Severity.ERROR:
                return logApi.SeverityNumber.ERROR;
            case Severity.FATAL:
                return logApi.SeverityNumber.FATAL;
            default:
                return logApi.SeverityNumber.UNSPECIFIED;
        }
    }
}
_a = OTelLogger, _OTelLogger_name = new WeakMap(), _OTelLogger_severity = new WeakMap(), _OTelLogger_logger = new WeakMap(), _OTelLogger_instances = new WeakSet(), _OTelLogger_log = function _OTelLogger_log(severity, message, data) {
    if (!__classPrivateFieldGet(this, _OTelLogger_severity, "f").shouldLog(severity)) {
        return;
    }
    __classPrivateFieldGet(this, _OTelLogger_logger, "f").emit({
        timestamp: Date.now(),
        // Severity uses logsApi.SeverityNumber as its values
        // severityNumber: severity as unknown as logApi.SeverityNumber,
        severityNumber: _a.otelSeverityNumber(severity),
        severityText: LoggerSeverity.severityText(severity),
        body: message,
        attributes: data !== null && data !== void 0 ? data : {},
    });
};
