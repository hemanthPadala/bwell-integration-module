import { InvalidClientKeyError } from "../errors/index.js";
import { Retry } from "../graphql/schema.js";
import { Severity } from "../logger/index.js";
import { SdkConfigurationResult } from "../models/identity/index.js";
import { User } from "../models/user/user.js";
import { BWellTransactionResult } from "../results/index.js";
import { BWellConfig } from "./bwell-config.js";
import { Context } from "./context.js";
export type GraphQLConfig = {
    apiUrl: string;
};
export type TelemetryConfig = {
    collectorUrl: string;
    enabled: boolean;
    timeout: number;
};
export type HttpConfig = {
    timeout: number;
    retryPolicy: Retry;
};
/**
 * Central configuration class used across the SDK. Takes a use supplied BWellConfig
 * and merges defaults and a remote configuration.
 */
export declare class SdkConfig {
    #private;
    readonly bwellConfig: Required<BWellConfig>;
    /**
     * @throws {InvalidClientKeyError}
     */
    private constructor();
    static initialize(config: BWellConfig): BWellTransactionResult<SdkConfig, InvalidClientKeyError>;
    get logLevel(): Severity;
    get graphQL(): GraphQLConfig;
    get telemetry(): TelemetryConfig;
    get http(): HttpConfig;
    get context(): Context;
    setContextUser(user: User): void;
    mergeRemoteConfig(remoteConfig: SdkConfigurationResult | null): void;
}
