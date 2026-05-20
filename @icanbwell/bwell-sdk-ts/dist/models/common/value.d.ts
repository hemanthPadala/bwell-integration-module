import { CodeableConcept, Period, Ratio } from "./index.js";
import { Quantity } from "./quantity.js";
import { Range } from "./range.js";
/**
 * Represents a value that can be one of several types.
 *
 * @category Models
 * @title Value
 * @excerpt Represents a value that can be one of several types
 */
export type Value = {
    valueQuantity: Quantity | null;
    valueCodeableConcept: CodeableConcept | null;
    valueString: string | null;
    valueBoolean: boolean | null;
    valueDateTime: string | null;
    valueTime: string | null;
    valueInteger: number | null;
    valueRatio: Ratio | null;
    valueRange: Range | null;
    valuePeriod: Period | null;
};
