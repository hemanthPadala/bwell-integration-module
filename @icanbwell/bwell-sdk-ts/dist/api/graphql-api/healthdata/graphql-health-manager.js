var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _GraphQLHealthManager_instances, _GraphQLHealthManager_sdk, _GraphQLHealthManager_logger, _GraphQLHealthManager_healthDataRequestFactory, _GraphQLHealthManager_healthDataResponseFactory, _GraphQLHealthManager_getEncountersRequestFactory, _GraphQLHealthManager_getMedicationDispenseRequestFactory, _GraphQLHealthManager_buildDeviceMetricGroups, _GraphQLHealthManager_isDeviceMetric, _GraphQLHealthManager_mapObservationToDeviceMetricGroup;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { PagedRequest } from "../../../requests/index.js";
import { BWellQueryResult } from "../../../results/index.js";
import { isNotNullOrUndefined, isNullOrUndefined, } from "../../../utils/type-utils.js";
import * as health from "../../base/health-data/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import { GetEncountersRequestFactory } from "./get-encounters-request-factory.js";
import { GetMedicationDispensesRequestFactory } from "./get-medication-dispenses-request-factory.js";
import { HealthDataRequestFactory, } from "./health-data-request-factory.js";
import { GraphQLHealthDataResponseFactory } from "./health-data-response-factory.js";
const DEFAULT_HEALTH_DATA_REQUEST = new health.HealthDataRequest({ page: 0 });
const DEFAULT_GROUP_REQUEST = new PagedRequest({ page: 0 });
const DEFAULT_MEDICATION_DISPENSE_REQUEST = new health.MedicationDispenseRequest({ page: 0 });
/**
 * Categories for device metrics observations
 * Includes: vital-signs, sleep, body-composition, activity, nutrition, glucose, spirometry, coagulation
 */
