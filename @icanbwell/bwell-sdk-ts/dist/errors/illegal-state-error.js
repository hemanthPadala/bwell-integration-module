import { BWellError } from "./bwell-error.js";
/**
 * Error thrown when an illegal state is encountered
 * @title IllegalStateError
 * @excerpt Error thrown when an illegal state is encountered
 
 * @category Errors
 */
export class IllegalStateError extends BWellError {
    constructor(message = "Illegal State Error") {
        super(message);
        this.name = "IllegalStateError";
    }
}
