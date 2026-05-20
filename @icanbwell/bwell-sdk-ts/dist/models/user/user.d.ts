/**
 * User model representing the relationship between bWell and client FHIR person identifiers.
 * Used to link user identities across different systems.
 *
 * @category Models
 * @title User
 * @excerpt User identity mapping between bWell and client systems
 */
export type User = {
    bwellFhirPersonId: string;
    clientFhirPersonId: string;
};
