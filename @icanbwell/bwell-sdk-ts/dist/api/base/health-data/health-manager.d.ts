import type { AllergyIntoleranceGroupsResponse, AllergyIntoleranceResponse, CarePlanGroupsResponse, CarePlanResponse, CareTeamResponse, ConditionGroupsResponse, ConditionResponse, DeviceMetricGroupsResponse, DeviceMetricResponse, DiagnosticReportLabGroupsResponse, DiagnosticReportResponse, EncounterGroupsResponse, EncounterResponse, HealthSummary, ImmunizationGroupsResponse, ImmunizationResponse, LabGroupsResponse, LabKnowledgeResponse, LabResponse, MedicationDispenseResponse, MedicationGroupsResponse, MedicationKnowledgeResponse, MedicationRequestResponse, MedicationStatementResponse, ProcedureGroupsResponse, ProcedureResponse, VitalSignGroupsResponse, VitalSignResponse } from "../../../models/health-data/index.js";
import type { BWellQueryResult } from "../../../results/index.js";
import type { BaseManagerError } from "../errors.js";
import type { AllergyIntoleranceGroupsRequest, CarePlanGroupsRequest, ConditionGroupsRequest, DeviceMetricGroupsRequest, DiagnosticReportLabGroupsRequest, EncounterGroupsRequest, HealthDataRequest, ImmunizationGroupsRequest, LabGroupsRequest, MedicationDispenseRequest, MedicationGroupsRequest, ProcedureGroupsRequest, VitalSignGroupsRequest } from "./health-data-request.js";
import { LabKnowledgeRequest } from "./lab-knowledge-request.js";
import { MedicationKnowledgeRequest } from "./medication-knowledge-request.js";
/**
 * Health Manager for patient health records and clinical data access.
 * Provides methods for retrieving health care records including conditions, medications,
 * labs, procedures, and other clinical data organized by groups.
 * @see https://build.fhir.org/patient.html
 * @title HealthManager
 * @excerpt Health Manager for patient health records and clinical data access
 * @category Managers
 */
