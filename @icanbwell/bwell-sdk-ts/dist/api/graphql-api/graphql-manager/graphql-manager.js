var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _GraphQLManager_instances, _GraphQLManager_isClientError, _GraphQLManager_handleClientError;
import { ClientError } from "graphql-request";
import { BWellError, NetworkError, UnknownError, } from "../../../errors/index.js";
import { BWellQueryResult, BWellTransactionFailure, BWellTransactionResult, } from "../../../results/index.js";
import { getBwellErrorFromGraphQLResponse, hasServerExceptionError, } from "../errors/index.js";
export class GraphQLManager {
    constructor() {
        _GraphQLManager_instances.add(this);
    }
    /**
     * Handles a promise that returns a GraphQLResponse, parse the errors from the
     * response and return a BWellTransactionResult based on the existence of errors.
     *
     * This handler will also catch any errors that might arise from the query promise
     * like the InvalidTokenError from the graphql-request middleware.
     *
     * If an error is not a BWellError, it will be re-thrown
     *
     * @param {Promise<T>} responsePromise - Promise that returnsGraphQLResponse
     * @returns {BWellTransactionResult<T>}
     * @throw {Error} when not a BWellError
     */
    handleTransaction(responsePromise) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const results = yield responsePromise;
                const errors = getBwellErrorFromGraphQLResponse(results.errors);
                if (errors !== null) {
                    return BWellTransactionResult.failure(errors);
                }
                return BWellTransactionResult.success(results.data);
            }
            catch (error) {
                if (BWellError.isBwellError(error)) {
                    return BWellTransactionResult.failure(error);
                }
                if (__classPrivateFieldGet(this, _GraphQLManager_instances, "m", _GraphQLManager_isClientError).call(this, error)) {
                    return __classPrivateFieldGet(this, _GraphQLManager_instances, "m", _GraphQLManager_handleClientError).call(this, error);
                }
                throw error;
            }
        });
    }
    /**
     * Handles a promise that returns a GraphQLResponse, parse the errors from the
     * response and return a BWellQueryResult based on the existence of errors.
     *
     * This handler will also catch any errors that might arise from the query promise
     * like the InvalidTokenError from the graphql-request middleware.
     *
     * If an error is not a BWellError, it will be re-thrown
     *
     * @param {Promise<T>} responsePromise - Promise that returnsGraphQLResponse
     * @returns {BWellTransactionResult<T>}
     * @throw {Error} when not a BWellError
     */
    handleQuery(responsePromise) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const results = yield responsePromise;
                const errors = getBwellErrorFromGraphQLResponse(results.errors);
                return new BWellQueryResult(results.data, errors);
            }
            catch (error) {
                if (BWellError.isBwellError(error)) {
                    return new BWellQueryResult(undefined, error);
                }
                if (__classPrivateFieldGet(this, _GraphQLManager_instances, "m", _GraphQLManager_isClientError).call(this, error)) {
                    const failure = __classPrivateFieldGet(this, _GraphQLManager_instances, "m", _GraphQLManager_handleClientError).call(this, error);
                    return BWellQueryResult.error(failure.error());
                }
                throw error;
            }
        });
    }
    validateRequest(request) {
        if (request === undefined) {
            return BWellTransactionResult.success(null);
        }
        return request.validate();
    }
}
_GraphQLManager_instances = new WeakSet(), _GraphQLManager_isClientError = function _GraphQLManager_isClientError(error) {
    return error instanceof ClientError;
}, _GraphQLManager_handleClientError = function _GraphQLManager_handleClientError(error) {
    // graphql-request is checking fetchResponse.ok
    // https://developer.mozilla.org/en-US/docs/Web/API/Response/ok
    if (error.response.status > 299) {
        return new BWellTransactionFailure(new NetworkError("Network error", error.response.status));
    }
    const errors = error.response.errors;
    // Handle the returned errors data from our services
    if (errors !== undefined) {
        if (hasServerExceptionError(errors)) {
            return new BWellTransactionFailure(new UnknownError("Internal server error", errors));
        }
        const operationOutcomeErrors = getBwellErrorFromGraphQLResponse(errors);
        if (operationOutcomeErrors !== null) {
            return BWellTransactionResult.failure(operationOutcomeErrors);
        }
    }
    // At this point, we aren't sure what happenend.
    return new BWellTransactionFailure(new UnknownError("Unknown error", error));
};
