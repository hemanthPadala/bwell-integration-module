var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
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
var _OAuthStrategy_identityManager, _OAuthStrategy_logger, _OAuthStrategy_sdkConfig;
import { InvalidCredentialsTypeError } from "../errors/index.js";
import { ConsoleLoggerProvider, } from "../logger/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { isOauthCredentials } from "./credentials.js";
export class OAuthStrategy {
    constructor(sdkConfig, identityManager, loggerProvider = new ConsoleLoggerProvider()) {
        _OAuthStrategy_identityManager.set(this, void 0);
        _OAuthStrategy_logger.set(this, void 0);
        _OAuthStrategy_sdkConfig.set(this, void 0);
        __classPrivateFieldSet(this, _OAuthStrategy_identityManager, identityManager, "f");
        __classPrivateFieldSet(this, _OAuthStrategy_sdkConfig, sdkConfig, "f");
        __classPrivateFieldSet(this, _OAuthStrategy_logger, loggerProvider.getLogger("OAuthStrategy"), "f");
    }
    authenticate(credentials) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!isOauthCredentials(credentials)) {
                __classPrivateFieldGet(this, _OAuthStrategy_logger, "f").error("Incorrect credentials type provided to OAuthStrategy");
                return BWellTransactionResult.failure(new InvalidCredentialsTypeError("Expected OAuthCredentials", credentials));
            }
            __classPrivateFieldGet(this, _OAuthStrategy_logger, "f").verbose("authenticating via OAuth strategy...");
            const authResults = yield __classPrivateFieldGet(this, _OAuthStrategy_identityManager, "f").authenticateWithOauth({
                jweToken: credentials.token,
                clientKey: __classPrivateFieldGet(this, _OAuthStrategy_sdkConfig, "f").context.clientKey,
            });
            __classPrivateFieldGet(this, _OAuthStrategy_logger, "f").verbose("finished OAuth authentication");
            return authResults;
        });
    }
}
_OAuthStrategy_identityManager = new WeakMap(), _OAuthStrategy_logger = new WeakMap(), _OAuthStrategy_sdkConfig = new WeakMap();
