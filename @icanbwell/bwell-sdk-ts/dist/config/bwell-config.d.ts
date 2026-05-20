import { Retry } from "../graphql/schema.js";
import type { Language } from "../language/language-manager.js";
import { LogLevel } from "../models/enums/index.js";
import { TokenStorage } from "../tokens/token-storage.js";
import type { Nullable } from "../utils/type-utils.js";
/**
 * Configuration options for BWellSDK
 * @title BWellConfig
 * @excerpt Configuration options for BWellSDK
 
 */
export type BWellConfig = {
    clientKey: string;
    logLevel?: LogLevel;
    timeout?: number;
    retryPolicy?: Retry;
    telemetryEnabled?: boolean;
    tokenStorage?: TokenStorage;
    /**
     * Language to be passed into the `accept-language` header into the sdk requests.
     * Supported values:
     * - **"en"**: English [accept-language: 'en'].
     * - **"es"**: Spanish. [accept-language: 'es']
     * - **`null`**: Indicates no specific language preference. [no `accept-language` wil be set explicitly]
     *
     * Limitation:
     * - Setting the language does not guarantee a response in the specified language, as not all queries support translation at the moment.
     *
     * If `null` or the `language` property is not provided, the browser will automatically set the `Accept-Language`
     * header based on the user's language preferences
     *
     * @default null
     */
    language?: Nullable<Language>;
    overrides?: {
        /**
         * Base URL for the BWell API.
         * If not provided, the SDK will use the URL returned by remote configuration.
         * NOTE: Changing this setting will override remote configuration.
         */
        apiUrl?: Nullable<string>;
    };
};
export declare const DEFAULT_BWELL_CONFIG: Required<Omit<BWellConfig, "clientKey">>;
