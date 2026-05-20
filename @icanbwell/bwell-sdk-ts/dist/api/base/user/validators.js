import { categoryCodeValues, consentProvisionTypeValues, consentStatusValues, personGenderValues, } from "../../../models/enums/index.js";
export function isValidPersonGender(gender) {
    return personGenderValues.includes(gender);
}
export function isValidConsentStatus(status) {
    return consentStatusValues.includes(status);
}
export function isValidCategoryCode(categoryCode) {
    return categoryCodeValues.includes(categoryCode);
}
export function isValidConsentProvisionType(type) {
    return consentProvisionTypeValues.includes(type);
}
