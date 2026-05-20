import { CodeableConcept } from "./codeable-concept.js";
import { Expression } from "./expression.js";
import { Period } from "./period.js";
import { Quantity } from "./quantity.js";
import { Range } from "./range.js";
import { Ratio } from "./ratio.js";
import { Reference } from "./reference.js";
/**
 * Represents an extension to FHIR resources.
 * Used to add additional data elements beyond the base resource definition.
 *
 * @category Models
 * @title Extension
 * @excerpt Represents an extension to FHIR resources
 */
export type Extension = {
    /** Extension identifier */
    id: string | null;
    /** Extension URL */
    url: string | null;
    /** Boolean extension value */
    valueBoolean: boolean | null;
    /** Integer extension value */
    valueInteger: number | null;
    /** String extension value */
    valueString: string | null;
    /** DateTime extension value */
    valueDateTime: string | null;
    /** Code extension value */
    valueCode: string | null;
    /** URI extension value */
    valueUri: string | null;
    /** Expression extension value */
    valueExpression: Expression | null;
    /** CodeableConcept extension value */
    valueCodeableConcept: CodeableConcept | null;
    /** Reference extension value */
    valueReference: Reference | null;
    /** Quantity extension value */
    valueQuantity: Quantity | null;
    /** Ratio extension value */
    valueRatio: Ratio | null;
    /** Range extension value */
    valueRange: Range | null;
    /** Period extension value */
    valuePeriod: Period | null;
    /** Time extension value */
    valueTime: string | null;
};
