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
var _GraphQLSearchManager_sdk, _GraphQLSearchManager_logger, _GraphQLSearchManager_submitProviderForReviewRequestFactory, _GraphQLSearchManager_searchHealthResourcesRequestFactory;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { BWellQueryResult, BWellTransactionResult, } from "../../../results/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import { SearchHealthResourcesRequestFactory } from "./search-health-resources-request-factory.js";
import { SubmitProviderForReviewRequestFactory } from "./submit-provider-for-review-request-factory.js";
export class GraphQLSearchManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider()) {
        super();
        _GraphQLSearchManager_sdk.set(this, void 0);
        _GraphQLSearchManager_logger.set(this, void 0);
        _GraphQLSearchManager_submitProviderForReviewRequestFactory.set(this, new SubmitProviderForReviewRequestFactory());
        _GraphQLSearchManager_searchHealthResourcesRequestFactory.set(this, new SearchHealthResourcesRequestFactory());
        __classPrivateFieldSet(this, _GraphQLSearchManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLSearchManager_logger, loggerProvider.getLogger("GraphQLSearchManager"), "f");
    }
    searchHealthResources(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const validationResults = request.validate();
            if (validationResults.failure()) {
                return validationResults.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLSearchManager_logger, "f").verbose("calling searchHealthResources query");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLSearchManager_sdk, "f").SearchHealthResources(__classPrivateFieldGet(this, _GraphQLSearchManager_searchHealthResourcesRequestFactory, "f").create(request)));
            __classPrivateFieldGet(this, _GraphQLSearchManager_logger, "f").verbose("searchHealthResources query complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLSearchManager_logger, "f").error("searchHealthResources query failed", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLSearchManager_logger, "f").info("successfully called searchHealthResources query");
            }
            return new BWellQueryResult((_a = result.data) === null || _a === void 0 ? void 0 : _a.searchHealthResources, result.error);
        });
    }
    submitProviderForReview(request) {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _GraphQLSearchManager_logger, "f").verbose("calling submitProviderForReview mutation");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLSearchManager_sdk, "f").requestConnection(__classPrivateFieldGet(this, _GraphQLSearchManager_submitProviderForReviewRequestFactory, "f").create(request)));
            __classPrivateFieldGet(this, _GraphQLSearchManager_logger, "f").verbose("requestConnection mutation complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLSearchManager_logger, "f").error("requestConnection mutation failed", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLSearchManager_logger, "f").info("requestConnection request success");
            return BWellTransactionResult.success(result.data()
                .requestConnection);
        });
    }
}
_GraphQLSearchManager_sdk = new WeakMap(), _GraphQLSearchManager_logger = new WeakMap(), _GraphQLSearchManager_submitProviderForReviewRequestFactory = new WeakMap(), _GraphQLSearchManager_searchHealthResourcesRequestFactory = new WeakMap();
