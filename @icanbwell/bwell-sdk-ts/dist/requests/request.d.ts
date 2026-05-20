import { ValidationError } from "../errors/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { Validator } from "./validator.js";
/**
 * The Request interface provides a set of methods to be used for serializing,
 * validating, and accessing data Request data
 * @private
 * @title Request
 * @excerpt The Request interface provides a set of methods to be used for serializing, validating, and accessing data Request data
 
 */
export interface Request<T> {
    /**
     * Returns data encapsulated by the Request
     */
    data(): T;
    /**
     * Returns a BWellTransactionResult describing any validation errors in this
     * request data
     */
    validate(): BWellTransactionResult<null, ValidationError>;
    /**
     * Method to allow JSON serializers to only serialize the wrapped request data
     * without serializing any of the Request object data
     *
     * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify#description
     */
    toJSON(): T;
}
/**
 * BaseRequest is the class to be extended when building a request input class
 * which does not require any validation logic. Its `validate` method only
 * returns a success result.
 *
 * I is the input type of the Request class.
 * T is the output type of the request class and is defaulted to I. T should
 * be the result of the trasnformInput method.
 * @private
 * @title BaseRequest
 * @excerpt BaseRequest is the class to be extended when building a request input class which does not require any validation logic
 
 */
export declare abstract class BaseRequest<I, T = I> implements Request<T> {
    #private;
    constructor(data: I);
    /**
     * Return a success validation result by default;
     */
    validate(): BWellTransactionResult<null, ValidationError>;
    data(): T;
    toJSON(): T;
    /**
     * Allows classes to transform input data (I) into data of type T. This is
     * useful when defaulting certain parameters or otherwise providing a different
     * public api than what the internal api requries
     *
     * This is the default no-op version of the method that should be overriden
     * when types T and I are not the same or input and output data differ
     *
     * @param {I} input - user provided data to transform to type T
     */
    protected transformInput(input: I): T;
    protected input(): I;
}
/**
 * Class to extend for building request objects that require data validation
 * @private
 * @title ValidationRequest
 * @excerpt Class to extend for building request objects that require data validation
 
 */
export declare abstract class ValidationRequest<I, T = I> extends BaseRequest<I, T> {
    /**
     * Validator object that will be used in the `validate` method
     */
    protected abstract validator: Validator<I>;
    /**
     * Validate the request.
     * @returns a BWellTransactionResult describing any validation errors found
     */
    validate(): BWellTransactionResult<null, ValidationError>;
}
/**
 * Interface to implement when bulding classes that transform an abstract request
 * to a provider specific request object like GraphQL
 * @private
 * @title RequestFactory
 * @excerpt Interface to implement when bulding classes that transform an abstract request to a provider specific request object like GraphQL
 
 */
export interface RequestFactory<R extends Request<unknown>, Output> {
    /**
     * Takes an abstract Request object and converts it into domain/provider specific
     * request data
     *
     * @param {Request} request - Request object to convert
     * @returns {Output} data to be used by a concrete implementation of an API provider
     */
    create(request: R): Output;
}
