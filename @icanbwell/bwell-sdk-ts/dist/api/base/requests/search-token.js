var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SearchTokenValidator_searchTokenValueValidator;
/**
 * Validator for group codes.
 */
export class SearchTokenValidator {
    constructor() {
        _SearchTokenValidator_searchTokenValueValidator.set(this, new SearchTokenValueValidator());
    }
    /**
     * Ensures that at least one Coding is set and that each Coding has a non-null and non-empty value for system or code.
     * @param data
     * @param errors
     * @returns
     */
    validate(data, errors) {
        var _a;
        if (data.value === undefined &&
            data.values === undefined &&
            data.notEquals === undefined) {
            errors.add("Either SearchToken value or values or notEquals must be provided");
            return;
        }
        if (data.value !== undefined) {
            __classPrivateFieldGet(this, _SearchTokenValidator_searchTokenValueValidator, "f").validate(data.value, errors);
        }
        if (data.values !== undefined && data.values.length === 0) {
            errors.add("At least one Coding must be set to instantiate a SearchToken");
            return;
        }
        for (const value of (_a = data.values) !== null && _a !== void 0 ? _a : []) {
            __classPrivateFieldGet(this, _SearchTokenValidator_searchTokenValueValidator, "f").validate(value, errors);
        }
        if (data.notEquals === undefined) {
            return;
        }
        // Validate notEquals values array if present
        if (data.notEquals.values !== undefined) {
            if (data.notEquals.values.length === 0) {
                errors.add("If notEquals values are provided, at least one Coding must be set");
                return;
            }
            for (const value of data.notEquals.values) {
                __classPrivateFieldGet(this, _SearchTokenValidator_searchTokenValueValidator, "f").validate(value, errors);
            }
        }
        // Ensure at least one property is set in notEquals
        if (data.notEquals.code === undefined &&
            data.notEquals.value === undefined &&
            data.notEquals.system === undefined &&
            data.notEquals.values === undefined) {
            errors.add("NotEquals must have at least one non-null property (code, value, system, or values)");
        }
    }
}
_SearchTokenValidator_searchTokenValueValidator = new WeakMap();
export class SearchTokenValueValidator {
    validate(data, errors) {
        if (!data.system && !data.code) {
            errors.add("Each Coding in the list must have at least one non-null and non-empty value for system or code");
        }
    }
}
