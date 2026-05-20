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
var _OpenTelemetry_instances, _OpenTelemetry_resource, _OpenTelemetry_tracerProvider, _OpenTelemetry_loggerProvider, _OpenTelemetry_initializeResource, _OpenTelemetry_initializeTraceProvider, _OpenTelemetry_initializeLoggerProvider, _OpenTelemetry_registerFetchInstrumentation;
import { W3CTraceContextPropagator } from "@opentelemetry/core";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { Resource } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider, } from "@opentelemetry/sdk-logs";
import { WebTracerProvider } from "@opentelemetry/sdk-trace-web";
import { SEMRESATTRS_DEPLOYMENT_ENVIRONMENT, SEMRESATTRS_SERVICE_NAME, SEMRESATTRS_SERVICE_NAMESPACE, SEMRESATTRS_SERVICE_VERSION, SEMRESATTRS_TELEMETRY_SDK_LANGUAGE, } from "@opentelemetry/semantic-conventions";
import { sdkVersion } from "../utils/index.js";
import { getRuntimeInstrumentation } from "./open-telemetry-instrumentation.js";
export class OpenTelemetry {
    constructor(config) {
        _OpenTelemetry_instances.add(this);
        _OpenTelemetry_resource.set(this, void 0);
        _OpenTelemetry_tracerProvider.set(this, void 0);
        _OpenTelemetry_loggerProvider.set(this, void 0);
        __classPrivateFieldSet(this, _OpenTelemetry_resource, __classPrivateFieldGet(this, _OpenTelemetry_instances, "m", _OpenTelemetry_initializeResource).call(this, config), "f");
        __classPrivateFieldSet(this, _OpenTelemetry_tracerProvider, __classPrivateFieldGet(this, _OpenTelemetry_instances, "m", _OpenTelemetry_initializeTraceProvider).call(this), "f");
        __classPrivateFieldSet(this, _OpenTelemetry_loggerProvider, __classPrivateFieldGet(this, _OpenTelemetry_instances, "m", _OpenTelemetry_initializeLoggerProvider).call(this, config), "f");
        this.fetchInstrumentation = __classPrivateFieldGet(this, _OpenTelemetry_instances, "m", _OpenTelemetry_registerFetchInstrumentation).call(this, config);
    }
    loggerProvider() {
        return __classPrivateFieldGet(this, _OpenTelemetry_loggerProvider, "f");
    }
    resource() {
        return __classPrivateFieldGet(this, _OpenTelemetry_resource, "f");
    }
    tracerProvider() {
        return __classPrivateFieldGet(this, _OpenTelemetry_tracerProvider, "f");
    }
}
_OpenTelemetry_resource = new WeakMap(), _OpenTelemetry_tracerProvider = new WeakMap(), _OpenTelemetry_loggerProvider = new WeakMap(), _OpenTelemetry_instances = new WeakSet(), _OpenTelemetry_initializeResource = function _OpenTelemetry_initializeResource(config) {
    var _a, _b, _c, _d;
    return Resource.default().merge(new Resource({
        [SEMRESATTRS_SERVICE_NAME]: "bwell-sdk-typescript",
        [SEMRESATTRS_SERVICE_VERSION]: sdkVersion(),
        [SEMRESATTRS_TELEMETRY_SDK_LANGUAGE]: "typescript",
        [SEMRESATTRS_SERVICE_NAMESPACE]: "com.bwell",
        [SEMRESATTRS_DEPLOYMENT_ENVIRONMENT]: config.context.env,
        "client.key": config.context.clientKey,
        "user.id": (_b = (_a = config.context.user) === null || _a === void 0 ? void 0 : _a.clientFhirPersonId) !== null && _b !== void 0 ? _b : "",
        "user.bwell-person-id": (_d = (_c = config.context.user) === null || _c === void 0 ? void 0 : _c.bwellFhirPersonId) !== null && _d !== void 0 ? _d : "",
    }));
}, _OpenTelemetry_initializeTraceProvider = function _OpenTelemetry_initializeTraceProvider() {
    const tracerProvider = new WebTracerProvider({
        resource: __classPrivateFieldGet(this, _OpenTelemetry_resource, "f"),
    });
    tracerProvider.register({
        propagator: new W3CTraceContextPropagator(),
    });
    return tracerProvider;
}, _OpenTelemetry_initializeLoggerProvider = function _OpenTelemetry_initializeLoggerProvider(config) {
    const loggerProvider = new LoggerProvider({
        resource: __classPrivateFieldGet(this, _OpenTelemetry_resource, "f"),
    });
    const exporter = new OTLPLogExporter({
        url: `${config.telemetry.collectorUrl}/otlp-http/v1/logs`,
    });
    const processor = new BatchLogRecordProcessor(exporter);
    loggerProvider.addLogRecordProcessor(processor);
    return loggerProvider;
}, _OpenTelemetry_registerFetchInstrumentation = function _OpenTelemetry_registerFetchInstrumentation(config) {
    const fetchInstrumentation = getRuntimeInstrumentation(config);
    if (fetchInstrumentation === null) {
        return null;
    }
    fetchInstrumentation.setTracerProvider(__classPrivateFieldGet(this, _OpenTelemetry_tracerProvider, "f"));
    return fetchInstrumentation;
};
