import { CategoryCode, ConsentProvisionType, ConsentStatus, PersonGender } from "../../../models/enums/index.js";
export declare function isValidPersonGender(gender: string): gender is PersonGender;
export declare function isValidConsentStatus(status: string): status is ConsentStatus;
export declare function isValidCategoryCode(categoryCode: string): categoryCode is CategoryCode;
export declare function isValidConsentProvisionType(type: string): type is ConsentProvisionType;
