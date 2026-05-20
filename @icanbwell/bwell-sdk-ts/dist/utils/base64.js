import { getRuntime } from "./runtime.js";
/**
 * Decodes a Base64 encoded string to a utf-8 encoded string.
 *
 * Node.js and Browser runtimes have different API's for decoding Base64 encoded
 * strings so a runtime check is necessary.
 *
 * atob and btoa are deprecated in Node.js so we need to use Buffer.from
 * @see https://nodejs.org/api/buffer.html#bufferatobdata
 *
 * The Buffer API is not available in browswer runtimes, so using atob is required
 */
export function base64Decode(base64String) {
    switch (getRuntime()) {
        case "node":
            return Buffer.from(base64String, "base64").toString("utf-8");
        case "browser":
            // @see https://developer.mozilla.org/en-US/docs/Web/API/atob
            return atob(base64String);
    }
}
