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
var _AuthCodeStrategy_identityManager, _AuthCodeStrategy_logger, _AuthCodeStrategy_sdkConfig;
import { InvalidCredentialsTypeError } from "../errors/index.js";
import { ConsoleLoggerProvider, } from "../logger/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { isAuthCodeCredentials } from "./credentials.js";
export class AuthCodeStrategy {
    constructor(sdkConfig, identityManager, loggerProvider = new ConsoleLoggerProvider()) {
        _AuthCodeStrategy_identityManager.set(this, void 0);
        _AuthCodeStrategy_logger.set(this, void 0);
        _AuthCodeStrategy_sdkConfig.set(this, void 0);
        __classPrivateFieldSet(this, _AuthCodeStrategy_identityManager, identityManager, "f");
        __classPrivateFieldSet(this, _AuthCodeStrategy_sdkConfig, sdkConfig, "f");
        __classPrivateFieldSet(this, _AuthCodeStrategy_logger, loggerProvider.getLogger("AuthCodeStrategy"), "f");
    }
    authenticate(credentials) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!isAuthCodeCredentials(credentials)) {
                __classPrivateFieldGet(this, _AuthCodeStrategy_logger, "f").error("Incorrect credentials type provided to AuthCodeStrategy");
                return BWellTransactionResult.failure(new InvalidCredentialsTypeError("Expected AuthCodeCredentials", credentials));
            }
            __classPrivateFieldGet(this, _AuthCodeStrategy_logger, "f").verbose("authenticating via AuthCode strategy...");
            const authResults = yield __classPrivateFieldGet(this, _AuthCodeStrategy_identityManager, "f").authenticateWithAuthCode({
                authCode: credentials.authCode,
                clientKey: __classPrivateFieldGet(this, _AuthCodeStrategy_sdkConfig, "f").context.clientKey,
            });
            __classPrivateFieldGet(this, _AuthCodeStrategy_logger, "f").verbose("finished AuthCode authentication");
            return authResults;
        });
    }
}
_AuthCodeStrategy_identityManager = new WeakMap(), _AuthCodeStrategy_logger = new WeakMap(), _AuthCodeStrategy_sdkConfig = new WeakMap();
