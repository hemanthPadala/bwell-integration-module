import { BWellQueryResult } from "./index.js";
/**
 * Interface to implement when bulding classes that transform a domain-specific result
 * into a BWellQueryResult
 */
export interface BWellQueryResultFactory<I, Output extends BWellQueryResult<unknown>> {
    /**
     * Takes an object representing a domain-specific result and converts it into
     * a BWellQueryResult
     *
     * @param {I} result - Result object to convert
     * @returns {Output} data to be used by a concrete implementation of an API provider
     */
    create(result: I): Output;
}
