import { CodeableConcept, HumanName, Identifier, Reference } from "./index.js";
/**
 * A sample to be used for analysis
 *
 * @category Models
 * @title Specimen
 * @excerpt A sample to be used for analysis
 */
export type Specimen = {
    identifier: (Identifier | null)[] | null;
    accessionIdentifier: Identifier | null;
    type: CodeableConcept | null;
    condition: (CodeableConcept | null)[] | null;
    collection: SpecimenCollection | null;
    status: SpecimenStatus | null;
    subject: Reference<{
        __typename: "Patient";
        name: HumanName | null;
    }> | null;
    receivedTime: string | null;
};
export declare enum SpecimenStatus {
    Available = "available",
    Unavailable = "unavailable",
    Unsatisfactory = "unsatisfactory",
    EnteredInError = "entered-in-error"
}
export type SpecimenCollection = {
    bodySite: CodeableConcept | null;
};
