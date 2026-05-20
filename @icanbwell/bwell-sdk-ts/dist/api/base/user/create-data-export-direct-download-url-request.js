import { ValidationRequest, } from "../../../requests/index.js";
import { isNullOrUndefinedOrEmptyString } from "../../../utils/type-utils.js";
export class CreateDataExportDirectDownloadUrlRequestValidator {
    validate(data, errors) {
        if (isNullOrUndefinedOrEmptyString(data.exportId)) {
            errors.add("exportId is required");
        }
        if (isNullOrUndefinedOrEmptyString(data.password)) {
            errors.add("password is required");
        }
    }
}
/**
 * Request object for creating a direct download URL for a data export.
 * @category Requests
 * @title CreateDataExportDirectDownloadUrlRequest
 * @excerpt Request object for creating a direct download URL for a data export
 */
export class CreateDataExportDirectDownloadUrlRequest extends ValidationRequest {
    constructor() {
        super(...arguments);
        this.validator = new CreateDataExportDirectDownloadUrlRequestValidator();
    }
}
