import { Identifier, Meta } from "../common/index.js";
import type { QuestionnaireResponseItem } from "./questionnaire-response-item.js";
import type { Questionnaire } from "./questionnaire.js";
/**
 * Represents a questionnaire response containing answers to questions.
 * Used to capture completed questionnaire data from users.
 *
 * @category Models
 * @title QuestionnaireResponse
 * @excerpt Represents a questionnaire response containing answers to questions
 */
export type QuestionnaireResponse = {
    /** Resource type identifier */
    resourceType: string | null;
    /** Unique id for this response */
    id: string;
    /** Reference to the questionnaire being answered */
    questionnaire: string | null;
    /** Current status of the response */
    status: string | null;
    /** Metadata about the resource */
    meta: Meta | null;
    /** Business identifier for this response */
    identifier: Identifier | null;
    /** Groups and questions that make up the response */
    item: (QuestionnaireResponseItem | null)[] | null;
    /** Resources contained within this response */
    contained: (Questionnaire | null)[] | null;
};