export interface HealthManager {
    /**
     * Retrieve a summary view of current health care records by category. This view includes counts for AllergyIntolerance, CarePlan, Condition, Encounter, Immunization, Procedure, Vital Sign, Medication Statement, and Lab resources.
     *
     * @returns {Promise<BWellQueryResult<HealthSummary>>} A promise resolving to An object which based off of generated ResourceGroups representing an aggregation of AllergyIntolerance, CarePlan, Condition, Encounter, Immunization, Procedure, MedicationStatement, Observation (Vital Sign and Lab) resources.
     */
    getHealthSummary(): Promise<BWellQueryResult<HealthSummary, BaseManagerError>>;
    /**
     * Retrieves a list of allergy intolerance resources.
     * Gets individual allergy intolerance records for the authenticated user.
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<AllergyIntoleranceBundle>>} A promise resolving to an object representing the list of allergy intolerances retrieved.
     *
     * @example
     * ```typescript
     * // Without filtering
     * const allergies = await sdk.health.getAllergyIntolerances();
     *
     * // With filtering
     * const recentAllergies = await sdk.health.getAllergyIntolerances(
     *   new HealthDataRequest({
     *     lastUpdated: { value: '2024-01-01', prefix: 'ge' }
     *   })
     * );
     * ```
     */
    getAllergyIntolerances(request?: HealthDataRequest): Promise<BWellQueryResult<AllergyIntoleranceResponse, BaseManagerError>>;
    /**
     * Retrieves a list of AllergyIntoleranceGroup resources.
     * The method accepts a AllergyIntoleranceGroupsRequest object to specify the search criteria.
     *
     * @param {AllergyIntoleranceGroupsRequest} request - Request class instance for specifying the search criteria for retrieving AllergyIntoleranceGroup resources
     *
     * @returns {Promise<BWellQueryResult<AllergyIntoleranceGroupBundle>>} A promise resolving to an object representing the list of Allergy Intolerance Groups retrieved, along with potential validation or GraphQL errors.
     *
     * @example
     * ```typescript
     * // Without filtering
     * const allergyGroups = await sdk.health.getAllergyIntoleranceGroups();
     *
     * // With pagination
     * const pagedAllergyGroups = await sdk.health.getAllergyIntoleranceGroups(
     *   new AllergyIntoleranceGroupsRequest({
     *     page: 1,
     *     pageSize: 20
     *   })
     * );
     * ```
     */
    getAllergyIntoleranceGroups(request?: AllergyIntoleranceGroupsRequest): Promise<BWellQueryResult<AllergyIntoleranceGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of condition resources.
     * Gets individual condition records for the authenticated user.
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<ConditionGroupBundle>>} A promise resolving to an object representing the list of conditions retrieved.
     *
     * @example
     * ```typescript
     * const conditions = await sdk.health.getConditions();
     * ```
     */
    getConditions(request?: HealthDataRequest): Promise<BWellQueryResult<ConditionResponse, BaseManagerError>>;
    /**
     * Retrieves a list of condition groups resources.
     *
     * @param {ConditionGroupsRequest} request - Optional request class instance for specifying the search criteria for retrieving condition groups resources
     *
     * @returns {Promise<BWellQueryResult<ConditionGroupBundle>>} A promise resolving to an object representing he list of condition groups retrieved.
     *
     * @example
     * ```typescript
     * const conditions = await sdk.health.getConditionGroups();
     * ```
     */
    getConditionGroups(request?: ConditionGroupsRequest): Promise<BWellQueryResult<ConditionGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of laboratory groups results.
     *
     * @param {LabGroupsRequest} request - Optional request class instance for specifying the search criteria for accessing lab groups resources
     *
     * @returns {Promise<BWellQueryResult<LabGroupBundle>>} A promise resolving to an object representing a list of laboratory groups, along with potential errors.
     *
     * @example
     * ```typescript
     * const labGroups = await sdk.health.getLabGroups();
     * ```
     */
    getLabGroups(request?: LabGroupsRequest): Promise<BWellQueryResult<LabGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of care plan resources.
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     * @returns A promise resolving to an object representing the list of care plans retrieved.
     * @example
     * ```typescript
     * const carePlans = await sdk.health.getCarePlans();
     * ```
     */
    getCarePlans(request?: HealthDataRequest): Promise<BWellQueryResult<CarePlanResponse, BaseManagerError>>;
    /**
     * Retrieves a list of care plan groups resources.
     *
     * @param {CarePlanGroupsRequest} request - Optional request class instance for specifying the search criteria for retrieving care plan groups resources
     *
     * @returns {Promise<BWellQueryResult<CarePlanGroupBundle>>} A promise resolving to an object representing the list of care plan groups retrieved.
     *
     * @example
     * ```typescript
     * const carePlanGroups = await sdk.health.getCarePlanGroups();
     * ```
     */
    getCarePlanGroups(request?: CarePlanGroupsRequest): Promise<BWellQueryResult<CarePlanGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of encounter resources.
     * Gets individual encounter records for the authenticated user.
     *
     * @param {HealthDataRequest} request - An optional request class for specifying the search criteria.
     *
     * @returns {Promise<BWellQueryResult<EncounterBundle>>} A promise resolving to an object representing the list of encounters retrieved.
     *
     * @example
     * ```typescript
     * const encounters = await sdk.health.getEncounters();
     * ```
     *
     * @example
     * ```typescript
     * const encounters = await sdk.health.getEncounters(
     *   new HealthDataRequest({
     *     page: 0,
     *     pageSize: 20,
     * );
     * ```
     *
     * @example using group-code
     * ```typescript
     * const encounters = await sdk.health.getEncounters(
     *   new HealthDataRequest({
     *     page: 0,
     *     pageSize: 20,
     *     groupCode: {
     *       value: {
     *          value: group.coding.code,
     *          system: group.coding.system
     *       }
     *     }
     *   })
     * );
     * ```
     */
    getEncounters(request?: HealthDataRequest): Promise<BWellQueryResult<EncounterResponse, BaseManagerError>>;
    /**
     * Retrieves a list of encounter groups resources.
     *
     * @param {EncounterGroupsRequest} request - Optional request class instance for specifying the search criteria for retrieving encounter groups resources
     *
     * @returns {Promise<BWellQueryResult<EncounterGroupBundle>>} A promise resolving to an object representing the list of encounter groups retrieved.
     *
     * @example
     * ```typescript
     * const encounterGroups = await sdk.health.getEncounterGroups();
     * ```
     */
    getEncounterGroups(request?: EncounterGroupsRequest): Promise<BWellQueryResult<EncounterGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of immunization resources.
     * Gets individual immunization records for the authenticated user.
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<ImmunizationBundle>>} A promise resolving to an object representing the list of immunizations retrieved.
     *
     * @example
     * ```typescript
     * const immunizations = await sdk.health.getImmunizations();
     * ```
     */
    getImmunizations(request?: HealthDataRequest): Promise<BWellQueryResult<ImmunizationResponse, BaseManagerError>>;
    /**
     * Retrieves a list of immunization groups resources.
     *
     * @param {ImmunizationGroupsRequest} request - Optional request class instance for specifying the search criteria for retrieving immunization groups resources
     *
     * @returns {Promise<BWellQueryResult<ImmunizationGroupBundle>>} A promise resolving to an object representing the list of immunization groups retrieved.
     *
     * @example
     * ```typescript
     * const immunizationGroups = await sdk.health.getImmunizationGroups();
     * ```
     */
    getImmunizationGroups(request?: ImmunizationGroupsRequest): Promise<BWellQueryResult<ImmunizationGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of procedure resources.
     * Gets individual procedures for the authenticated user.
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<ProcedureBundle>>} A promise resolving to an object representing the list of procedures.
     *
     * @example
     * ```typescript
     * const procedures = await sdk.health.getProcedures();
     * ```
     */
    getProcedures(request?: HealthDataRequest): Promise<BWellQueryResult<ProcedureResponse, BaseManagerError>>;
    /**
     * Retrieves a list of procedure groups resources.
     *
     * @param {ProcedureGroupsRequest} request - Optional request class instance for specifying the search criteria for retrieving procedure groups resources.
     *
     * @returns {Promise<BWellQueryResult<ProcedureGroupBundle>>} A promise resolving to an object representing the list of procedure groups retrieved.
     *
     * @example
     * ```typescript
     * const procedureGroups = await sdk.health.getProcedureGroups();
     * ```
     */
    getProcedureGroups(request?: ProcedureGroupsRequest): Promise<BWellQueryResult<ProcedureGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of vital sign resources.
     * Gets individual vital sign records for the authenticated user.
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<VitalSignBundle>>} A promise resolving to an object representing the list of vital signs retrieved.
     *
     * @example
     * ```typescript
     * const vitalSigns = await sdk.health.getVitalSigns();
     * ```
     */
    getVitalSigns(request?: HealthDataRequest): Promise<BWellQueryResult<VitalSignResponse, BaseManagerError>>;
    /**
     * Retrieves a list of lab resources (observations with 'laboratory' category).
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<LabBundle>>} A promise resolving to an object representing the list of labs retrieved.
     *
     * @example
     * ```typescript
     * const labs = await sdk.health.getLabs();
     * ```
     */
    getLabs(request?: HealthDataRequest): Promise<BWellQueryResult<LabResponse, BaseManagerError>>;
    /**
     * Retrieves a list of vital sign groups resources.
     *
     * @param {VitalSignGroupsRequest} request - Optional request class instance for specifying the search criteria for retrieving vital sign groups resources.
     *
     * @returns {Promise<BWellQueryResult<VitalSignGroupBundle>>} A promise resolving to an object representing the list of vital sign groups retrieved.
     *
     * @example
     * ```typescript
     * const vitalSignGroups = await sdk.health.getVitalSignGroups();
     * ```
     */
    getVitalSignGroups(request?: VitalSignGroupsRequest): Promise<BWellQueryResult<VitalSignGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of device metric resources (non-lab observations).
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<DeviceMetricResponse, BaseManagerError>>} A promise resolving to an object representing the list of device metrics retrieved.
     *
     * @example
     * ```typescript
     * const deviceMetrics = await sdk.health.getDeviceMetrics();
     * ```
     */
    getDeviceMetrics(request?: HealthDataRequest): Promise<BWellQueryResult<DeviceMetricResponse, BaseManagerError>>;
    /**
     * Retrieves a list of device metric groups resources (non-lab observations).
     *
     * @param {DeviceMetricGroupsRequest} request - Optional request class instance for specifying the search criteria for retrieving device metric groups resources.
     *
     * @returns {Promise<BWellQueryResult<DeviceMetricGroupsResponse, BaseManagerError>>} A promise resolving to an object representing the list of device metric groups retrieved.
     *
     * @example
     * ```typescript
     * const deviceMetricGroups = await sdk.health.getDeviceMetricGroups();
     * ```
     */
    getDeviceMetricGroups(request?: DeviceMetricGroupsRequest): Promise<BWellQueryResult<DeviceMetricGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of medication groups resources.
     *
     * @param {MedicationGroupsRequest} request - Request class instance for specifying the search criteria for retrieving medication groups resources.
     *
     * @returns {Promise<BWellQueryResult<MedicationGroupBundle>>} A promise resolving to an object representing the list of medication groups retrieved.
     *
     * @example
     * ```typescript
     * const medications = await sdk.health.getMedicationGroups(
     *   new MedicationGroupsRequest({
     *     page: 1,
     *     pageSize: 10
     *   })
     * );
     * ```
     */
    getMedicationGroups(request: MedicationGroupsRequest): Promise<BWellQueryResult<MedicationGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of diagnostic report resources.
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<DiagnosticReportBundle>>} A promise resolving to an object representing the list of diagnostic reports retrieved.
     *
     * @example
     * ```typescript
     * const diagnosticReports = await sdk.health.getDiagnosticReports();
     * ```
     */
    getDiagnosticReports(request?: HealthDataRequest): Promise<BWellQueryResult<DiagnosticReportResponse, BaseManagerError>>;
    /**
     * Retrieves a list of diagnostic report lab groups resources.
     *
     * @param {DiagnosticReportLabGroupsRequest} request - Request class instance for specifying the search criteria for retrieving diagnostic report lab groups resources.
     *
     * @returns {Promise<BWellQueryResult<DiagnosticReportLabGroupBundle>>} A promise resolving to an object representing the list of diagnostic report lab groups retrieved.
     *
     * @example
     * ```typescript
     * const diagnosticReportLabGroups = await sdk.health.getDiagnosticReportLabGroups(
     *   new DiagnosticReportLabGroupsRequest({
     *     page: 1,
     *     pageSize: 10
     *   })
     * );
     * ```
     */
    getDiagnosticReportLabGroups(request: DiagnosticReportLabGroupsRequest): Promise<BWellQueryResult<DiagnosticReportLabGroupsResponse, BaseManagerError>>;
    /**
     * Retrieves a list of care team resources.
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<CareTeamBundle>>} A promise resolving to an object representing the list of care teams.
     *
     * @example
     * ```typescript
     * const careTeams = await sdk.health.getCareTeams();
     * ```
     */
    getCareTeams(request?: HealthDataRequest): Promise<BWellQueryResult<CareTeamResponse, BaseManagerError>>;
    /**
     * Retrieves a list of medication dispense resources.
     *
     * @param request - Optional request class instance for specifying the search criteria
     * @returns {Promise<BWellQueryResult<MedicationDispenseBundle>>} A promise resolving to an object representing the list of medication dispenses.
     *
     * @example
     * ```typescript
     * const medicationDispenses = await sdk.health.getMedicationDispenses();
     * ```
     */
    getMedicationDispenses(request?: MedicationDispenseRequest): Promise<BWellQueryResult<MedicationDispenseResponse, BaseManagerError>>;
    /**
     * Retrieves a list of medication request resources.
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<MedicationRequestBundle>>} A promise resolving to an object representing the list of medication requests retrieved.
     *
     * @example
     * ```typescript
     * const medicationRequests = await sdk.health.getMedicationRequests();
     * ```
     */
    getMedicationRequests(request?: HealthDataRequest): Promise<BWellQueryResult<MedicationRequestResponse, BaseManagerError>>;
    /**
     * Retrieves a list of medication statement resources.
     *
     * @param {HealthDataRequest} request - Optional request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<MedicationStatementBundle>>} A promise resolving to an object representing the list of medication statements retrieved.
     *
     * @example
     * ```typescript
     * const medicationStatements = await sdk.health.getMedicationStatements();
     * ```
     */
    getMedicationStatements(request?: HealthDataRequest): Promise<BWellQueryResult<MedicationStatementResponse, BaseManagerError>>;
    /**
     * Retrieves a list of medication knowledge resources.
     *
     * @param request {MedicationKnowledgeRequest} - Request class instance for specifying medication knowledge parameters.
     * @returns {Promise<BWellQueryResult<MedicationKnowledgeResourceBundle>>} A promise resolving to an object representing the list of medication knowledge.
     *
     * @example
     * ```typescript
     * const medicationKnowledge = await sdk.health.getMedicationKnowledge({
     *  medicationStatementId: '123',
     *  page: 0
     * });
     * ```
     */
    getMedicationKnowledge(request: MedicationKnowledgeRequest): Promise<BWellQueryResult<MedicationKnowledgeResponse, BaseManagerError>>;
    /**
     * Retrieves a list of lab knowledge resources.
     *
     * @param request {LabKnowledgeRequest} - Request class instance for specifying the lab id.
     * @returns {Promise<BWellQueryResult<LabKnowledgeResourceBundle>>} A promise resolving to an object representing the list of lab knowledge.
     *
     * @example
     * ```typescript
     * const labKnowledge = await sdk.health.getLabKnowledge({
     *  labId: '123',
     *  page: 0
     * });
     * ```
     */
    getLabKnowledge(request?: LabKnowledgeRequest): Promise<BWellQueryResult<LabKnowledgeResponse, BaseManagerError>>;
}
