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
var _BaseRequest_data, _BaseRequest_input;
import { ValidationError } from "../errors/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { ValidationErrorsCollector } from "./validator.js";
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
export class BaseRequest {
    constructor(data) {
        _BaseRequest_data.set(this, void 0);
        _BaseRequest_input.set(this, void 0);
        __classPrivateFieldSet(this, _BaseRequest_input, data, "f");
        __classPrivateFieldSet(this, _BaseRequest_data, this.transformInput(data), "f");
    }
    /**
     * Return a success validation result by default;
     */
    validate() {
        return BWellTransactionResult.success(null);
    }
    data() {
        return __classPrivateFieldGet(this, _BaseRequest_data, "f");
    }
    toJSON() {
        return __classPrivateFieldGet(this, _BaseRequest_data, "f");
    }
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
    transformInput(input) {
        // Force type conversion by default since T is defaulted to I
        return input;
    }
    input() {
        return __classPrivateFieldGet(this, _BaseRequest_input, "f");
    }
}
_BaseRequest_data = new WeakMap(), _BaseRequest_input = new WeakMap();
/**
 * Class to extend for building request objects that require data validation
 * @private
 * @title ValidationRequest
 * @excerpt Class to extend for building request objects that require data validation
 
 */
export class ValidationRequest extends BaseRequest {
    /**
     * Validate the request.
     * @returns a BWellTransactionResult describing any validation errors found
     */
    validate() {
        const errorsCollector = new ValidationErrorsCollector();
        this.validator.validate(this.input(), errorsCollector);
        if (errorsCollector.hasErrors()) {
            return BWellTransactionResult.failure(new ValidationError(errorsCollector.errors()));
        }
        return BWellTransactionResult.success(null);
    }
}
