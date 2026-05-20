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
var _ConfigManager_logger, _ConfigManager_identityManager;
import { ConsoleLoggerProvider, } from "../logger/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { SdkConfig } from "./sdk-config.js";
export class ConfigManager {
    constructor(identityManager, loggerProvider = new ConsoleLoggerProvider()) {
        _ConfigManager_logger.set(this, void 0);
        _ConfigManager_identityManager.set(this, void 0);
        __classPrivateFieldSet(this, _ConfigManager_identityManager, identityManager, "f");
        __classPrivateFieldSet(this, _ConfigManager_logger, loggerProvider.getLogger("ConfigManager"), "f");
    }
    /**
     * Creates an SDKConfig from a user provided BWellConfig. Requests a client's
     * remote config from the IdentityManager and merges the results into the SDKConfig
     *
     * @throws {InvalidClientKeyError | OperationOutcomeError} Error if clientKey is invalid
     */
    initialize(config) {
        return __awaiter(this, void 0, void 0, function* () {
            const sdkConfigResult = SdkConfig.initialize(config);
            if (sdkConfigResult.failure()) {
                return sdkConfigResult;
            }
            const sdkConfig = sdkConfigResult.data();
            __classPrivateFieldGet(this, _ConfigManager_logger, "f").verbose("Initializing SDK Configuration");
            const remoteConfigResult = yield __classPrivateFieldGet(this, _ConfigManager_identityManager, "f").initialize(sdkConfig.context.clientKey);
            if (remoteConfigResult.failure()) {
                return remoteConfigResult.intoFailure();
            }
            const remoteConfig = remoteConfigResult.data();
            // Catch error in case of merge issues. `sdkConfig` not merged will be used in the case of an error
            try {
                sdkConfig.mergeRemoteConfig(remoteConfig);
            }
            catch (error) {
                __classPrivateFieldGet(this, _ConfigManager_logger, "f").error("Error merging SDK config with remote config.", error);
            }
            __classPrivateFieldGet(this, _ConfigManager_logger, "f").info("Remote SDK Configuration merged with user config");
            return BWellTransactionResult.success(sdkConfig);
        });
    }
}
_ConfigManager_logger = new WeakMap(), _ConfigManager_identityManager = new WeakMap();
