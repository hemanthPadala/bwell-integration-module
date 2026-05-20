import type { CodeableConcept } from "./codeable-concept.js";
import type { Quantity } from "./quantity.js";
import type { Range } from "./range.js";
import type { Ratio } from "./ratio.js";
import type { Timing } from "./timing.js";
/**
 * Represents dose and rate information for medication dosage.
 *
 * @category Models
 * @title DoseAndRate
 * @excerpt Dose and rate information for medication dosage
 */
export type DoseAndRate = {
    /** Unique identifier for this dose and rate element */
    id: string | null;
    /** The kind of dose or rate specified */
    type: CodeableConcept | null;
    /** Amount of medication per dose as a range */
    doseRange: Range | null;
    /** Amount of medication per dose as a quantity */
    doseQuantity: Quantity | null;
    /** Amount of medication per unit of time as a quantity */
    rateQuantity: Quantity | null;
    /** Amount of medication per unit of time as a range */
    rateRange: Range | null;
    /** Amount of medication per unit of time as a ratio */
    rateRatio: Ratio | null;
};
/**
 * Represents dosage instruction for medication.
 * Indicates how the medication is/was taken or should be taken by the patient.
 *
 * @category Models
 * @title Dosage
 * @excerpt Dosage instruction for medication
 */
export type Dosage = {
    /** Unique identifier for this dosage element */
    id: string | null;
    /** Supplemental instruction or warnings to the patient */
    additionalInstruction: (CodeableConcept | null)[] | null;
    /** Take "as needed" (boolean) */
    asNeededBoolean: boolean | null;
    /** Take "as needed" for condition */
    asNeededCodeableConcept: CodeableConcept | null;
    /** Amount of medication administered */
    doseAndRate: (DoseAndRate | null)[] | null;
    /** Upper limit on medication per administration */
    maxDosePerAdministration: Quantity | null;
    /** Upper limit on medication per lifetime of the patient */
    maxDosePerLifetime: Quantity | null;
    /** Upper limit on medication per unit of time */
    maxDosePerPeriod: Ratio | null;
    /** Technique for administering medication */
    method: CodeableConcept | null;
    /** Patient or consumer oriented instructions */
    patientInstruction: string | null;
    /** How drug should enter body */
    route: CodeableConcept | null;
    /** The order of the dosage instructions */
    sequence: number | null;
    /** Body site to administer to */
    site: CodeableConcept | null;
    /** Free text dosage instructions */
    text: string | null;
    /** When medication should be administered */
    timing: Timing | null;
};
