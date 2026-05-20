import { InstrumentationBase } from "@opentelemetry/instrumentation";
import { SdkConfig } from "../config/sdk-config.js";
export declare function ignoreUrl(url: string): boolean;
export declare function getRuntimeInstrumentation(config: SdkConfig): InstrumentationBase | null;
