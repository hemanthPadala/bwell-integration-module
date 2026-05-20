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
var _JWTTokenManager_instances, _a, _JWTTokenManager_identityManager, _JWTTokenManager_logger, _JWTTokenManager_tokenStorage, _JWTTokenManager_parseTokenExpiration, _JWTTokenManager_getExpiration, _JWTTokenManager_isAccessTokenExpired, _JWTTokenManager_refreshAccessToken;
import { BWellError, InvalidTokenError, } from "../errors/index.js";
import { ConsoleLoggerProvider, } from "../logger/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { isUndefined, parseTokenExpiration } from "../utils/index.js";
import { ACCESS_TOKEN_STORAGE_KEY, CLIENT_KEY_STORAGE_KEY, EXPRIATION_TOKEN_STORAGE_KEY, ID_TOKEN_STORAGE_KEY, REFRESH_TOKEN_STORAGE_KEY, } from "./token-manager.js";
import { InMemoryTokenStorage } from "./token-storage.js";
export class JWTTokenManager {
    constructor(config, identManager, loggerProvider, tokenStorage) {
        _JWTTokenManager_instances.add(this);
        _JWTTokenManager_identityManager.set(this, void 0);
        _JWTTokenManager_logger.set(this, void 0);
        _JWTTokenManager_tokenStorage.set(this, void 0);
        __classPrivateFieldSet(this, _JWTTokenManager_identityManager, identManager, "f");
        __classPrivateFieldSet(this, _JWTTokenManager_logger, loggerProvider.getLogger("TokenManager"), "f");
        __classPrivateFieldSet(this, _JWTTokenManager_tokenStorage, tokenStorage, "f");
    }
    /**
     * Instantiates a new JWTTokenManager after parsing and validating the provided
     * accessToken.
     *
     * This static method publicly takes the place of new JWTTokenManager() for
     * the purposes of returning a BWellTransactionResult with potential failures
     * since you shouldn't return anything from the constructor other than a JWTTokenManager
     *
     * @returns {BWellTransactionResult<JWTTokenManager, InvalidTokenError>}
     */
    static initialize(config_1, identManager_1) {
        return __awaiter(this, arguments, void 0, function* (config, identManager, loggerProvider = new ConsoleLoggerProvider(), tokenStorage = new InMemoryTokenStorage()) {
            const expirationResult = __classPrivateFieldGet(_a, _a, "m", _JWTTokenManager_parseTokenExpiration).call(_a, config.accessToken);
            if (expirationResult.failure()) {
                return expirationResult.intoFailure();
            }
            const tokenManager = new _a(Object.assign(Object.assign({}, config), { expiration: expirationResult.data() }), identManager, loggerProvider, tokenStorage);
            try {
                yield tokenStorage.setMany([
                    [ID_TOKEN_STORAGE_KEY, config.idToken],
                    [CLIENT_KEY_STORAGE_KEY, config.clientKey],
                    [ACCESS_TOKEN_STORAGE_KEY, config.accessToken],
                    [REFRESH_TOKEN_STORAGE_KEY, config.refreshToken],
                    [EXPRIATION_TOKEN_STORAGE_KEY, expirationResult.data().toISOString()],
                ]);
            }
            catch (e) {
                return BWellTransactionResult.failure(new BWellError("Failed to set tokens in token storage", { cause: e }));
            }
            return BWellTransactionResult.success(tokenManager);
        });
    }
    getAccessToken() {
        return __awaiter(this, void 0, void 0, function* () {
            const tokenIsExpired = yield __classPrivateFieldGet(this, _JWTTokenManager_instances, "m", _JWTTokenManager_isAccessTokenExpired).call(this);
            if (tokenIsExpired) {
                const refreshResults = yield __classPrivateFieldGet(this, _JWTTokenManager_instances, "m", _JWTTokenManager_refreshAccessToken).call(this);
                if (refreshResults.failure()) {
                    return refreshResults.intoFailure();
                }
            }
            const accessToken = yield __classPrivateFieldGet(this, _JWTTokenManager_tokenStorage, "f").get("accessToken");
            if (isUndefined(accessToken)) {
                return BWellTransactionResult.failure(new InvalidTokenError("accessToken not found in token storage"));
            }
            return BWellTransactionResult.success(accessToken);
        });
    }
    getIdToken() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield __classPrivateFieldGet(this, _JWTTokenManager_tokenStorage, "f").get("idToken");
        });
    }
    refreshAccessToken() {
        return __awaiter(this, void 0, void 0, function* () {
            return __classPrivateFieldGet(this, _JWTTokenManager_instances, "m", _JWTTokenManager_refreshAccessToken).call(this);
        });
    }
}
_a = JWTTokenManager, _JWTTokenManager_identityManager = new WeakMap(), _JWTTokenManager_logger = new WeakMap(), _JWTTokenManager_tokenStorage = new WeakMap(), _JWTTokenManager_instances = new WeakSet(), _JWTTokenManager_parseTokenExpiration = function _JWTTokenManager_parseTokenExpiration(accessToken) {
    try {
        const parsedExpirationTime = parseTokenExpiration(accessToken);
        return BWellTransactionResult.success(new Date(parsedExpirationTime));
    }
    catch (e) {
        // If an error that we don't expect is caught, log it and re-throw it
        // Its quite difficult to trigger an error that is not a BWellError in tests
        // so we cannot test the case where an unexpected error is caught.
        /* istanbul ignore next */
        if (!BWellError.isBwellError(e)) {
            throw e;
        }
        return BWellTransactionResult.failure(e);
    }
}, _JWTTokenManager_getExpiration = function _JWTTokenManager_getExpiration() {
    return __awaiter(this, void 0, void 0, function* () {
        const expirationString = yield __classPrivateFieldGet(this, _JWTTokenManager_tokenStorage, "f").get("expiration");
        if (isUndefined(expirationString)) {
            throw new Error("expiration not found in token storage");
        }
        return new Date(expirationString);
    });
}, _JWTTokenManager_isAccessTokenExpired = function _JWTTokenManager_isAccessTokenExpired() {
    return __awaiter(this, void 0, void 0, function* () {
        const expirationDate = yield __classPrivateFieldGet(this, _JWTTokenManager_instances, "m", _JWTTokenManager_getExpiration).call(this);
        const expirationTime = expirationDate.getTime();
        const now = Date.now();
        return expirationTime < now;
    });
}, _JWTTokenManager_refreshAccessToken = function _JWTTokenManager_refreshAccessToken() {
    return __awaiter(this, void 0, void 0, function* () {
        __classPrivateFieldGet(this, _JWTTokenManager_logger, "f").verbose("refreshing access token...");
        const [refreshToken, clientKey] = yield Promise.all([
            __classPrivateFieldGet(this, _JWTTokenManager_tokenStorage, "f").get("refreshToken"),
            __classPrivateFieldGet(this, _JWTTokenManager_tokenStorage, "f").get("clientKey"),
        ]);
        if (isUndefined(refreshToken) || isUndefined(clientKey)) {
            return BWellTransactionResult.failure(new InvalidTokenError("refreshToken or clientKey not found in token storage"));
        }
        const results = yield __classPrivateFieldGet(this, _JWTTokenManager_identityManager, "f").refreshAccessToken({
            refreshToken: refreshToken,
            clientKey: clientKey,
        });
        __classPrivateFieldGet(this, _JWTTokenManager_logger, "f").verbose("refreshing access token complete");
        if (results.failure()) {
            return results.intoFailure();
        }
        const refreshAccessTokenData = results.data();
        yield __classPrivateFieldGet(this, _JWTTokenManager_tokenStorage, "f").set("accessToken", refreshAccessTokenData.accessToken);
        yield __classPrivateFieldGet(this, _JWTTokenManager_tokenStorage, "f").set("idToken", refreshAccessTokenData.idToken);
        const parseExpirationResult = __classPrivateFieldGet(_a, _a, "m", _JWTTokenManager_parseTokenExpiration).call(_a, refreshAccessTokenData.accessToken);
        if (parseExpirationResult.failure()) {
            return parseExpirationResult.intoFailure();
        }
        yield __classPrivateFieldGet(this, _JWTTokenManager_tokenStorage, "f").set("expiration", parseExpirationResult.data().toISOString());
        return BWellTransactionResult.success(null);
    });
};
