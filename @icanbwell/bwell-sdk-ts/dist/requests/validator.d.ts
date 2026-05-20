/**
 * Validator is an interface which only implements a `validate` method which
 * validates some data and collects the validation errors into an error collector
 * @private
 * @title Validator
 * @excerpt Validator is an interface which only implements a `validate` method which validates some data and collects the validation errors into an error collector
 
 */
export interface Validator<T> {
    /**
     * Validates provided data (T) and collects validation errors into an error
     * collector
     *
     * @param {T} data - data to validate
     * @param {ErrorsCollector} errors - Object to collect validation errors
     *
     * @example
     * // Class that validates a string is not blank
     * class TestValidator implements Validator<string> {
     *   validate(data: string, errors: ErrorsCollector): void {
     *     if (data.length > 0) {
     *       return;
     *     }
     *
     *     // Add the error to the errors collector
     *     errors.add("string cannot be blank");
     *   }
     * }
     */
    validate(data: T, errors: ErrorsCollector): void;
}
/**
 * Interface for collecting errors during data validation
 * @private
 * @title ErrorsCollector
 * @excerpt Interface for collecting errors during data validation
 
 */
export interface ErrorsCollector {
    /**
     * Adds a new error to the collection
     *
     * @param {string} error - string describing a validation error
     */
    add(error: string): void;
    /**
     * Returns the collected errors
     *
     * @returns {string[]}
     */
    errors(): string[];
    /**
     * @returns {boolean} - true if the collector has collected errors
     */
    hasErrors(): boolean;
}
/**
 * Implementation of ErrorsCollector for collecting validation errors
 * @private
 * @title ValidationErrorsCollector
 * @excerpt Implementation of ErrorsCollector for collecting validation errors
 
 */
export declare class ValidationErrorsCollector implements ErrorsCollector {
    #private;
    add(error: string): void;
    errors(): string[];
    hasErrors(): boolean;
}
