import { Attachment, Coding, Quantity, Reference } from "../common/index.js";
/**
 * Represents an answer value within questionnaire responses.
 * Supports multiple data types for comprehensive form responses.
 *
 * @category Models
 * @title QuestionnaireResponseAnswer
 * @excerpt Represents an answer value within questionnaire responses
 */
export type QuestionnaireResponseAnswer = {
    /** Boolean answer value */
    valueBoolean: boolean | null;
    /** Decimal number answer value */
    valueDecimal: number | null;
    /** Integer answer value */
    valueInteger: number | null;
    /** Date answer value */
    valueDate: string | null;
    /** DateTime answer value */
    valueDateTime: string | null;
    /** String answer value */
    valueString: string | null;
    /** URI answer value */
    valueUri: string | null;
    /** File attachment answer */
    valueAttachment: Attachment | null;
    /** Coded answer value */
    valueCoding: Coding | null;
    /** Quantity answer with units */
    valueQuantity: Quantity | null;
    /** Reference to another resource */
    valueReference: Reference;
};
