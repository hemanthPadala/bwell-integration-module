import { TracerProvider } from "@opentelemetry/api";
import type * as logsAPI from "@opentelemetry/api-logs";
import { Resource } from "@opentelemetry/resources";
export interface Telemetry {
    resource(): Resource;
    tracerProvider(): TracerProvider;
    loggerProvider(): logsAPI.LoggerProvider;
}
