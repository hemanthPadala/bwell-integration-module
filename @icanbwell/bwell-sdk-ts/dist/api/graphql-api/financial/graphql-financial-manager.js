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
var _GraphQLFinancialManager_sdk, _GraphQLFinancialManager_logger, _GraphQLFinancialManager_coveragesRequestFactory, _GraphQLFinancialManager_explanationOfBenefitsRequestFactory, _GraphQLFinancialManager_healthDataResponseFactory;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { BWellQueryResult } from "../../../results/index.js";
import { isNullOrUndefined } from "../../../utils/type-utils.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import { GraphQLHealthDataResponseFactory } from "../healthdata/health-data-response-factory.js";
import { CoveragesRequestFactory } from "./coverage-request-factory.js";
import { ExplanationOfBenefitsRequestFactory } from "./explanation-of-benefit-request-factory.js";
export class GraphQLFinancialManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider()) {
        super();
        _GraphQLFinancialManager_sdk.set(this, void 0);
        _GraphQLFinancialManager_logger.set(this, void 0);
        _GraphQLFinancialManager_coveragesRequestFactory.set(this, new CoveragesRequestFactory());
        _GraphQLFinancialManager_explanationOfBenefitsRequestFactory.set(this, new ExplanationOfBenefitsRequestFactory());
        _GraphQLFinancialManager_healthDataResponseFactory.set(this, new GraphQLHealthDataResponseFactory());
        __classPrivateFieldSet(this, _GraphQLFinancialManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLFinancialManager_logger, loggerProvider.getLogger("GraphQLFinancialManager"), "f");
    }
    getCoverages(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            __classPrivateFieldGet(this, _GraphQLFinancialManager_logger, "f").verbose("calling getCoverages...");
            // Validate request
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            // Convert to raw GraphQL variables before calling SDK
            const variables = __classPrivateFieldGet(this, _GraphQLFinancialManager_coveragesRequestFactory, "f").create(request);
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLFinancialManager_sdk, "f").getCoverages(variables));
            __classPrivateFieldGet(this, _GraphQLFinancialManager_logger, "f").verbose("getCoverages complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLFinancialManager_logger, "f").error("getCoverages failed", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLFinancialManager_logger, "f").info("successfully called getCoverages");
            }
            return new BWellQueryResult((_a = result.data) === null || _a === void 0 ? void 0 : _a.coverages, result.error);
        });
    }
    getExplanationOfBenefits(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            __classPrivateFieldGet(this, _GraphQLFinancialManager_logger, "f").verbose("calling getExplanationOfBenefits...");
            // Validate request
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            // Convert to raw GraphQL variables before calling SDK
            const variables = __classPrivateFieldGet(this, _GraphQLFinancialManager_explanationOfBenefitsRequestFactory, "f").create(request);
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLFinancialManager_sdk, "f").getExplanationOfBenefits(variables));
            __classPrivateFieldGet(this, _GraphQLFinancialManager_logger, "f").verbose("getExplanationOfBenefits complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLFinancialManager_logger, "f").error("getExplanationOfBenefits failed", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLFinancialManager_logger, "f").info("successfully called getExplanationOfBenefits");
            }
            const bundle = (_a = result.data) === null || _a === void 0 ? void 0 : _a.explanationOfBenefits;
            if (isNullOrUndefined(bundle)) {
                return new BWellQueryResult(undefined, result.error);
            }
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLFinancialManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
}
_GraphQLFinancialManager_sdk = new WeakMap(), _GraphQLFinancialManager_logger = new WeakMap(), _GraphQLFinancialManager_coveragesRequestFactory = new WeakMap(), _GraphQLFinancialManager_explanationOfBenefitsRequestFactory = new WeakMap(), _GraphQLFinancialManager_healthDataResponseFactory = new WeakMap();
