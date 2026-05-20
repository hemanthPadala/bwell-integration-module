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
var _GraphQLIdentityManager_sdk, _GraphQLIdentityManager_logger;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { BWellTransactionResult } from "../../../results/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
export class GraphQLIdentityManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider()) {
        super();
        _GraphQLIdentityManager_sdk.set(this, void 0);
        _GraphQLIdentityManager_logger.set(this, void 0);
        __classPrivateFieldSet(this, _GraphQLIdentityManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLIdentityManager_logger, loggerProvider.getLogger("GraphQLIdentityManager"), "f");
    }
    initialize(clientKey) {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("executing initialize query...", { clientKey });
            const initializeResult = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLIdentityManager_sdk, "f").initialize({
                clientKey,
            }));
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("initialize query complete", initializeResult);
            if (initializeResult.failure()) {
                __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").error("initialize failed.", initializeResult);
                return initializeResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").info("successfully called initialize");
            return BWellTransactionResult.success(initializeResult.data()
                .initSdk);
        });
    }
    authenticateWithOauth(authenticateRequest) {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("exectuting oauth authenticate query...");
            const authResponse = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLIdentityManager_sdk, "f").authenticate({}, {
                Authorization: authenticateRequest.jweToken,
                ClientKey: authenticateRequest.clientKey,
            }));
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("oauth authenticate query complete", authResponse);
            if (authResponse.failure()) {
                __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").error("oauth authenticate failed", authResponse);
                return authResponse.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").info("oauth authenticate success");
            const data = authResponse.data();
            const authenticateResults = {
                accessToken: data.getToken.accessToken.jwtToken,
                idToken: data.getToken.idToken.jwtToken,
                refreshToken: data.getToken.refreshToken.token,
            };
            return BWellTransactionResult.success(authenticateResults);
        });
    }
    authenticateWithUsernamePassword(authenticateRequest) {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("exectuting username/password authenticate query...");
            const authResponse = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLIdentityManager_sdk, "f").login({
                email: authenticateRequest.username,
                password: authenticateRequest.password,
            }, {
                ClientKey: authenticateRequest.clientKey,
            }));
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("username/password authenticate query complete", authResponse);
            if (authResponse.failure()) {
                __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").error("username/password authenticate failed", authResponse);
                return authResponse.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").info("username/password authenticate success");
            const data = authResponse.data();
            const authenticateResults = {
                accessToken: data.login.accessToken.jwtToken,
                idToken: data.login.idToken.jwtToken,
                refreshToken: data.login.refreshToken.token,
            };
            return BWellTransactionResult.success(authenticateResults);
        });
    }
    authenticateWithAuthCode(authenticateRequest) {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("executing authenticateWithAuthCode query...");
            const authResponse = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLIdentityManager_sdk, "f").ExchangeAuthCode({
                authCode: authenticateRequest.authCode,
            }));
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("authenticateWithAuthCode query complete", authResponse);
            if (authResponse.failure()) {
                __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").error("authenticateWithAuthCode failed", authResponse);
                return authResponse.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").info("authenticateWithAuthCode successful");
            const data = authResponse.data();
            const authenticateResults = {
                accessToken: data.exchangeAuthCode.accessToken.jwtToken,
                idToken: data.exchangeAuthCode.idToken.jwtToken,
                refreshToken: data.exchangeAuthCode.refreshToken.token,
            };
            return BWellTransactionResult.success(authenticateResults);
        });
    }
    refreshAccessToken(refreshTokensRequest) {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("executing refreshAccessToken query...");
            const refreshResult = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLIdentityManager_sdk, "f").refreshTokens({}, {
                refresh_token: refreshTokensRequest.refreshToken,
                clientkey: refreshTokensRequest.clientKey,
            }));
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("refreshAccessToken query complete", refreshResult);
            if (refreshResult.failure()) {
                __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").error("refreshAccessToken failed", refreshResult);
                return refreshResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").info("refreshAccessToken successful");
            return BWellTransactionResult.success(refreshResult.data()
                .refresh);
        });
    }
    createGuestAccessToken(createGuestAccessTokenRequest) {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("executing createGuestAccessToken mutation...", createGuestAccessTokenRequest);
            const mutationResult = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLIdentityManager_sdk, "f").createGuestAccessToken(createGuestAccessTokenRequest));
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").verbose("createGuestAccessToken mutation complete", mutationResult);
            if (mutationResult.failure()) {
                __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").error("createGuestAccessToken failed", mutationResult);
                return mutationResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLIdentityManager_logger, "f").info("createGuestAccessToken successful");
            const data = mutationResult.data();
            return BWellTransactionResult.success(data.createGuestAccessToken);
        });
    }
}
_GraphQLIdentityManager_sdk = new WeakMap(), _GraphQLIdentityManager_logger = new WeakMap();
