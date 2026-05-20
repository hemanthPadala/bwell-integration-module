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
var _GraphQLQuestionnaireManager_logger, _GraphQLQuestionnaireManager_sdk;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { BWellTransactionResult } from "../../../results/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
export class GraphQLQuestionnaireManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider()) {
        super();
        _GraphQLQuestionnaireManager_logger.set(this, void 0);
        _GraphQLQuestionnaireManager_sdk.set(this, void 0);
        __classPrivateFieldSet(this, _GraphQLQuestionnaireManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLQuestionnaireManager_logger, loggerProvider.getLogger("GraphQLQuestionnaireManager"), "f");
    }
    /**
     * Executes the nextQuestion mutation.
     * @experimental This method is experimental and may change in future releases.
     *
     * @param request - The request containing the questionnaire response data
     * @returns Promise resolving to the next question results or an error
     */
    nextQuestion(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = request.validate();
            if (validationResult.failure()) {
                return validationResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLQuestionnaireManager_logger, "f").verbose("calling nextQuestion mutation...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLQuestionnaireManager_sdk, "f").nextQuestion(request.data()));
            __classPrivateFieldGet(this, _GraphQLQuestionnaireManager_logger, "f").verbose("nextQuestion mutation complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLQuestionnaireManager_logger, "f").error("nextQuestion mutation failed", result.error());
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLQuestionnaireManager_logger, "f").info("successfully called nextQuestion mutation");
            return BWellTransactionResult.success(result.data()
                .nextQuestion);
        });
    }
}
_GraphQLQuestionnaireManager_logger = new WeakMap(), _GraphQLQuestionnaireManager_sdk = new WeakMap();
