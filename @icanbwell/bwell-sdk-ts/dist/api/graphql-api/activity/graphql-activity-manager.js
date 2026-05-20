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
var _GraphQLActivityManager_logger, _GraphQLActivityManager_sdk, _GraphQLActivityManager_getTasksRequestFactory, _GraphQLActivityManager_healthDataResponseFactory;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { BWellQueryResult } from "../../../results/index.js";
import { isNullOrUndefined } from "../../../utils/type-utils.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import { GraphQLHealthDataResponseFactory } from "../healthdata/health-data-response-factory.js";
import { GetTasksRequestFactory } from "./get-tasks-request-factory.js";
export class GraphQLActivityManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider()) {
        super();
        _GraphQLActivityManager_logger.set(this, void 0);
        _GraphQLActivityManager_sdk.set(this, void 0);
        _GraphQLActivityManager_getTasksRequestFactory.set(this, new GetTasksRequestFactory());
        _GraphQLActivityManager_healthDataResponseFactory.set(this, new GraphQLHealthDataResponseFactory());
        __classPrivateFieldSet(this, _GraphQLActivityManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLActivityManager_logger, loggerProvider.getLogger("GraphQLActivityManager"), "f");
    }
    getTasks(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLActivityManager_logger, "f").verbose("calling getTasks...");
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLActivityManager_getTasksRequestFactory, "f").create(request);
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLActivityManager_sdk, "f").getTasks(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLActivityManager_logger, "f").verbose("getTasks call complete.");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLActivityManager_logger, "f").error("getTasks error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.tasks)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .tasks;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLActivityManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
}
_GraphQLActivityManager_logger = new WeakMap(), _GraphQLActivityManager_sdk = new WeakMap(), _GraphQLActivityManager_getTasksRequestFactory = new WeakMap(), _GraphQLActivityManager_healthDataResponseFactory = new WeakMap();
