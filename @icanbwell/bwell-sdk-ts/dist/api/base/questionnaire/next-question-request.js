import { ValidationRequest, } from "../../../requests/index.js";
import { isNullOrUndefined, isNullOrUndefinedOrEmptyString, } from "../../../utils/type-utils.js";
class NextQuestionRequestValidator {
    validate(data, errors) {
        const questionnaireResponse = data.questionnaireResponse;
        if (isNullOrUndefined(questionnaireResponse)) {
            errors.add("questionnaireResponse is required");
            return;
        }
        if (isNullOrUndefinedOrEmptyString(questionnaireResponse.resourceType) ||
            questionnaireResponse.resourceType !== "QuestionnaireResponse") {
            errors.add('questionnaireResponse.resourceType must be "QuestionnaireResponse"');
        }
        if (isNullOrUndefinedOrEmptyString(questionnaireResponse.status)) {
            errors.add("questionnaireResponse.status is required");
        }
        if (isNullOrUndefinedOrEmptyString(questionnaireResponse.questionnaire)) {
            errors.add("questionnaireResponse.questionnaire is required");
        }
        if (isNullOrUndefined(questionnaireResponse.contained) ||
            questionnaireResponse.contained.length === 0) {
            errors.add("questionnaireResponse.contained must have at least one item");
        }
        else {
            let questionnaire = null;
            for (const resource of questionnaireResponse.contained) {
                if (isNullOrUndefined(resource)) {
                    errors.add("questionnaireResponse.contained item cannot be null or undefined");
                    break;
                }
                if (resource.resourceType === "Questionnaire") {
                    questionnaire = resource;
                    break;
                }
            }
            if (isNullOrUndefined(questionnaire)) {
                errors.add("questionnaireResponse.contained must contain a Questionnaire resource");
                return;
            }
            if (isNullOrUndefinedOrEmptyString(questionnaire.id)) {
                errors.add("questionnaireResponse.contained Questionnaire resource must have an id");
            }
        }
    }
}
/**
 * Request object for handling next question mutations.
 * @experimental This class is experimental and may change in future releases.
 * @category Requests
 * @title NextQuestionRequest
 * @excerpt Request object for handling next question mutations
 */
export class NextQuestionRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new NextQuestionRequestValidator();
    }
}
