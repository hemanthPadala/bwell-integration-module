import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when validation fails
 * @title ValidationError
 * @excerpt Error thrown when validation fails
 
 * @category Errors
 */
export class ValidationError extends BWellError {
    constructor(errors) {
        super(errors.join(". "));
        this.errors = errors;
        this.name = "ValidationError";
    }
}
