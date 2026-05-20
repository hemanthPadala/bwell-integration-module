import { CodeableConcept } from "./codeable-concept.js";
import { Identifier } from "./identifier.js";
import { Ratio } from "./ratio.js";
import { Reference } from "./reference.js";
/**
 * Represents a medication resource.
 *
 * @category Models
 * @title Medication
 * @excerpt Represents a medication resource.
 */
export type Medication = {
    /** Resource type */
    resourceType: string | null;
    /** Logical id of the resource */
    id: string;
    /** Identifiers for this medication */
    identifier: (Identifier | null)[] | null;
    /** Medication code */
    code: CodeableConcept | null;
    /** Ingredients */
    ingredient: (MedicationIngredient | null)[] | null;
    /** Form of the medication */
    form: CodeableConcept | null;
};
/**
 * A Medication Ingredient resource
 *
 * @category Models
 * @title MedicationIngredient
 * @excerpt A Medication Ingredient resource
 */
export type MedicationIngredient = {
    /** Ingredient codes */
    itemCodeableConcept: CodeableConcept | null;
    /** Reference to a substance or medication type */
    itemReference: Reference<Medication> | null;
    /** Ingredient strength */
    strength: Ratio | null;
    /** Indication of whether this ingredient affects the therapeutic action of the drug.*/
    isActive: boolean | null;
};
