/**
 * Represents a score value with description and calculation details.
 * Used for ranking and scoring systems in health resources.
 *
 * @category Models
 * @title Score
 * @excerpt Score value with calculation details
 */
export type Score = {
    /** Numeric score value */
    value: number | null;
    /** Human-readable description of the score */
    description: string | null;
    /** Details about how the score was calculated */
    calculation: string | null;
};
