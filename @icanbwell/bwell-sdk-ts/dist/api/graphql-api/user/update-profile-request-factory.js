var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _UpdateProfileRequestFactory_instances, _UpdateProfileRequestFactory_transformScalarInput, _UpdateProfileRequestFactory_transformNameInput, _UpdateProfileRequestFactory_transformAddressInput, _UpdateProfileRequestFactory_transformGenderInput, _UpdateProfileRequestFactory_transformTelecomInput;
import { isNotNullOrUndefined, isUndefined } from "../../../utils/index.js";
export class UpdateProfileRequestFactory {
    constructor() {
        _UpdateProfileRequestFactory_instances.add(this);
    }
    create(request) {
        const input = request.data();
        const data = {
            resourceType: "Person",
        };
        __classPrivateFieldGet(this, _UpdateProfileRequestFactory_instances, "m", _UpdateProfileRequestFactory_transformScalarInput).call(this, "id", input.id, data);
        __classPrivateFieldGet(this, _UpdateProfileRequestFactory_instances, "m", _UpdateProfileRequestFactory_transformScalarInput).call(this, "birthDate", input.birthDate, data);
        __classPrivateFieldGet(this, _UpdateProfileRequestFactory_instances, "m", _UpdateProfileRequestFactory_transformNameInput).call(this, input, data);
        __classPrivateFieldGet(this, _UpdateProfileRequestFactory_instances, "m", _UpdateProfileRequestFactory_transformGenderInput).call(this, input, data);
        __classPrivateFieldGet(this, _UpdateProfileRequestFactory_instances, "m", _UpdateProfileRequestFactory_transformAddressInput).call(this, input, data);
        __classPrivateFieldGet(this, _UpdateProfileRequestFactory_instances, "m", _UpdateProfileRequestFactory_transformTelecomInput).call(this, input, data);
        return {
            person: data,
        };
    }
}
_UpdateProfileRequestFactory_instances = new WeakSet(), _UpdateProfileRequestFactory_transformScalarInput = function _UpdateProfileRequestFactory_transformScalarInput(key, inputVal, data) {
    if (isUndefined(inputVal)) {
        return;
    }
    data[key] = inputVal;
}, _UpdateProfileRequestFactory_transformNameInput = function _UpdateProfileRequestFactory_transformNameInput(input, data) {
    let includeName = false;
    const { firstName, lastName } = input;
    const name = {};
    if (isNotNullOrUndefined(firstName)) {
        includeName = true;
        name.given = [firstName];
    }
    if (isNotNullOrUndefined(lastName)) {
        includeName = true;
        name.family = lastName;
    }
    if (!includeName) {
        return;
    }
    data.name = [name];
}, _UpdateProfileRequestFactory_transformAddressInput = function _UpdateProfileRequestFactory_transformAddressInput(input, data) {
    let includeAddress = false;
    const { addressUnit, addressStreet, city, stateOrProvidence, postageOrZipCode, } = input;
    const address = {};
    if (isNotNullOrUndefined(addressUnit) ||
        isNotNullOrUndefined(addressStreet)) {
        includeAddress = true;
        const line = [];
        if (isNotNullOrUndefined(addressStreet)) {
            line.push(addressStreet);
        }
        if (isNotNullOrUndefined(addressUnit)) {
            line.push(addressUnit);
        }
        address.line = line;
    }
    if (isNotNullOrUndefined(city)) {
        includeAddress = true;
        address.city = city;
    }
    if (isNotNullOrUndefined(stateOrProvidence)) {
        includeAddress = true;
        address.state = stateOrProvidence;
    }
    if (isNotNullOrUndefined(postageOrZipCode)) {
        includeAddress = true;
        address.postalCode = postageOrZipCode;
    }
    if (!includeAddress) {
        return;
    }
    data.address = [address];
}, _UpdateProfileRequestFactory_transformGenderInput = function _UpdateProfileRequestFactory_transformGenderInput(input, data) {
    const gender = input.gender;
    if (isUndefined(gender)) {
        return;
    }
    data.gender = gender;
}, _UpdateProfileRequestFactory_transformTelecomInput = function _UpdateProfileRequestFactory_transformTelecomInput(input, data) {
    const contactPoints = [];
    const { homePhone, mobilePhone, workPhone, email } = input;
    if (isNotNullOrUndefined(homePhone)) {
        contactPoints.push({
            system: "phone",
            use: "home",
            value: homePhone,
        });
    }
    if (isNotNullOrUndefined(mobilePhone)) {
        contactPoints.push({
            system: "phone",
            use: "mobile",
            value: mobilePhone,
        });
    }
    if (isNotNullOrUndefined(workPhone)) {
        contactPoints.push({
            system: "phone",
            use: "work",
            value: workPhone,
        });
    }
    if (isNotNullOrUndefined(email)) {
        contactPoints.push({
            system: "email",
            value: email,
        });
    }
    if (contactPoints.length === 0) {
        return;
    }
    data.telecom = contactPoints;
};
