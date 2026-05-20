import type { Organization, Period, Quantity, Reference } from "./index.js";
/**
 * Represents the initial fill component of a dispense request.
 *
 * @category Models
 * @title InitialFill
 * @excerpt Represents the initial fill component of a dispense request.
 */
export type InitialFill = {
    /**
     * Unique id for the element.
     */
    id: string | null;
    /**
     * The amount or quantity to provide as part of the first dispense.
     */
    quantity: Quantity | null;
    /**
     * The length of time that the first dispense is expected to last.
     */
    duration: Quantity | null;
};
/**
 * Represents a medication request dispense request.
 * Indicates the specific details for the dispense or medication supply part of a
 * medication request (also known as a Medication Prescription or Medication Order).
 *
 * @category Models
 * @title DispenseRequest
 * @excerpt Represents a medication request dispense request.
 */
export type DispenseRequest = {
    /**
     * Unique id for the element.
     */
    id: string | null;
    /**
     * Indicates the quantity or duration for the first dispense of the medication.
     */
    initialFill: InitialFill | null;
    /**
     * The minimum period of time that must occur between dispenses of the medication.
     */
    dispenseInterval: Quantity | null;
    /**
     * This indicates the validity period of a prescription (stale dating the Prescription).
     */
    validityPeriod: Period | null;
    /**
     * An integer indicating the number of times, in addition to the original dispense,
     * (aka refills or repeats) that the patient can receive the prescribed medication.
     */
    numberOfRepeatsAllowed: number | null;
    /**
     * The amount that is to be dispensed for one fill.
     */
    quantity: Quantity | null;
    /**
     * Identifies the period time over which the supplied product is expected to be used,
     * or the length of time the dispense is expected to last.
     */
    expectedSupplyDuration: Quantity | null;
    /**
     * Indicates the intended dispensing Organization specified by the prescriber.
     */
    performer: Reference<Organization> | null;
};
