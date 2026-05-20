var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _SdkConfig_instances, _SdkConfig_loggerSeverity, _SdkConfig_telemetryConfig, _SdkConfig_graphQLConfig, _SdkConfig_httpConfig, _SdkConfig_context, _SdkConfig_mergeLogLevel, _SdkConfig_mergeGraphQLConfig, _SdkConfig_mergeTelemetryConfig, _SdkConfig_mergeHttpConfig, _SdkConfig_mergeDefaultBwellConfig, _SdkConfig_getEnvFromClientKey, _SdkConfig_createDefaultGraphQLConfig, _SdkConfig_createDefaultTelemetryConfig, _SdkConfig_createDefaultHttpConfig, _SdkConfig_createDefaultContext;
import { BWellError, InvalidClientKeyError } from "../errors/index.js";
import { LoggerSeverity } from "../logger/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { retrieveEnvironmentFromClientKey } from "../utils/index.js";
import { DEFAULT_BWELL_CONFIG } from "./bwell-config.js";
/**
 * Central configuration class used across the SDK. Takes a use supplied BWellConfig
 * and merges defaults and a remote configuration.
 */
export class SdkConfig {
    /**
     * @throws {InvalidClientKeyError}
     */
    constructor(bwellConfig) {
        _SdkConfig_instances.add(this);
        _SdkConfig_loggerSeverity.set(this, void 0);
        _SdkConfig_telemetryConfig.set(this, void 0);
        _SdkConfig_graphQLConfig.set(this, void 0);
        _SdkConfig_httpConfig.set(this, void 0);
        _SdkConfig_context.set(this, void 0);
        this.bwellConfig = __classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_mergeDefaultBwellConfig).call(this, bwellConfig);
        __classPrivateFieldSet(this, _SdkConfig_loggerSeverity, LoggerSeverity.severityFromText(this.bwellConfig.logLevel), "f");
        __classPrivateFieldSet(this, _SdkConfig_context, __classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_createDefaultContext).call(this), "f");
        __classPrivateFieldSet(this, _SdkConfig_graphQLConfig, __classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_createDefaultGraphQLConfig).call(this), "f");
        __classPrivateFieldSet(this, _SdkConfig_telemetryConfig, __classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_createDefaultTelemetryConfig).call(this), "f");
        __classPrivateFieldSet(this, _SdkConfig_httpConfig, __classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_createDefaultHttpConfig).call(this), "f");
    }
    static initialize(config) {
        try {
            const sdkConfig = new SdkConfig(config);
            return BWellTransactionResult.success(sdkConfig);
        }
        catch (e) {
            if (BWellError.isBwellError(e)) {
                return BWellTransactionResult.failure(e);
            }
            // We cannot force another error to occur here so we cannot test this
            // But we do want to make sure if we catch a non-bwell error here that
            // we throw it, whatever it could be
            /* istanbul ignore next */
            throw e;
        }
    }
    get logLevel() {
        return __classPrivateFieldGet(this, _SdkConfig_loggerSeverity, "f");
    }
    get graphQL() {
        return __classPrivateFieldGet(this, _SdkConfig_graphQLConfig, "f");
    }
    get telemetry() {
        return __classPrivateFieldGet(this, _SdkConfig_telemetryConfig, "f");
    }
    get http() {
        return __classPrivateFieldGet(this, _SdkConfig_httpConfig, "f");
    }
    get context() {
        return __classPrivateFieldGet(this, _SdkConfig_context, "f");
    }
    setContextUser(user) {
        __classPrivateFieldGet(this, _SdkConfig_context, "f").user = user;
    }
    mergeRemoteConfig(remoteConfig) {
        __classPrivateFieldSet(this, _SdkConfig_loggerSeverity, __classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_mergeLogLevel).call(this, remoteConfig), "f");
        __classPrivateFieldSet(this, _SdkConfig_graphQLConfig, __classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_mergeGraphQLConfig).call(this, remoteConfig), "f");
        __classPrivateFieldSet(this, _SdkConfig_telemetryConfig, Object.freeze(__classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_mergeTelemetryConfig).call(this, remoteConfig)), "f");
        __classPrivateFieldSet(this, _SdkConfig_httpConfig, Object.freeze(__classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_mergeHttpConfig).call(this, remoteConfig)), "f");
    }
}
_SdkConfig_loggerSeverity = new WeakMap(), _SdkConfig_telemetryConfig = new WeakMap(), _SdkConfig_graphQLConfig = new WeakMap(), _SdkConfig_httpConfig = new WeakMap(), _SdkConfig_context = new WeakMap(), _SdkConfig_instances = new WeakSet(), _SdkConfig_mergeLogLevel = function _SdkConfig_mergeLogLevel(remoteConfig) {
    var _a;
    const remoteLogLevel = (_a = remoteConfig === null || remoteConfig === void 0 ? void 0 : remoteConfig.logLevel) !== null && _a !== void 0 ? _a : null;
    if (remoteLogLevel === null) {
        return __classPrivateFieldGet(this, _SdkConfig_loggerSeverity, "f");
    }
    return LoggerSeverity.severityFromText(remoteLogLevel);
}, _SdkConfig_mergeGraphQLConfig = function _SdkConfig_mergeGraphQLConfig(remoteConfig) {
    var _a;
    const remoteGraphQLConfig = (_a = remoteConfig === null || remoteConfig === void 0 ? void 0 : remoteConfig.graphQLClient) !== null && _a !== void 0 ? _a : null;
    if (remoteGraphQLConfig === null) {
        return __classPrivateFieldGet(this, _SdkConfig_graphQLConfig, "f");
    }
    const { apiUrl } = this.bwellConfig.overrides;
    return {
        apiUrl: apiUrl !== null && apiUrl !== void 0 ? apiUrl : remoteGraphQLConfig.apiUrl,
    };
}, _SdkConfig_mergeTelemetryConfig = function _SdkConfig_mergeTelemetryConfig(remoteConfig) {
    var _a, _b;
    const remoteTelemetry = (_a = remoteConfig === null || remoteConfig === void 0 ? void 0 : remoteConfig.telemetry) !== null && _a !== void 0 ? _a : null;
    if (remoteTelemetry === null) {
        return __classPrivateFieldGet(this, _SdkConfig_telemetryConfig, "f");
    }
    const enabled = (_b = remoteTelemetry.enabled) !== null && _b !== void 0 ? _b : __classPrivateFieldGet(this, _SdkConfig_telemetryConfig, "f").enabled;
    // Check validity of collector URL
    if (remoteTelemetry.collectorUrl.endsWith("/")) {
        throw new Error('Telemetry config "collectorUrl" cannot end with a trailing slash.');
    }
    let url;
    try {
        url = new URL(remoteTelemetry.collectorUrl);
    }
    catch (_c) {
        throw new Error('Telemetry config "collectorUrl" malformed/is not a proper URL.');
    }
    if (url.pathname !== "/") {
        throw new Error('Telemetry config "collectorUrl" cannot contain a path.');
    }
    return Object.assign(Object.assign({}, __classPrivateFieldGet(this, _SdkConfig_telemetryConfig, "f")), { enabled, collectorUrl: remoteTelemetry.collectorUrl });
}, _SdkConfig_mergeHttpConfig = function _SdkConfig_mergeHttpConfig(remoteConfig) {
    var _a, _b, _c;
    const remoteHttpConfig = (_a = remoteConfig === null || remoteConfig === void 0 ? void 0 : remoteConfig.httpClient) !== null && _a !== void 0 ? _a : null;
    if (remoteHttpConfig === null) {
        return __classPrivateFieldGet(this, _SdkConfig_httpConfig, "f");
    }
    return {
        timeout: (_b = remoteHttpConfig.requestTimeout) !== null && _b !== void 0 ? _b : __classPrivateFieldGet(this, _SdkConfig_httpConfig, "f").timeout,
        retryPolicy: (_c = remoteHttpConfig.retry) !== null && _c !== void 0 ? _c : __classPrivateFieldGet(this, _SdkConfig_httpConfig, "f").retryPolicy,
    };
}, _SdkConfig_mergeDefaultBwellConfig = function _SdkConfig_mergeDefaultBwellConfig(bwellConfig) {
    return Object.assign(Object.assign({}, DEFAULT_BWELL_CONFIG), bwellConfig);
}, _SdkConfig_getEnvFromClientKey = function _SdkConfig_getEnvFromClientKey() {
    try {
        return retrieveEnvironmentFromClientKey(this.bwellConfig.clientKey);
    }
    catch (_a) {
        throw new InvalidClientKeyError("It appears there is a problem with your Client Key. Contact b.well support for further assistance.");
    }
}, _SdkConfig_createDefaultGraphQLConfig = function _SdkConfig_createDefaultGraphQLConfig() {
    var _a;
    return {
        apiUrl: (_a = this.bwellConfig.overrides.apiUrl) !== null && _a !== void 0 ? _a : `https://api.${__classPrivateFieldGet(this, _SdkConfig_context, "f").env}.icanbwell.com/v1/graphql`,
    };
}, _SdkConfig_createDefaultTelemetryConfig = function _SdkConfig_createDefaultTelemetryConfig() {
    return {
        collectorUrl: "https://collector.services.icanbwell.com",
        enabled: this.bwellConfig.telemetryEnabled,
        timeout: this.bwellConfig.timeout,
    };
}, _SdkConfig_createDefaultHttpConfig = function _SdkConfig_createDefaultHttpConfig() {
    return {
        timeout: this.bwellConfig.timeout,
        retryPolicy: {
            attempts: this.bwellConfig.retryPolicy.attempts,
            interval: this.bwellConfig.retryPolicy.interval,
        },
    };
}, _SdkConfig_createDefaultContext = function _SdkConfig_createDefaultContext() {
    return {
        clientKey: this.bwellConfig.clientKey,
        env: __classPrivateFieldGet(this, _SdkConfig_instances, "m", _SdkConfig_getEnvFromClientKey).call(this),
        user: null,
    };
};
