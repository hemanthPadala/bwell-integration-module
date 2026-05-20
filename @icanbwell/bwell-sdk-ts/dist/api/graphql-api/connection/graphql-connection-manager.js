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
var _GraphQLConnectionManager_sdk, _GraphQLConnectionManager_logger, _GraphQLConnectionManager_memberConnectionsResponseFactory;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { BWellQueryResult, BWellTransactionResult, } from "../../../results/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import { GraphQLGetMemberConnectionsBWellResponseFactory } from "./connection-response-factory.js";
export class GraphQLConnectionManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider(), memberConnectionsResponseFactory = new GraphQLGetMemberConnectionsBWellResponseFactory()) {
        super();
        _GraphQLConnectionManager_sdk.set(this, void 0);
        _GraphQLConnectionManager_logger.set(this, void 0);
        _GraphQLConnectionManager_memberConnectionsResponseFactory.set(this, void 0);
        __classPrivateFieldSet(this, _GraphQLConnectionManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLConnectionManager_logger, loggerProvider.getLogger("GraphQLConnectionManager"), "f");
        __classPrivateFieldSet(this, _GraphQLConnectionManager_memberConnectionsResponseFactory, memberConnectionsResponseFactory, "f");
    }
    getMemberConnections() {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("calling getMemberConnections...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLConnectionManager_sdk, "f").getMemberConnections());
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("getMemberConnections complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").error("getMemberConnections failed", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").info("successfully called getMemberConnections");
            }
            return __classPrivateFieldGet(this, _GraphQLConnectionManager_memberConnectionsResponseFactory, "f").create(result);
        });
    }
    getDataSource(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("calling getDataSources...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLConnectionManager_sdk, "f").getDataSource(Object.assign({}, request.data())));
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("getDataSources complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").error("getDataSources failed", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").info("successfully called getDataSources");
            }
            return new BWellQueryResult((_a = result.data) === null || _a === void 0 ? void 0 : _a.getDataSource, result.error);
        });
    }
    createConnection(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("calling createConnection...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLConnectionManager_sdk, "f").createConnection(request.data()));
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("createConnection complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").error("createConnection failed", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").info("successfully called createConnection");
            return BWellTransactionResult.success(result.data()
                .createConnection);
        });
    }
    disconnectConnection(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("calling disconnectConnection...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLConnectionManager_sdk, "f").disconnectConnection(Object.assign({}, request.data())));
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("disconnectConnection complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").error("disconnectConnection failed", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").info("successfully called disconnectConnection");
            return BWellTransactionResult.success(result.data()
                .disconnectConnection);
        });
    }
    deleteConnection(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("calling deleteConnection...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLConnectionManager_sdk, "f").deleteConnection(Object.assign({}, request.data())));
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("deleteConnection complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").error("deleteConnection failed", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").info("successfully called deleteConnection");
            return BWellTransactionResult.success(result.data()
                .deleteConnection);
        });
    }
    getOauthUrl(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("calling getOauthUrl...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLConnectionManager_sdk, "f").getOauthUrl(Object.assign({}, request.data())));
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("getOauthUrl complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").error("getOauthUrl failed", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").info("successfully called getOauthUrl");
            }
            return new BWellQueryResult((_a = result.data) === null || _a === void 0 ? void 0 : _a.getOauthUrl, result.error);
        });
    }
    activateDirectConnection(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("calling activateDirectConnection...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLConnectionManager_sdk, "f").activateDirectConnection({
                connectionId: request.data().connectionId,
            }));
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").verbose("activateDirectConnection complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").error("activateDirectConnection failed", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLConnectionManager_logger, "f").info("successfully called activateDirectConnection");
            return BWellTransactionResult.success(result.data()
                .activateDirectConnection);
        });
    }
}
_GraphQLConnectionManager_sdk = new WeakMap(), _GraphQLConnectionManager_logger = new WeakMap(), _GraphQLConnectionManager_memberConnectionsResponseFactory = new WeakMap();
