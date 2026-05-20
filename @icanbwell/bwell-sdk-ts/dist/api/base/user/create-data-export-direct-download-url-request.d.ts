import { ErrorsCollector, ValidationRequest, Validator } from "../../../requests/index.js";
/**
 * Input type for creating a direct download URL for a data export. Requires export ID and password for secure access.
 * @category Inputs
 * @title CreateDataExportDirectDownloadUrlRequestInput
 * @excerpt Input for creating data export direct download URLs
 */
export type CreateDataExportDirectDownloadUrlRequestInput = {
    exportId: string;
    password: string;
};
export declare class CreateDataExportDirectDownloadUrlRequestValidator implements Validator<CreateDataExportDirectDownloadUrlRequestInput> {
    validate(data: CreateDataExportDirectDownloadUrlRequestInput, errors: ErrorsCollector): void;
}
/**
 * Request object for creating a direct download URL for a data export.
 * @category Requests
 * @title CreateDataExportDirectDownloadUrlRequest
 * @excerpt Request object for creating a direct download URL for a data export
 */
export declare class CreateDataExportDirectDownloadUrlRequest extends ValidationRequest<CreateDataExportDirectDownloadUrlRequestInput> {
    protected validator: Validator<CreateDataExportDirectDownloadUrlRequestInput>;
}
