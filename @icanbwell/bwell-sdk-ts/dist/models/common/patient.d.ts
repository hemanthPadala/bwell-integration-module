import { CodeableConcept, HumanName } from "./index.js";
/**
 * Represents a language which may be used to communicate with the patient about their health.
 * @category Models
 * @type PatientCommunication
 * @excerpt Patient Communication
 */
export type PatientCommunication = {
    /** The language used to communicate with the patient. */
    language: CodeableConcept | null;
};
/**
 * Represents a patient resource.
 * @category Models
 * @type Patient
 * @excerpt Patient Resource
 */
export type Patient = {
    /** The GraphQL typename for the patient. */
    __typename: "Patient";
    /** The logical id of the resource. */
    id: string;
    /** Name(s) of the patient. */
    name: (HumanName | null)[] | null;
    /** Administrative Gender */
    gender: string | null;
    /** The date of birth for the patient. */
    birthDate: string | null;
    /** A language which may be used to communicate with the patient about their health. */
    communication: (PatientCommunication | null)[] | null;
};
