/**
 * Used when just querying for data.
 * Can have data AND errors
 *
 * @typeParam T - The type of the data being queried
 * @typeParam E - The type of the error, must extend BWellError (defaults to BWellError)
 * @title BWellQueryResult
 * @excerpt Used when just querying for data
 */
export class BWellQueryResult {
    constructor(data, error) {
        this.data = data;
        if (error !== null) {
            this.error = error;
        }
    }
    hasError() {
        return this.error !== undefined;
    }
    static error(error) {
        return new BWellQueryResult(undefined, error);
    }
}
