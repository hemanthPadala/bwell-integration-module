import { Organization, Patient, Practitioner } from "../common/index.js";
import { Value } from "../common/value.js";
import { Annotation, CodeableConcept, Component, Encounter, HumanName, Identifier, Meta, Narrative, Period, Reference, ReferenceRange, ServiceRequest, Specimen } from "../index.js";
/**
 * Represents a observation resource.
 *
 * @category Models
 * @title Observation
 * @excerpt Represents an observation resource.
 */
export type Observation = Value & {
    /** A set of rules under which this content was created */
    resourceType: string | null;
    /** Logical id of this artifact */
    id: string;
    /** Business identifiers for this observation */
    identifier: (Identifier | null)[] | null;
    /** Metadata about the resource */
    meta: Meta | null;
    /** Text summary of the resource, for human interpretation */
    text: Narrative | null;
    /** Status of the observation */
    status: string | null;
    /** Category of the observation */
    category: (CodeableConcept | null)[] | null;
    /** The patient, or group of patients, location, or device this observation is about and into whose record the observation is placed. If the actual focus of the observation is different from the subject (or a sample of, part, or region of the subject), the `focus` element or the `code` itself specifies the actual focus of the observation. */
    subject: Reference<ObservationSubject> | null;
    /** The date and time this version of the observation was made available to providers, typically after the results have been reviewed and verified. */
    issued: string | null;
    /** A plan, proposal or order that is fulfilled in whole or in part by this event. For example, a MedicationRequest may require a patient to have laboratory test performed before it is dispensed. */
    basedOn: (Reference<ObservationBasedOn> | null)[] | null;
    /** Describes what was observed. Sometimes this is called the observation "name". */
    code: CodeableConcept | null;
    /** Guidance on how to interpret the value by comparison to a normal or recommended range. Multiple reference ranges are interpreted as an "OR". In other words, to represent two distinct target populations, two `referenceRange` elements would be used. */
    referenceRange: (ReferenceRange | null)[] | null;
    /** A categorical assessment of an observation value. For example, high, low, normal. */
    interpretation: (CodeableConcept | null)[] | null;
    /** Some observations have multiple component observations. These component observations are expressed as separate code value pairs that share the same attributes. Examples include systolic and diastolic component observations for blood pressure measurement and multiple component observations for genetics observations */
    component: (ObservationComponent | null)[] | null;
    /** The date and time the observation was made */
    effectiveDateTime: string | null;
    /** The period over which the observation was made */
    effectivePeriod: Period | null;
    /** Comments about the observation or the results. */
    note: (Annotation | null)[] | null;
    /** Who was responsible for asserting the observed value as "true". */
    performer: (Reference<ObservationPerformer> | null)[] | null;
    /** This observation is a group observation (e.g. a battery, a panel of tests, a set of vital sign measurements) that includes the target as a member of the group. */
    hasMember: (Reference<ObservationHasMember> | null)[] | null;
    /** The specimen that was used when this observation was made. */
    specimen: Reference<Specimen> | null;
    /** Provides a reason why the expected value in the element Observation.value[x] is missing. */
    dataAbsentReason: CodeableConcept | null;
    /** The healthcare event (e.g. a patient and healthcare provider interaction) during which this observation is made.  */
    encounter: Reference<Encounter> | null;
};
export type ObservationBasedOn = ServiceRequest;
export type ObservationHasMember = ObservationHasMemberObservation;
/**
 * Represents an Observation that is a member of a group observation.
 *
 * @category Models
 * @type ObservationHasMemberObservation
 * @excerpt Member Observation in Group
 */
type ObservationHasMemberObservation = {
    /** Logical id of the member observation. */
    id: string | null;
    /** Code describing the member observation. */
    code: CodeableConcept | null;
};
/**
 * Represents the performer of the observation, which can be a practitioner, patient, or organization.
 *
 * @category Models
 * @type ObservationPerformer
 * @excerpt Performer of Observation
 */
export type ObservationPerformer = Patient | Practitioner | Organization;
/**
 * Represents a component observation, combining Value and Component properties.
 *
 * @category Models
 * @type ObservationComponent
 * @excerpt Component Observation
 */
type ObservationComponent = Value & Component;
type ObservationSubject = ObservationSubjectPatient;
/**
 * Represents a patient who is the subject of the observation.
 *
 * @category Models
 * @type ObservationSubjectPatient
 * @excerpt Subject Patient for Observation
 */
type ObservationSubjectPatient = {
    /** The GraphQL typename for the patient. */
    __typename: "Patient";
    /** Name(s) of the patient. */
    name: (HumanName | null)[] | null;
};
export {};