const DEVICE_METRIC_CATEGORIES = new Set([
    "vital-signs",
    "sleep",
    "body-composition",
    "activity",
    "nutrition",
    "glucose",
    "spirometry",
    "coagulation",
]);
export class GraphQLHealthManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider()) {
        super();
        _GraphQLHealthManager_instances.add(this);
        _GraphQLHealthManager_sdk.set(this, void 0);
        _GraphQLHealthManager_logger.set(this, void 0);
        _GraphQLHealthManager_healthDataRequestFactory.set(this, new HealthDataRequestFactory());
        _GraphQLHealthManager_healthDataResponseFactory.set(this, new GraphQLHealthDataResponseFactory());
        _GraphQLHealthManager_getEncountersRequestFactory.set(this, new GetEncountersRequestFactory());
        _GraphQLHealthManager_getMedicationDispenseRequestFactory.set(this, new GetMedicationDispensesRequestFactory());
        __classPrivateFieldSet(this, _GraphQLHealthManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLHealthManager_logger, loggerProvider.getLogger("GraphQLHealthManager"), "f");
    }
    getHealthSummary() {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getHealthSummary...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").GetHealthSummary());
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getHealthSummary complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getHealthSummary failed", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").info("successfully called getHealthSummary");
            }
            return new BWellQueryResult((_a = result.data) === null || _a === void 0 ? void 0 : _a.getHealthSummary, result.error);
        });
    }
    getAllergyIntolerances() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getAllergyIntolerances...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getAllergyIntolerances(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getAllergyIntolerances complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getAllergyIntolerances error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.allergyIntolerances)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .allergyIntolerances;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getConditions() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getConditions...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getConditions(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getConditions complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getConditions error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.conditions)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .conditions;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getAllergyIntoleranceGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getAllergyIntoleranceGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getAllergyIntoleranceGroups({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getAllergyIntoleranceGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getAllergyIntoleranceGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getAllergyIntoleranceGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getAllergyIntoleranceGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getConditionGroups(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getConditionGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getConditionGroups({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getConditionGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getConditionGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getConditionGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getConditionGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getLabGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getLabGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getLabGroups({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getLabGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getLabGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getLabGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getLabGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getCarePlans() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getCarePlans ...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getCarePlans(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getCarePlans complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getCarePlans error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.carePlans)) {
                return new BWellQueryResult(undefined, result.error);
            }
            // Compile time check verifies CarePlanBundle is a superset of the
            // generated GraphQL response type.
            const bundle = result.data
                .carePlans;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getCarePlanGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getCarePlanGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getCarePlanGroups({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getCarePlanGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getCarePlanGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getCarePlanGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getCarePlanGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getEncounters() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_getEncountersRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getEncounters...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getEncounters(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getEncounters complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getEncounters error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.encounters)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .encounters;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getEncounterGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getEncounterGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getEncountersGroup({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getEncounterGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getEncounterGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getEncounterGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getEncounterGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getImmunizations() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getImmunizations...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getImmunizations(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getImmunizations complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getImmunizations errors", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.immunizations)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .immunizations;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getImmunizationGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getImmunizationGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getImmunizationGroups({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getImmunizationGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getImmunizationGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getImmunizationGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getImmunizationGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getProcedures() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getProcedures...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getProcedures(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getProcedures complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getProcedures error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.procedures)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .procedures;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getProcedureGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getProcedureGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getProcedureGroups({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getProcedureGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getProcedureGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getProcedureGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getProcedureGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getVitalSigns() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            const gqlRequestWithCategory = Object.assign(Object.assign({}, gqlRequest), { category: { value: { code: "vital-signs" } } });
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getVitalSigns...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getObservations(gqlRequestWithCategory));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getVitalSigns complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getVitalSigns error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.observations)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .observations;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getLabs() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getLabs...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getLabs(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getLabs complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getLabs error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.observations)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .observations;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getVitalSignGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getVitalSignGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getVitalSignGroups({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getVitalSignGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getVitalSignGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getVitalSignGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getVitalSignGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getDeviceMetrics() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            const gqlRequestWithCategory = Object.assign(Object.assign({}, gqlRequest), { category: {
                    value: {
                        code: "vital-signs,sleep,body-composition,activity,nutrition,glucose,spirometry,coagulation",
                    },
                } });
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getDeviceMetrics...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getObservations(gqlRequestWithCategory));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getDeviceMetrics complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getDeviceMetrics error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.observations)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .observations;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getDeviceMetricGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const metricsRequest = new health.HealthDataRequest(request.data());
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(metricsRequest);
            const gqlRequestWithCategory = Object.assign(Object.assign({}, gqlRequest), { category: {
                    value: {
                        code: "vital-signs,sleep,body-composition,activity,nutrition,glucose,spirometry,coagulation",
                    },
                } });
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getDeviceMetricGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getObservations(gqlRequestWithCategory));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getDeviceMetricGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getDeviceMetricGroups errors", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.observations)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .observations;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_instances, "m", _GraphQLHealthManager_buildDeviceMetricGroups).call(this, bundle, metricsRequest), result.error);
        });
    }
    getMedicationGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getMedicationGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getMedicationGroups({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getMedicationGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getMedicationGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getMedicationGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getMedicationGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getDiagnosticReportLabGroups() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_GROUP_REQUEST) {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getDiagnosticReportLabGroups...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getDiagnosticReportLabGroups({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getDiagnosticReportLabGroups complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getDiagnosticReportLabGroups errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getDiagnosticReportLabGroups)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getDiagnosticReportLabGroups;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getCareTeams() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getCareTeams ...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getCareTeams(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getCareTeams complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getCareTeams error", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.careTeams)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data.careTeams;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getMedicationDispenses() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_MEDICATION_DISPENSE_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_getMedicationDispenseRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getMedicationDispenses...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getMedicationDispenses(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getMedicationDispenses complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getMedicationDispenses errors", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.medicationDispenses)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .medicationDispenses;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getMedicationRequests() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getMedicationRequests...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getMedicationRequest(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getMedicationRequests complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getMedicationRequests errors", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.medicationRequests)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .medicationRequests;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getMedicationStatements() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getMedicationStatements...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getMedicationStatements(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getMedicationStatements complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getMedicationStatements errors", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.medicationStatements)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .medicationStatements;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getDiagnosticReports() {
        return __awaiter(this, arguments, void 0, function* (request = DEFAULT_HEALTH_DATA_REQUEST) {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            const gqlRequest = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataRequestFactory, "f").create(request);
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getDiagnosticReports...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getDiagnosticReports(gqlRequest));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getDiagnosticReports complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getDiagnosticReports errors", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.diagnosticReports)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .diagnosticReports;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request), result.error);
        });
    }
    getMedicationKnowledge(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getMedicationKnowledge...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getMedicationKnowledge({
                request: request.data(),
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getMedicationKnowledge complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getMedicationKnowledge errors", result.error);
            }
            if (isNullOrUndefined((_a = result === null || result === void 0 ? void 0 : result.data) === null || _a === void 0 ? void 0 : _a.getMedicationKnowledge)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getMedicationKnowledge;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
    getLabKnowledge(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("calling getLabKnowledge...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthManager_sdk, "f").getLabKnowledge({
                request: (_a = request === null || request === void 0 ? void 0 : request.data()) !== null && _a !== void 0 ? _a : null,
            }));
            __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").verbose("getLabKnowledge complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthManager_logger, "f").error("getLabKnowledge errors", result.error);
            }
            if (isNullOrUndefined((_b = result === null || result === void 0 ? void 0 : result.data) === null || _b === void 0 ? void 0 : _b.getLabKnowledge)) {
                return new BWellQueryResult(undefined, result.error);
            }
            const bundle = result.data
                .getLabKnowledge;
            return new BWellQueryResult(__classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformGroupQueryResult(bundle), result.error);
        });
    }
}
_GraphQLHealthManager_sdk = new WeakMap(), _GraphQLHealthManager_logger = new WeakMap(), _GraphQLHealthManager_healthDataRequestFactory = new WeakMap(), _GraphQLHealthManager_healthDataResponseFactory = new WeakMap(), _GraphQLHealthManager_getEncountersRequestFactory = new WeakMap(), _GraphQLHealthManager_getMedicationDispenseRequestFactory = new WeakMap(), _GraphQLHealthManager_instances = new WeakSet(), _GraphQLHealthManager_buildDeviceMetricGroups = function _GraphQLHealthManager_buildDeviceMetricGroups(bundle, request) {
    var _a;
    const pagingInfo = __classPrivateFieldGet(this, _GraphQLHealthManager_healthDataResponseFactory, "f").transformHealthDataResult(bundle, request).pagingInfo;
    const resources = ((_a = bundle.entry) !== null && _a !== void 0 ? _a : [])
        .map((entry) => entry === null || entry === void 0 ? void 0 : entry.resource)
        .filter(isNotNullOrUndefined)
        .filter((observation) => __classPrivateFieldGet(this, _GraphQLHealthManager_instances, "m", _GraphQLHealthManager_isDeviceMetric).call(this, observation))
        .map((observation) => __classPrivateFieldGet(this, _GraphQLHealthManager_instances, "m", _GraphQLHealthManager_mapObservationToDeviceMetricGroup).call(this, observation));
    return { resources, pagingInfo };
}, _GraphQLHealthManager_isDeviceMetric = function _GraphQLHealthManager_isDeviceMetric(observation) {
    var _a;
    // Check if observation has at least one category in the supported device metrics set
    const categories = ((_a = observation.category) !== null && _a !== void 0 ? _a : [])
        .filter(isNotNullOrUndefined)
        .map((cat) => {
        var _a, _b;
        return (_b = (_a = cat === null || cat === void 0 ? void 0 : cat.coding) === null || _a === void 0 ? void 0 : _a.find((c) => isNotNullOrUndefined(c))) === null || _b === void 0 ? void 0 : _b.code;
    })
        .filter(isNotNullOrUndefined);
    return categories.some((categoryCode) => DEVICE_METRIC_CATEGORIES.has(categoryCode));
}, _GraphQLHealthManager_mapObservationToDeviceMetricGroup = function _GraphQLHealthManager_mapObservationToDeviceMetricGroup(observation) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
    const code = observation.code;
    const coding = (_b = (_a = code === null || code === void 0 ? void 0 : code.coding) === null || _a === void 0 ? void 0 : _a.find(isNotNullOrUndefined)) !== null && _b !== void 0 ? _b : {
        id: null,
        system: null,
        display: null,
        code: null,
    };
    const category = ((_c = observation.category) !== null && _c !== void 0 ? _c : []).filter(isNotNullOrUndefined);
    const interpretation = ((_d = observation.interpretation) !== null && _d !== void 0 ? _d : []).filter(isNotNullOrUndefined);
    const referenceRange = ((_e = observation.referenceRange) !== null && _e !== void 0 ? _e : []).filter(isNotNullOrUndefined);
    const component = ((_f = observation.component) !== null && _f !== void 0 ? _f : []).filter(isNotNullOrUndefined);
    const source = ((_g = observation.performer) !== null && _g !== void 0 ? _g : [])
        .map((performer) => performer === null || performer === void 0 ? void 0 : performer.reference)
        .filter(isNotNullOrUndefined);
    const sourceDisplay = ((_h = observation.performer) !== null && _h !== void 0 ? _h : [])
        .map((performer) => performer === null || performer === void 0 ? void 0 : performer.display)
        .filter(isNotNullOrUndefined);
    const references = ((_j = observation.hasMember) !== null && _j !== void 0 ? _j : [])
        .map((member) => member === null || member === void 0 ? void 0 : member.reference)
        .filter(isNotNullOrUndefined);
    return {
        id: observation.id,
        name: (_l = (_k = code === null || code === void 0 ? void 0 : code.text) !== null && _k !== void 0 ? _k : coding.display) !== null && _l !== void 0 ? _l : "",
        source,
        sourceDisplay,
        effectiveDateTime: (_p = (_m = observation.effectiveDateTime) !== null && _m !== void 0 ? _m : (_o = observation.effectivePeriod) === null || _o === void 0 ? void 0 : _o.start) !== null && _p !== void 0 ? _p : "",
        references,
        category,
        coding,
        interpretation,
        value: {
            id: null,
            url: null,
            valueBoolean: observation.valueBoolean,
            valueInteger: observation.valueInteger,
            valueString: observation.valueString,
            valueDateTime: observation.valueDateTime,
            valueCode: null,
            valueUri: null,
            valueExpression: null,
            valueCodeableConcept: observation.valueCodeableConcept,
            valueReference: null,
            valueQuantity: observation.valueQuantity,
            valueRatio: observation.valueRatio,
            valueRange: observation.valueRange,
            valuePeriod: observation.valuePeriod,
            valueTime: observation.valueTime,
        },
        referenceRange,
        component,
    };
};
