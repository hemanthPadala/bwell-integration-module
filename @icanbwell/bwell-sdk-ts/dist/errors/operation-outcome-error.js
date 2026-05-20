import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when an operation outcome error occurs
 * @title OperationOutcomeError
 * @excerpt Error thrown when an operation outcome error occurs
 
 * @category Errors
 */
export class OperationOutcomeError extends BWellError {
    constructor(operationOutcome) {
        super(operationOutcome.message());
        this.operationOutcome = operationOutcome;
        this.name = "OperationOutcomeError";
    }
}
