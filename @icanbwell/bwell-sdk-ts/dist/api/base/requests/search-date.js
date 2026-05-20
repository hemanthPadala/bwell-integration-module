var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SearchDateValidator_instances, _SearchDateValidator_validateDate, _SearchDateValidator_validateSingleValue, _SearchDateValidator_checkConflictingOperators, _SearchDateValidator_checkGreaterThanConflicts, _SearchDateValidator_checkLessThanConflicts, _SearchDateValidator_validateDateValues, _SearchDateValidator_validateRange;
/**
 * Validator for SearchDate objects.
 */
export class SearchDateValidator {
    constructor() {
        _SearchDateValidator_instances.add(this);
    }
    /**
     * Ensures that at least one SearchDateValue is set and that conflicting operators are not set.
     * @param data
     * @param errors
     * @returns
     */
    validate(data, errors) {
        if (!data.values || data.values.length === 0) {
            errors.add("At least one SearchDateValue must be set to instantiate a SearchDate");
            return;
        }
        for (const value of data.values) {
            __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateSingleValue).call(this, value, errors);
        }
    }
}
_SearchDateValidator_instances = new WeakSet(), _SearchDateValidator_validateDate = function _SearchDateValidator_validateDate(date, errors) {
    if (date && date !== null && isNaN(date.getTime())) {
        errors.add("The date is not valid");
    }
}, _SearchDateValidator_validateSingleValue = function _SearchDateValidator_validateSingleValue(value, errors) {
    const { equals, notEquals, greaterThan, greaterThanOrEqualTo, lessThan, lessThanOrEqualTo, approximately, } = value;
    const operators = [
        equals,
        notEquals,
        greaterThan,
        greaterThanOrEqualTo,
        lessThan,
        lessThanOrEqualTo,
        approximately,
    ];
    const operatorCount = operators.filter((op) => op !== null && op !== undefined).length;
    if (operatorCount === 0) {
        errors.add("At least one SearchDateValue must be set to instantiate a SearchDate");
        return;
    }
    __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_checkConflictingOperators).call(this, value, operatorCount, errors);
    __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateDateValues).call(this, value, errors);
    __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateRange).call(this, value, errors);
}, _SearchDateValidator_checkConflictingOperators = function _SearchDateValidator_checkConflictingOperators(value, operatorCount, errors) {
    const { equals, notEquals, approximately } = value;
    if (equals && operatorCount > 1) {
        errors.add("The equals value cannot be set with any other values");
        return;
    }
    if (notEquals && operatorCount > 1) {
        errors.add("The notEquals value cannot be set with any other values");
        return;
    }
    if (approximately && operatorCount > 1) {
        errors.add("The approximately value cannot be set with any other values");
        return;
    }
    __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_checkGreaterThanConflicts).call(this, value, errors);
    __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_checkLessThanConflicts).call(this, value, errors);
}, _SearchDateValidator_checkGreaterThanConflicts = function _SearchDateValidator_checkGreaterThanConflicts(value, errors) {
    if (value.greaterThan && value.greaterThanOrEqualTo) {
        errors.add("The greaterThan/greaterThanOrEqualTo value cannot be set with both values");
    }
}, _SearchDateValidator_checkLessThanConflicts = function _SearchDateValidator_checkLessThanConflicts(value, errors) {
    if (value.lessThan && value.lessThanOrEqualTo) {
        errors.add("The lessThan/lessThanOrEqualTo value cannot be set with both values");
    }
}, _SearchDateValidator_validateDateValues = function _SearchDateValidator_validateDateValues(value, errors) {
    const { equals, notEquals, greaterThan, greaterThanOrEqualTo, lessThan, lessThanOrEqualTo, approximately, } = value;
    if (equals) {
        __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateDate).call(this, equals, errors);
    }
    if (notEquals) {
        __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateDate).call(this, notEquals, errors);
    }
    if (greaterThan) {
        __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateDate).call(this, greaterThan, errors);
    }
    if (greaterThanOrEqualTo) {
        __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateDate).call(this, greaterThanOrEqualTo, errors);
    }
    if (lessThan) {
        __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateDate).call(this, lessThan, errors);
    }
    if (lessThanOrEqualTo) {
        __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateDate).call(this, lessThanOrEqualTo, errors);
    }
    if (approximately) {
        __classPrivateFieldGet(this, _SearchDateValidator_instances, "m", _SearchDateValidator_validateDate).call(this, approximately, errors);
    }
}, _SearchDateValidator_validateRange = function _SearchDateValidator_validateRange(value, errors) {
    const { greaterThan, greaterThanOrEqualTo, lessThan, lessThanOrEqualTo } = value;
    if (greaterThan && lessThanOrEqualTo && greaterThan >= lessThanOrEqualTo) {
        errors.add("The greaterThan value must be less than the lessThanOrEqualTo value");
    }
    if (greaterThanOrEqualTo && lessThan && greaterThanOrEqualTo >= lessThan) {
        errors.add("The greaterThanOrEqualTo value must be less than the lessThan value");
    }
    if (greaterThan && lessThan && greaterThan >= lessThan) {
        errors.add("The greaterThan value must be less than the lessThan value");
    }
    if (greaterThanOrEqualTo &&
        lessThanOrEqualTo &&
        greaterThanOrEqualTo >= lessThanOrEqualTo) {
        errors.add("The greaterThanOrEqualTo value must be less than the lessThanOrEqualTo value");
    }
};
