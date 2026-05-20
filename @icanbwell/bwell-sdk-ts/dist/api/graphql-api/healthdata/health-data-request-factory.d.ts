import { GetAllergyIntolerancesQueryVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { FieldSortOrder, HealthDataRequest } from "../../base/index.js";
/**
 * @note All health data request queries (non group resource queries) should take
 * the same variables so this aliases GetAllergyIntolerancesQueryVariables as a
 * generic placeholder type
 */
export type HealthDataRequestVariables = GetAllergyIntolerancesQueryVariables;
/**
 * Converts a field sort order to a FHIR string representation.
 * @param ordering The field sort order to convert.
 * @returns The string representation of the field sort order.
 */
export declare function toSortString(ordering: FieldSortOrder<string>): string;
export declare class HealthDataRequestFactory implements RequestFactory<HealthDataRequest, HealthDataRequestVariables> {
    create(request: HealthDataRequest): HealthDataRequestVariables;
}
