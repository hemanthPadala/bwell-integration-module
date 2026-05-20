import type { Range } from "./range.js";
/**
 * Represents a reference range with text description and low/high boundaries.
 * Extends the base Range type with additional text field.
 *
 * @category Models
 * @title ReferenceRange
 * @excerpt Represents a reference range with text description and...
 */
export type ReferenceRange = Range & {
    /** Text description of the reference range */
    text: string;
};
