import type { CodeableConcept, EntryBundle, HealthDataResponse, HumanName, Identifier, Location, Meta, Narrative, Organization, Quantity, Reference } from "../common/index.js";
import { Encounter, Observation } from "./index.js";
/**
 * Represents an immunization resource matching GraphQL structure.
 * Based on FHIR Immunization resource with GraphQL-compatible structure.
 *
 * @category Models
 * @title Immunization
 * @excerpt Represents an immunization resource
 */
export type Immunization = {
    /** A set of rules under which this content was created */
    resourceType: string | null;
    /** Logical id of this artifact */
    id: string;
    /** Business identifiers for this immunization */
    identifier: (Identifier | null)[] | null;
    /** Metadata about the resource */
    meta: Meta | null;
    /** Text summary of the resource, for human interpretation */
    text: Narrative | null;
    /** Status of the immunization event */
    status: string | null;
    /** Expiration date of vaccine */
    expirationDate: string | null;
    /** Report origin */
    reportOrigin: CodeableConcept | null;
    /** Vaccine administered */
    vaccineCode: CodeableConcept | null;
    /** Reason for the current status */
    statusReason: CodeableConcept | null;
    /** Date vaccine administered */
    occurrenceDateTime: string | null;
    /** Whether the record is from the primary source */
    primarySource: boolean | null;
    /** Dose quantity administered */
    doseQuantity: Quantity | null;
    /** Reactions following immunization */
    reaction: (ImmunizationReaction | null)[] | null;
    /** Protocols applied */
    protocolApplied: (ImmunizationProtocolApplied | null)[] | null;
    /** Manufacturer organization */
    manufacturer: Reference<Organization> | null;
    /** Lot number of vaccine */
    lotNumber: string | null;
    /** Body site of administration */
    site: CodeableConcept | null;
    /** Route of administration */
    route: CodeableConcept | null;
    /** Performer(s) of the immunization */
    performer: (ImmunizationPerformer | null)[] | null;
    /** Location where immunization was given */
    location: Reference<Location> | null;
    /** Reason codes for immunization */
    reasonCode: (CodeableConcept | null)[] | null;
    /** The visit or admission or other contact between patient and health care provider the immunization was performed as part of.  */
    encounter: Reference<Encounter> | null;
};
/**
 * Represents a reaction that occurred as a result of an immunization.
 *
 * @category Models
 * @type ImmunizationReaction
 * @excerpt Immunization Reaction
 */
type ImmunizationReaction = {
    /** Date(/time) when the reaction occurred. */
    date: string | null;
    /** Indicates if the reaction was reported. */
    reported: boolean | null;
    /** Reference to the detailed observation of the reaction. */
    detail: Reference<Observation> | null;
};
/**
 * Represents a protocol applied during immunization.
 *
 * @category Models
 * @type ImmunizationProtocolApplied
 * @excerpt Immunization Protocol Applied
 */
type ImmunizationProtocolApplied = {
    /** Dose number as a string, if available. */
    doseNumberString: string | null;
    /** Dose number as a positive integer, if available. */
    doseNumberPositiveInt: number | null;
};
/**
 * Represents a performer of the immunization event.
 *
 * @category Models
 * @type ImmunizationPerformer
 * @excerpt Immunization Performer
 */
type ImmunizationPerformer = {
    /** Reference to the actor (practitioner or organization) who performed the immunization. */
    actor: Reference<ImmunizationPerformerActor> | null;
};
/**
 * Represents the actor who performed the immunization, which can be a practitioner or an organization.
 *
 * @category Models
 * @type ImmunizationPerformerActor
 * @excerpt Immunization Performer Actor
 */
type ImmunizationPerformerActor = ImmunizationPerformerPractitioner | ImmunizationPerformerOrganization;
/**
 * Represents a practitioner who performed an immunization.
 *
 * @category Models
 * @type ImmunizationPerformerPractitioner
 * @excerpt Immunization Performer Practitioner
 */
type ImmunizationPerformerPractitioner = {
    __typename: "Practitioner";
    identifier: (Identifier | null)[] | null;
    name: (HumanName | null)[] | null;
};
/**
 * Represents an organization that performed an immunization.
 *
 * @category Models
 * @type ImmunizationPerformerOrganization
 * @excerpt Immunization Performer Organization
 */
type ImmunizationPerformerOrganization = {
    /** The GraphQL typename for the organization. */
    __typename: "Organization";
    /** A list of identifiers associated with the organization, or null if none. */
    identifier: (Identifier | null)[] | null;
    /** The name of the organization, or null if not available. */
    organizationName: string | null;
};
/**
 * Bundle of immunization search results.
 * Contains multiple immunization entries from search operations.
 *
 * @category Models
 * @title ImmunizationBundle
 * @excerpt Bundle of immunization search results
 */
export type ImmunizationBundle = EntryBundle<Immunization>;
/**
 * Response for immunization search results with paging info.
 *
 * @category Models
 * @title ImmunizationResponse
 * @excerpt Response for immunization search results with paging info.
 */
export type ImmunizationResponse = HealthDataResponse<Immunization>;
export {};
