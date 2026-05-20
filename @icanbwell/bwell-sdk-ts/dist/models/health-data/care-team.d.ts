import { CodeableConcept, EntryBundle, HealthDataResponse, Identifier, Meta, Organization, Practitioner, Reference, RelatedPerson } from "../common/index.js";
import { PractitionerRole } from "../common/practitioner-role.js";
/**
 * A care team resource representing a set of people, organizations, and/or other care teams coordinating to deliver care.
 *
 * @category Models
 * @title CareTeam
 * @excerpt A care team represents people, organizations, and other care teams coordinating to deliver care.
 */
export type CareTeam = {
    /** The type of resource, always "CareTeam". */
    resourceType: "CareTeam";
    /** Logical id of the care team resource. */
    id: string;
    /** Business identifiers for the care team. */
    identifier: (Identifier | null)[] | null;
    /** Metadata about the resource. */
    meta: Meta | null;
    /** Status of the care team (e.g., active, suspended, inactive). */
    status: string | null;
    /** Name of the care team. */
    name: string | null;
    /** Category of the care team (e.g., long-term care, encounter-focused). */
    category: (CodeableConcept | null)[] | null;
    /** List of participants in the care team. */
    participant: (CareTeamParticipant | null)[] | null;
};
/**
 * Participant in a care team.
 *
 * @category Models
 * @title CareTeamParticipant
 * @excerpt Participant in a care team.
 */
export type CareTeamParticipant = {
    /** Roles of the participant in the care team. */
    role: (CodeableConcept | null)[] | null;
    /** Member reference and details. */
    member: Reference<CareTeamParticipantMember> | null;
};
/**
 * Organization participant in a care team.
 *
 * Represents an organization that is a member of a care team, with the organization name provided as `organizationName`.
 * Extends the Organization type, omitting the `name` property in favor of `organizationName`.
 *
 * @category Models
 * @title CareTeamParticipantMemberOrganization
 * @excerpt Organization participant in a care team.
 */
export type CareTeamParticipantMemberOrganization = {
    organizationName: string;
} & Omit<Organization, "name">;
/**
 * Member of a care team participant.
 *
 * @category Models
 * @title CareTeamParticipantMember
 * @excerpt Member of a care team participant
 */
export type CareTeamParticipantMember = CareTeamParticipantMemberOrganization | Practitioner | PractitionerRole | RelatedPerson;
/**
 * Bundle containing care team search results.
 *
 * @category Models
 * @title CareTeamBundle
 * @excerpt Bundle containing care team search results
 */
export type CareTeamBundle = EntryBundle<CareTeam>;
/**
 * Response for care team search results with paging info.
 *
 * @category Models
 * @title CareTeamResponse
 * @excerpt Response for care team search results with paging info.
 */
export type CareTeamResponse = HealthDataResponse<CareTeam>;
