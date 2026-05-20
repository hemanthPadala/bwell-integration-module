import { HumanName, Identifier } from "./index.js";
/**
 * Represents a practitioner resource.
 * @category Models
 * @type Practitioner
 * @excerpt Practitioner Resource
 */
export type Practitioner = {
    /** The GraphQL typename for the practitioner. */
    __typename: "Practitioner";
    /** Logical id of the resource. */
    id: string;
    /** Name(s) of the practitioner. */
    name: (HumanName | null)[] | null;
    /** Identifiers for the practitioner. */
    identifier: (Identifier | null)[] | null;
};
