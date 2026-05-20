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
var _GraphQLDeviceManager_sdk, _GraphQLDeviceManager_logger, _GraphQLDeviceManager_deregisterDeviceRequestFactory, _GraphQLDeviceManager_registerDeviceRequestFactory;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { BWellTransactionResult } from "../../../results/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import { DeregisterDeviceRequestFactory, RegisterDeviceRequestFactory, } from "./device-request-factory.js";
export class GraphQLDeviceManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider()) {
        super();
        _GraphQLDeviceManager_sdk.set(this, void 0);
        _GraphQLDeviceManager_logger.set(this, void 0);
        _GraphQLDeviceManager_deregisterDeviceRequestFactory.set(this, new DeregisterDeviceRequestFactory());
        _GraphQLDeviceManager_registerDeviceRequestFactory.set(this, new RegisterDeviceRequestFactory());
        __classPrivateFieldSet(this, _GraphQLDeviceManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLDeviceManager_logger, loggerProvider.getLogger("GraphQLDeviceManager"), "f");
    }
    registerDevice(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.intoFailure();
            }
            const inputVariables = __classPrivateFieldGet(this, _GraphQLDeviceManager_registerDeviceRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLDeviceManager_logger, "f").verbose("calling updateDeviceRegistration to register device...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLDeviceManager_sdk, "f").updateDeviceRegistration(inputVariables));
            __classPrivateFieldGet(this, _GraphQLDeviceManager_logger, "f").verbose("updateDeviceRegistration complete for registration.");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLDeviceManager_logger, "f").error("updateDeviceRegistration failed", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLDeviceManager_logger, "f").info("successfully called updateDeviceRegistration for registration.");
            return BWellTransactionResult.success(result.data()
                .updateDeviceRegistration);
        });
    }
    deregisterDevice(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLDeviceManager_logger, "f").verbose("calling updateDeviceRegistration to deregister device...");
            const inputVariables = __classPrivateFieldGet(this, _GraphQLDeviceManager_deregisterDeviceRequestFactory, "f").create(request);
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLDeviceManager_sdk, "f").updateDeviceRegistration(inputVariables));
            __classPrivateFieldGet(this, _GraphQLDeviceManager_logger, "f").verbose("updateDeviceRegistration complete for deregistration.");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLDeviceManager_logger, "f").error("updateDeviceRegistration failed", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLDeviceManager_logger, "f").info("successfully called updateDeviceRegistration for deregistration.");
            return BWellTransactionResult.success(result.data()
                .updateDeviceRegistration);
        });
    }
}
_GraphQLDeviceManager_sdk = new WeakMap(), _GraphQLDeviceManager_logger = new WeakMap(), _GraphQLDeviceManager_deregisterDeviceRequestFactory = new WeakMap(), _GraphQLDeviceManager_registerDeviceRequestFactory = new WeakMap();
