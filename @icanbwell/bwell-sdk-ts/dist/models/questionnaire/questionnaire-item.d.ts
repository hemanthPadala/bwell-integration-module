/**
 * Represents an item (question or group) within a questionnaire.
 * Can contain nested items for hierarchical question structures.
 *
 * @category Models
 * @title QuestionnaireItem
 * @excerpt Represents an item (question or group) within a questionnaire.
 */
export type QuestionnaireItem = {
    /** Unique identifier for this item */
    linkId: string | null;
    /** E.g. "1(a)", "2.5.3" */
    prefix: string | null;
    /** Primary text for the item */
    text: string | null;
    /** The type of questionnaire item */
    type: string | null;
    /** Controls how multiple items are enabled */
    enableBehavior: string | null;
    /** Whether the item must be included */
    required: boolean | null;
    /** Whether the item may repeat */
    repeats: boolean | null;
    /** Don't allow human editing */
    readOnly: boolean | null;
    /** No more than this many characters */
    maxLength: number | null;
    /** Nested items (for hierarchical questions) */
    item: (QuestionnaireItem | null)[] | null;
    /** Additional extensions (complex structure maintained as-is) */
    extension: (string | null)[] | null;
    /** Enable when conditions (complex structure maintained as-is) */
    enableWhen: (string | null)[] | null;
    /** Permitted answer options (complex structure maintained as-is) */
    answerOption: (string | null)[] | null;
    /** Default values (complex structure maintained as-is) */
    initial: (string | null)[] | null;
};
