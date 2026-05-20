import { GraphQLError } from "graphql";
import { ValidationError } from "../../../errors/index.js";
import { ValidationRequest } from "../../../requests/index.js";
import { BWellQueryResult, BWellTransactionResult } from "../../../results/index.js";
import { BaseManagerError } from "../../base/errors.js";
export type GraphQLResponse<T> = {
    data: T;
    errors?: GraphQLError[];
    headers: Headers;
    status: number;
    body?: string;
};
export declare abstract class GraphQLManager {
    #private;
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
    protected handleTransaction<T>(responsePromise: Promise<GraphQLResponse<T>>): Promise<BWellTransactionResult<T, BaseManagerError>>;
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
    protected handleQuery<T>(responsePromise: Promise<GraphQLResponse<T>>): Promise<BWellQueryResult<T, BaseManagerError>>;
    protected validateRequest<I, T>(request?: ValidationRequest<I, T>): BWellTransactionResult<null, ValidationError>;
}
