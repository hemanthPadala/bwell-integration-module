import { InMemoryTokenStorage } from "../tokens/token-storage.js";
export const DEFAULT_BWELL_CONFIG = {
    logLevel: "ERROR",
    timeout: 30000,
    retryPolicy: {
        attempts: 3,
        interval: 1000,
    },
    telemetryEnabled: false,
    tokenStorage: new InMemoryTokenStorage(),
    language: null,
    overrides: {
        apiUrl: null,
    },
};
