import { CodeableConcept } from "./index.js";
/**
 * A record of a request for service such as diagnostic investigations, treatments, or operations to be performed.
 * @category Models
 * @title ServiceRequest
 * @excerpt A record of a request for service such as diagnostic investigations, treatments, or operations to be performed.
 */
export type ServiceRequest = {
    /**
     * The type of the FHIR resource. Should be 'ServiceRequest'.
     */
    resourceType: string | null;
    /**
     * The id of the resource.
     */
    id: string | null;
    /**
     * An explanation or justification for why this service is being requested in coded or textual form. This is often for billing purposes. May relate to the resources referred to in `supportingInfo`.
     */
    reasonCode: (CodeableConcept | null)[] | null;
};
