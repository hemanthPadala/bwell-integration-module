import { CodeableConcept } from "../common/codeable-concept.js";
import { Identifier } from "../common/identifier.js";
import { Period } from "../common/period.js";
import { Reference } from "../common/reference.js";
import { Meta, Organization, Patient, RelatedPerson } from "../index.js";
/**
 * A suite of underwriter specific classifiers.
 *
 * @category Models
 * @title CoverageClass
 * @excerpt A suite of underwriter specific classifiers for insurance coverage
 */
export type CoverageClass = {
    /** Unique id for the coverage class */
    id: string | null;
    /** Type of class such as 'group', 'plan' */
    type: CodeableConcept | null;
    /** Value associated with the type */
    value: string | null;
    /** Human readable description of the value */
    name: string | null;
};
/**
 * Union type representing entities that can pay for coverage.
 * Can be an Organization, Patient, or RelatedPerson.
 *
 * @category Models
 * @title CoveragePayor
 * @excerpt Entity that pays for insurance coverage
 */
export type CoveragePayor = Organization | Patient | RelatedPerson;
/**
 * Coverage resource representing insurance or payment coverage.
 * Contains US Core fields for insurance coverage information.
 *
 * @category Models
 * @title Coverage
 * @excerpt Coverage resource representing insurance or payment coverage
 */
export type Coverage = {
    /** Logical id of this artifact */
    id: string;
    /** Resource type */
    resourceType: string;
    /** Metadata about the resource */
    meta: Meta | null;
    /** The status of the resource instance */
    status: string | null;
    /** The type of coverage */
    type: CodeableConcept | null;
    /** The party who benefits from the insurance coverage */
    beneficiary: Reference<Patient> | null;
    /** The program or plan underwriter or payor */
    payor: (Reference<CoveragePayor> | null)[] | null;
    /** A suite of underwriter specific classifiers */
    class: (CoverageClass | null)[] | null;
    /** Time period during which the coverage is in force */
    period: Period | null;
    /** Business identifiers for this coverage */
    identifier: (Identifier | null)[] | null;
    /** The insurer assigned ID for the Subscriber. */
    subscriberId: string | null;
    /** The relationship of beneficiary to the subscriber */
    relationship: CodeableConcept | null;
};
