import { QuestionnaireResponse } from "../../../models/questionnaire/index.js";
import { BWellTransactionResult } from "../../../results/index.js";
import { NextQuestionRequest } from "../../base/questionnaire/next-question-request.js";
import { BaseManagerError } from "../errors.js";
/**
 * Questionnaire Manager for dynamic questionnaire processing and response handling.
 * Provides methods for managing questionnaire workflows and form processing.
 * @title QuestionnaireManager
 * @excerpt Questionnaire Manager for dynamic questionnaire processing and response handling
 * @category Managers
 */
export interface QuestionnaireManager {
    /**
     * Processes the next question in a questionnaire flow.
     * Advances through dynamic questionnaire based on responses.
     * @experimental This method is experimental and may change in future releases.
     * @example
     * ```typescript
     * const nextQuestion = await sdk.questionnaire.nextQuestion(
     *   new NextQuestionRequest({
     *     questionnaireResponse: {
     *       resourceType: 'QuestionnaireResponse',
     *       status: 'in-progress',
     *       questionnaire: 'health-assessment',
     *       contained: []
     *     }
     *   })
     * );
     * ```
     */
    nextQuestion(request: NextQuestionRequest): Promise<BWellTransactionResult<QuestionnaireResponse, BaseManagerError>>;
}
