var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _BwellSdkLanguageManager_graphQlClient;
const ACCEPT_LANGUAGE_HEADER = "accept-language";
/**
 * @private
 * Internal implementation of the Language Manager.
 * This class should not be used directly by consumers.
 */
export class BwellSdkLanguageManager {
    constructor(graphqlClient) {
        _BwellSdkLanguageManager_graphQlClient.set(this, void 0);
        __classPrivateFieldSet(this, _BwellSdkLanguageManager_graphQlClient, graphqlClient, "f");
    }
    setLanguage(language) {
        __classPrivateFieldGet(this, _BwellSdkLanguageManager_graphQlClient, "f").setHeader(ACCEPT_LANGUAGE_HEADER, language);
    }
    getLanguage() {
        var _a;
        const headers = __classPrivateFieldGet(this, _BwellSdkLanguageManager_graphQlClient, "f").requestConfig.headers;
        /**
         * Asserting the type of headers as object here because when using the setHeaders method,
         * the header key value pair is injected as a record into the object.
         * https://github.com/graffle-js/graffle/blob/graphql-request/src/legacy/classes/GraphQLClient.ts#L250
         */
        return ((_a = headers === null || headers === void 0 ? void 0 : headers[ACCEPT_LANGUAGE_HEADER]) !== null && _a !== void 0 ? _a : null);
    }
}
_BwellSdkLanguageManager_graphQlClient = new WeakMap();
