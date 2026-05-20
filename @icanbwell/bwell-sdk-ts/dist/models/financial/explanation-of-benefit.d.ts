import { Attachment, CodeableConcept, Coding, Identifier, Meta, Money, Period, Quantity, Reference } from "../index.js";
/**
 * Care Team member information.
 *
 * @category Models
 * @title ExplanationOfBenefitCareTeam
 * @excerpt Care team member details
 */
export type ExplanationOfBenefitCareTeam = {
    /** Unique id for inter-element referencing */
    id: string | null;
    /** Order of care team */
    sequence: number | null;
    /** Practitioner or organization */
    provider: Reference | null;
    /** Function within the team */
    role: CodeableConcept | null;
    /** Practitioner credential or specialization */
    qualification: CodeableConcept | null;
};
/**
 * Diagnosis information.
 *
 * @category Models
 * @title ExplanationOfBenefitDiagnosis
 * @excerpt Diagnosis details
 */
export type ExplanationOfBenefitDiagnosis = {
    /** Unique id for inter-element referencing */
    id: string | null;
    /** Diagnosis instance identifier */
    sequence: number | null;
    /** Nature of illness or problem */
    diagnosisCodeableConcept: CodeableConcept | null;
    /** Nature of illness or problem */
    diagnosisReference: Reference<unknown> | null;
    /** Timing or nature of the diagnosis */
    type: (CodeableConcept | null)[] | null;
    /** Present on admission */
    onAdmission: CodeableConcept | null;
    /** Package billing code */
    packageCode: CodeableConcept | null;
};
/**
 * Patient insurance information.
 *
 * @category Models
 * @title ExplanationOfBenefitInsurance
 * @excerpt Insurance coverage information
 */
export type ExplanationOfBenefitInsurance = {
    /** Coverage to be used for adjudication */
    focal: boolean | null;
    /** Insurance information */
    coverage: Reference | null;
};
/**
 * Adjudication details.
 *
 * @category Models
 * @title ExplanationOfBenefitAdjudication
 * @excerpt Adjudication information
 */
export type ExplanationOfBenefitAdjudication = {
    /** Unique id for inter-element referencing */
    id: string | null;
    /** Type of adjudication information */
    category: CodeableConcept | null;
    /** Monetary amount */
    amount: Money | null;
    /** A code supporting the understanding of the adjudication */
    reason: CodeableConcept | null;
    /** A non-monetary value associated with the category. Mutually exclusive to the amount element above */
    value: number | null;
};
/**
 * Product or service provided.
 *
 * @category Models
 * @title ExplanationOfBenefitItem
 * @excerpt Line item details
 */
export type ExplanationOfBenefitItem = {
    /** Unique id for inter-element referencing */
    id: string | null;
    /** Item instance identifier */
    sequence: number | null;
    /** Anatomical location */
    bodySite: CodeableConcept | null;
    /** Place of service or where product was supplied */
    locationCodeableConcept: CodeableConcept | null;
    /** Product or service billing modifiers */
    modifier: (CodeableConcept | null)[] | null;
    /** Applicable note numbers */
    noteNumber: (number | null)[] | null;
    /** Billing, service, product, or drug code */
    productOrService: CodeableConcept | null;
    /** Count of products or services */
    quantity: Quantity | null;
    /** Revenue or cost center code */
    revenue: CodeableConcept | null;
    /** Total item cost */
    net: Money | null;
    /** Date or dates of service or product delivery */
    servicedDate: string | null;
    /** Date or dates of service or product delivery */
    servicedPeriod: Period | null;
    /** Adjudication details */
    adjudication: (ExplanationOfBenefitAdjudication | null)[] | null;
};
/**
 * Supporting information.
 *
 * @category Models
 * @title ExplanationOfBenefitSupportingInfo
 * @excerpt Additional information to support the claim
 */
export type ExplanationOfBenefitSupportingInfo = {
    /** Information instance identifier */
    sequence: number | null;
    /** Classification of the supplied information */
    category: CodeableConcept | null;
    /** Type of information */
    code: CodeableConcept | null;
    /** When it occurred */
    timingDate: string | null;
    /** When it occurred */
    timingPeriod: Period | null;
    /** Data to be provided */
    valueBoolean: boolean | null;
    /** Data to be provided */
    valueString: string | null;
    /** Data to be provided */
    valueQuantity: Quantity | null;
    /** Data to be provided */
    valueAttachment: Attachment | null;
    /** Data to be provided */
    valueReference: Reference | null;
    /** Explanation for the information */
    reason: Coding | null;
};
/**
 * Adjudication totals.
 *
 * @category Models
 * @title ExplanationOfBenefitTotal
 * @excerpt Total benefit amounts
 */
