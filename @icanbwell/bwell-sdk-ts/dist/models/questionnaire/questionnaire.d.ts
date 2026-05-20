import { Identifier, Meta } from "../common/index.js";
import type { QuestionnaireItem } from "./questionnaire-item.js";
/**
 * Represents a questionnaire definition containing questions and structure.
 * Used to define the structure and questions that can be answered in a questionnaire response.
 *
 * @category Models
 * @title Questionnaire
 * @excerpt Represents a questionnaire definition containing questions and structure
 */
export type Questionnaire = {
    /** Resource type of the contained resource */
    resourceType: string | null;
    /** Unique identifier for the contained resource */
    id: string;
    /** Name of the questionnaire */
    name: string | null;
    /** Title of the questionnaire */
    title: string | null;
    /** Publication status */
    status: string | null;
    /** Natural language description */
    description: string | null;
    /** Metadata about the contained resource */
    meta: Meta | null;
    /** Business identifiers for the contained resource */
    identifier: (Identifier | null)[] | null;
    /** The questions and structure of the questionnaire */
    item: (QuestionnaireItem | null)[] | null;
};
