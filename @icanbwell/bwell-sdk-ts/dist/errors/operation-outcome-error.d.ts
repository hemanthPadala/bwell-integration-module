import { OperationOutcome } from "../results/index.js";
import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when an operation outcome error occurs
 * @title OperationOutcomeError
 * @excerpt Error thrown when an operation outcome error occurs
 
 * @category Errors
 */
export declare class OperationOutcomeError extends BWellError {
    readonly operationOutcome: OperationOutcome;
    constructor(operationOutcome: OperationOutcome);
}
