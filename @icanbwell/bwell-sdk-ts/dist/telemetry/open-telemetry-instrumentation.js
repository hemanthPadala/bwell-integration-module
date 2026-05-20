import { XMLHttpRequestInstrumentation } from "@opentelemetry/instrumentation-xml-http-request";
import { executeForRuntime } from "../utils/index.js";
const SERVICE_URL_BASE = "https?://api-gateway.[a-zA-Z]+.icanbwell.com";
// These regex's will test false for any url that is not a bwell api url
const IGNORE_URL_REGEX = new RegExp(`^(?!${SERVICE_URL_BASE})`);
export function ignoreUrl(url) {
    // This regex tests that a url DOES NOT match a bwell url
    return IGNORE_URL_REGEX.test(url);
}
export function getRuntimeInstrumentation(config) {
    return executeForRuntime({
        node: () => {
            /**
             * For now we are disabling request instrumentation for Node.js runtimes
             * (UndiciInstrumentation).
             *
             * Below is the implementation needed for instrumenting network requests
             * in a Node.js environment.
             *
             * This uses the `UndiciInstrumentation` class provided by the "@opentelemetry/instrumentation-undici"
             * package
             *
             * return new UndiciInstrumentation({
             *   ignoreRequestHook: (req) => {
             *     return ignoreUrl(req.origin);
             *   },
             * });
             */
            return null;
        },
        browser: () => {
            return new XMLHttpRequestInstrumentation({
                ignoreUrls: [IGNORE_URL_REGEX],
                propagateTraceHeaderCorsUrls: [config.graphQL.apiUrl],
            });
        },
    });
}
