import { OperationOutcomeIssue } from "../../graphql/schema.js";
/**
 * FhirError model for the b.well SDK
 *
 * @category Models
 * @title FhirError
 * @excerpt FhirError model
 */
export type FhirError = {
    code: string;
    resource: FhirErrorResource;
};
/**
 * FhirErrorResource model for the b.well SDK
 *
 * @category Models
 * @title FhirErrorResource
 * @excerpt FhirErrorResource model
 */
export type FhirErrorResource = {
    resourceType: string;
    issue: OperationOutcomeIssue[];
};
