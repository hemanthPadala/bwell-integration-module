import { InstrumentationBase } from "@opentelemetry/instrumentation";
import { Resource } from "@opentelemetry/resources";
import { LoggerProvider } from "@opentelemetry/sdk-logs";
import { WebTracerProvider } from "@opentelemetry/sdk-trace-web";
import { SdkConfig } from "../config/index.js";
import { Telemetry } from "./telemetry.js";
export declare class OpenTelemetry implements Telemetry {
    #private;
    readonly fetchInstrumentation: InstrumentationBase | null;
    constructor(config: SdkConfig);
    loggerProvider(): LoggerProvider;
    resource(): Resource;
    tracerProvider(): WebTracerProvider;
}
