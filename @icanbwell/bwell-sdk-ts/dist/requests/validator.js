var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ValidationErrorsCollector_errors;
/**
 * Implementation of ErrorsCollector for collecting validation errors
 * @private
 * @title ValidationErrorsCollector
 * @excerpt Implementation of ErrorsCollector for collecting validation errors
 
 */
export class ValidationErrorsCollector {
    constructor() {
        _ValidationErrorsCollector_errors.set(this, []);
    }
    add(error) {
        __classPrivateFieldGet(this, _ValidationErrorsCollector_errors, "f").push(error);
    }
    errors() {
        return __classPrivateFieldGet(this, _ValidationErrorsCollector_errors, "f");
    }
    hasErrors() {
        return __classPrivateFieldGet(this, _ValidationErrorsCollector_errors, "f").length > 0;
    }
}
_ValidationErrorsCollector_errors = new WeakMap();
