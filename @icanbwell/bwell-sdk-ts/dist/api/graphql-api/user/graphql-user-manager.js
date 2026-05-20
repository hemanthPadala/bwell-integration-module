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
var _GraphQLUserManager_sdk, _GraphQLUserManager_logger, _GraphQLUserManager_createConsentRequestFactory, _GraphQLUserManager_updateProfileRequestFactory, _GraphQLUserManager_getConsentRequestFactory, _GraphQLUserManager_createVerificationUrlRequestFactory;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { BWellQueryResult, BWellTransactionResult, } from "../../../results/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import { CreateConsentRequestFactory } from "./create-consent-request-factory.js";
import { CreateVerificationUrlRequestFactory } from "./create-verification-url-request-factory.js";
import { GetConsentRequestFactory } from "./get-consent-request-factory.js";
import { UpdateProfileRequestFactory } from "./update-profile-request-factory.js";
export class GraphQLUserManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider()) {
        super();
        _GraphQLUserManager_sdk.set(this, void 0);
        _GraphQLUserManager_logger.set(this, void 0);
        _GraphQLUserManager_createConsentRequestFactory.set(this, new CreateConsentRequestFactory());
        _GraphQLUserManager_updateProfileRequestFactory.set(this, new UpdateProfileRequestFactory());
        _GraphQLUserManager_getConsentRequestFactory.set(this, new GetConsentRequestFactory());
        _GraphQLUserManager_createVerificationUrlRequestFactory.set(this, new CreateVerificationUrlRequestFactory());
        __classPrivateFieldSet(this, _GraphQLUserManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLUserManager_logger, loggerProvider.getLogger("GraphQLUserManager"), "f");
    }
    getProfile() {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("calling getProfile...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLUserManager_sdk, "f").getProfile());
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("getProfile complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").error("getProfile failed", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").info("successfully called getProfile");
            }
            return new BWellQueryResult((_a = result.data) === null || _a === void 0 ? void 0 : _a.userProfile, result.error);
        });
    }
    delete() {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("calling delete...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLUserManager_sdk, "f").delete());
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("delete complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").error("delete failed", result.error);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").info("successfully called delete");
            return BWellTransactionResult.success(null);
        });
    }
    updateProfile(request) {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("calling updateUserProfile");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLUserManager_sdk, "f").updateUserProfile(__classPrivateFieldGet(this, _GraphQLUserManager_updateProfileRequestFactory, "f").create(request)));
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("updateUserProfile complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").error("updateUserProfile error", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").info("updateUserProfile success");
            return BWellTransactionResult.success(result.data()
                .updateUserProfile);
        });
    }
    getConsents(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const validationResults = this.validateRequest(request);
            if (validationResults.failure()) {
                return validationResults.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("calling consent search query...");
            let sdkRequest;
            if (request !== undefined) {
                sdkRequest = __classPrivateFieldGet(this, _GraphQLUserManager_getConsentRequestFactory, "f").create(request);
            }
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLUserManager_sdk, "f").searchConsent(sdkRequest));
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("consent search query complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").error("consent search failed", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").info("successfully called consent search query");
            }
            return new BWellQueryResult((_a = result.data) === null || _a === void 0 ? void 0 : _a.consents, result.error);
        });
    }
    createConsent(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = request.validate();
            if (validationResult.failure()) {
                return validationResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("calling createConsent mutation...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLUserManager_sdk, "f").createConsent(__classPrivateFieldGet(this, _GraphQLUserManager_createConsentRequestFactory, "f").create(request)));
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("createConsent mutation complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").error("createConsent mutation error", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").info("createConsent mutation success");
            return BWellTransactionResult.success(result.data()
                .createConsent);
        });
    }
    createDataExportDirectDownloadUrl(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = request.validate();
            if (validationResult.failure()) {
                return validationResult;
            }
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("calling createDataExportDirectDownloadUrl mutation...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLUserManager_sdk, "f").CreateDataExportDirectDownloadUrl(request.data()));
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("createDataExportDirectDownloadUrl mutation complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").error("createDataExportDirectDownloadUrl mutation error", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").info("createDataExportDirectDownloadUrl mutation success");
            return BWellTransactionResult.success(result.data().createDataExportDirectDownloadUrl);
        });
    }
    createVerificationUrl(request) {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("calling createVerificationUrl mutation...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLUserManager_sdk, "f").CreateVerificationUrl(__classPrivateFieldGet(this, _GraphQLUserManager_createVerificationUrlRequestFactory, "f").create(request)));
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("createVerificationUrl complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").error("createVerificationUrl error", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").info("createVerificationUrl success");
            return BWellTransactionResult.success(result.data()
                .createVerificationUrl);
        });
    }
    getVerificationStatus() {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("calling getVerificationStatus query...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLUserManager_sdk, "f").VerificationStatus());
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").verbose("getVerificationStatus complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").error("getVerificationStatus error", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLUserManager_logger, "f").info("getVerificationStatus success");
            return BWellTransactionResult.success(result.data().verificationStatus);
        });
    }
}
_GraphQLUserManager_sdk = new WeakMap(), _GraphQLUserManager_logger = new WeakMap(), _GraphQLUserManager_createConsentRequestFactory = new WeakMap(), _GraphQLUserManager_updateProfileRequestFactory = new WeakMap(), _GraphQLUserManager_getConsentRequestFactory = new WeakMap(), _GraphQLUserManager_createVerificationUrlRequestFactory = new WeakMap();
