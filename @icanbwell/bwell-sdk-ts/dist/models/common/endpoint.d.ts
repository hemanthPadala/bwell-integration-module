import { EndpointStatus } from "../enums/endpoint-status.js";
import { Coding } from "./coding.js";
import { Identifier } from "./identifier.js";
/**
 * Represents a technical endpoint for communication.
 * Contains connection details for accessing external systems or services.
 *
 * @category Models
 * @title Endpoint
 * @excerpt Technical endpoint for external system communication
 */
export type Endpoint = {
    /** Human-readable name for the endpoint */
    name: string | null;
    /** Current operational status of the endpoint */
    status: EndpointStatus | null;
    /** Network address or URL for the endpoint */
    address: string | null;
    /** Business identifiers for the endpoint */
    identifier: Identifier[] | null;
    /** Type of connection (e.g., HL7-FHIR-REST, DICOM-WADO-RS) */
    connectionType: Coding | null;
};
