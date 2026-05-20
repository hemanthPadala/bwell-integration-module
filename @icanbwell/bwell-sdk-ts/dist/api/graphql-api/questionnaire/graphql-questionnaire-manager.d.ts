import { LoggerProvider } from "../../../logger/index.js";
import { QuestionnaireResponse } from "../../../models/index.js";
import { BWellTransactionResult } from "../../../results/index.js";
import { BaseManagerError } from "../../base/errors.js";
import { NextQuestionRequest } from "../../base/questionnaire/next-question-request.js";
import { QuestionnaireManager } from "../../base/questionnaire/questionnaire-manager.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import type { GraphQLSdk } from "../graphql-sdk/index.js";
export declare class GraphQLQuestionnaireManager extends GraphQLManager implements QuestionnaireManager {
    #private;
    constructor(sdk: GraphQLSdk, loggerProvider?: LoggerProvider);
    /**
     * Executes the nextQuestion mutation.
     * @experimental This method is experimental and may change in future releases.
     *
     * @param request - The request containing the questionnaire response data
     * @returns Promise resolving to the next question results or an error
     */
    nextQuestion(request: NextQuestionRequest): Promise<BWellTransactionResult<QuestionnaireResponse, BaseManagerError>>;
}
