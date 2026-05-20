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
export declare function base64Decode(base64String: string): string;
