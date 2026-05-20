import { Address, ContactPoint, HumanName } from "../common/index.js";
/**
 * Person model representing demographics and administrative information about a person
 * independent of a specific health-related context.
 *
 * @category Models
 * @title Person
 * @excerpt Demographics and administrative information about a person
 */
export type Person = {
    /**
     * The logical id of the resource, as used in the URL for the resource. Once
     * assigned, this value never changes.
     */
    id: string;
    /**
     * Administrative Gender.
     * Uses the Code scalar type from the GraphQL schema.
     */
    gender: string | null;
    /**
     * The birth date for the person.
     * Uses the Date scalar type from the GraphQL schema.
     */
    birthDate: string | null;
    /**
     * The base language in which the resource is written.
     * Uses the Code scalar type from the GraphQL schema.
     */
    language: string | null;
    /**
     * One or more addresses for the person.
     */
    address: (Address | null)[] | null;
    /**
     * A contact detail for the person, e.g. a telephone number or an email address.
     */
    telecom: (ContactPoint | null)[] | null;
    /**
     * A name associated with the person.
     */
    name: (HumanName | null)[] | null;
};
