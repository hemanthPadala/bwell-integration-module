var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _LoggerFactory_instances, _LoggerFactory_loggerTypeFromBwellConfig;
import { ConsoleLoggerProvider } from "./console/index.js";
import { OTelLoggerProvider } from "./otel/index.js";
export class LoggerFactory {
    constructor() {
        _LoggerFactory_instances.add(this);
    }
    createLogProvider(config, telemetry) {
        const loggerType = __classPrivateFieldGet(this, _LoggerFactory_instances, "m", _LoggerFactory_loggerTypeFromBwellConfig).call(this, config);
        switch (loggerType) {
            case "otel":
                if (telemetry === undefined) {
                    throw new Error('telemetry is required for "otel" logging');
                }
                return new OTelLoggerProvider(config.logLevel, telemetry);
            case "console":
                return new ConsoleLoggerProvider(config.logLevel);
        }
    }
}
_LoggerFactory_instances = new WeakSet(), _LoggerFactory_loggerTypeFromBwellConfig = function _LoggerFactory_loggerTypeFromBwellConfig(config) {
    if (config.telemetry.enabled) {
        return "otel";
    }
    return "console";
};
