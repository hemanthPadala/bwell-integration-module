import type { QuestionnaireResponseAnswer } from "./questionnaire-response-answer.js";
/**
 * Represents an item within a questionnaire response.
 * Contains the question identifier, text, and nested items/answers.
 *
 * @category Models
 * @title QuestionnaireResponseItem
 * @excerpt Represents an item within a questionnaire response
 */
export type QuestionnaireResponseItem = {
    /** Unique identifier for this item within the questionnaire */
    linkId: string | null;
    /** Display text for this item */
    text: string | null;
    /** Nested questionnaire response items */
    item: (QuestionnaireResponseItem | null)[] | null;
    /** The response(s) to the question */
    answer: (QuestionnaireResponseAnswer | null)[] | null;
};