export type ExplanationOfBenefitTotal = {
    /** Type of adjudication information */
    category: CodeableConcept | null;
    /** Financial total for the category */
    amount: Money | null;
};
/**
 * Payment details.
 *
 * @category Models
 * @title ExplanationOfBenefitPayment
 * @excerpt Payment information
 */
export type ExplanationOfBenefitPayment = {
    /** Unique id for inter-element referencing */
    id: string | null;
    /** Partial or complete payment */
    type: CodeableConcept | null;
    /** Payment adjustment for non-claim issues */
    adjustment: Money | null;
    /** Payable amount after adjustment */
    amount: Money | null;
    /** Expected date of payment */
    date: string | null;
};
/**
 * Recipient of benefits payable.
 *
 * @category Models
 * @title ExplanationOfBenefitPayee
 * @excerpt Payee information
 */
export type ExplanationOfBenefitPayee = {
    /** Category of recipient */
    type: CodeableConcept | null;
    /** Recipient reference */
    party: Reference | null;
};
/**
 * Processing notes.
 *
 * @category Models
 * @title ExplanationOfBenefitProcessNote
 * @excerpt Processing note information
 */
export type ExplanationOfBenefitProcessNote = {
    /** The business purpose of the note text */
    type: string | null;
    /** The explanation or description */
    text: string | null;
};
/**
 * Prior or corollary claims.
 *
 * @category Models
 * @title ExplanationOfBenefitRelated
 * @excerpt Related claim information
 */
export type ExplanationOfBenefitRelated = {
    /** How the reference claim is related */
    relationship: CodeableConcept | null;
    /** File or case reference */
    reference: Identifier | null;
};
/**
 * Explanation of Benefit resource.
 * This resource provides the adjudication details from the processing of a claim.
 *
 * @category Models
 * @title ExplanationOfBenefit
 * @excerpt Explanation of Benefit resource for claim adjudication
 */
export type ExplanationOfBenefit = {
    /** Logical id of this artifact */
    id: string;
    /** Metadata about the resource */
    meta: Meta | null;
    /** Business identifiers for this explanation of benefit */
    identifier: (Identifier | null)[] | null;
    /** Active | cancelled | draft | entered-in-error */
    status: string | null;
    /** Category or discipline */
    type: CodeableConcept | null;
    /** More granular claim type */
    subType: CodeableConcept | null;
    /** claim | preauthorization | predetermination */
    use: string | null;
    /** The recipient of the products and services */
    patient: Reference | null;
    /** The adjudication results which are presented at the header level rather than at the line-item or add-item levels */
    adjudication: (ExplanationOfBenefitAdjudication | null)[] | null;
    /** Relevant time frame for the claim */
    billablePeriod: Period | null;
    /** Benefit eligibility period */
    benefitPeriod: Period | null;
    /** Response creation date */
    created: string | null;
    /** Party responsible for reimbursement */
    insurer: Reference | null;
    /** Party responsible for the claim */
    provider: Reference | null;
    /** Prior or corollary claims */
    related: (ExplanationOfBenefitRelated | null)[] | null;
    /** queued | complete | error | partial */
    outcome: string | null;
    /** Disposition message */
    disposition: string | null;
    /** Care Team members */
    careTeam: (ExplanationOfBenefitCareTeam | null)[] | null;
    /** Pertinent diagnosis information */
    diagnosis: (ExplanationOfBenefitDiagnosis | null)[] | null;
    /** Patient insurance information */
    insurance: (ExplanationOfBenefitInsurance | null)[] | null;
    /** Product or service provided */
    item: (ExplanationOfBenefitItem | null)[] | null;
    /** Adjudication totals */
    total: (ExplanationOfBenefitTotal | null)[] | null;
    /** Supporting information */
    supportingInfo: (ExplanationOfBenefitSupportingInfo | null)[] | null;
    /** Payment details */
    payment: ExplanationOfBenefitPayment | null;
    /** Party to be paid any benefits payable */
    payee: ExplanationOfBenefitPayee | null;
    /** Note text */
    processNote: (ExplanationOfBenefitProcessNote | null)[] | null;
};
