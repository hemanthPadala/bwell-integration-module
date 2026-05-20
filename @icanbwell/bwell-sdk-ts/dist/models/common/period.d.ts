/**
 * Represents a period of time with optional start and end dates.
 * Used in FHIR resources to specify time ranges.
 *
 * @category Models
 * @title Period
 * @excerpt Represents a period of time with optional start...
 */
export type Period = {
    /** Start date/time */
    start: string | null;
    /** End date/time */
    end: string | null;
};
