import { LogLevel } from "../enums/log-level.js";
/**
 * Configuration result type
 * @internal
 */
export type SdkConfigurationResult = {
    logLevel: LogLevel | null;
    httpClient: {
        requestTimeout: number | null;
        retry: {
            interval: number;
            attempts: number;
        } | null;
    };
    graphQLClient: {
        apiUrl: string;
        fetchPolicy: string;
        cache: {
            maxSizeBytes: number;
        };
    };
    telemetry: {
        enabled: boolean | null;
        collectorUrl: string;
    };
};
