import { NextQuestionMutationVariables } from "../../../graphql/operations/types.js";
import { ErrorsCollector, ValidationRequest, Validator } from "../../../requests/index.js";
/**
 * Input type for the `nextQuestion` mutation. Used to navigate through questionnaire questions.
 * @title NextQuestionRequestInput
 * @excerpt Input for navigating through questionnaire questions
 * @experimental This class is experimental and may change in future releases.
 * @category Inputs
 */
export type NextQuestionRequestInput = NextQuestionMutationVariables;
declare class NextQuestionRequestValidator implements Validator<NextQuestionRequestInput> {
    validate(data: NextQuestionRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for handling next question mutations.
 * @experimental This class is experimental and may change in future releases.
 * @category Requests
 * @title NextQuestionRequest
 * @excerpt Request object for handling next question mutations
 */
export declare class NextQuestionRequest extends ValidationRequest<NextQuestionRequestInput> {
    protected validator: NextQuestionRequestValidator;
}
export {};
