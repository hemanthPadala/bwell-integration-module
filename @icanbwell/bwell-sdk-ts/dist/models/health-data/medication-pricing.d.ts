import { Money } from "../common/index.js";
/**
 * Medication pricing.
 *
 * @category Models
 * @title MedicationPricing
 * @excerpt Medication pricing.
 */
export type MedicationPricing = {
    /** The price of the medication */
    price: Money | null;
    /** The name of the pharmacy providing the medication */
    pharmacy: string;
    /** A URL to the GoodRx page for the medication */
    drugUrl: string;
    /** A URL to the pharmacy's page for the medication */
    couponUrl: string;
};
/**
 * Response type for medication pricing.
 *
 * @category Models
 * @title MedicationPricingResponse
 * @excerpt Response type for medication pricing.
 */
export type MedicationPricingResponse = {
    resources: MedicationPricing[];
};
