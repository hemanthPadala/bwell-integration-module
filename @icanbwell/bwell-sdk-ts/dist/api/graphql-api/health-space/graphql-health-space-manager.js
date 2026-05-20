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
var _GraphQLHealthSpaceManager_logger, _GraphQLHealthSpaceManager_sdk, _GraphQLHealthSpaceManager_appointments, _GraphQLHealthSpaceManager_cancelAppointment;
import { ConsoleLoggerProvider, } from "../../../logger/index.js";
import { BWellQueryResult, BWellTransactionResult, } from "../../../results/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import { AppointmentsRequestFactory } from "./appointments-request-factory.js";
import { CancelAppointmentRequestFactory } from "./cancel-appointment-request-factory.js";
export class GraphQLHealthSpaceManager extends GraphQLManager {
    constructor(sdk, loggerProvider = new ConsoleLoggerProvider()) {
        super();
        _GraphQLHealthSpaceManager_logger.set(this, void 0);
        _GraphQLHealthSpaceManager_sdk.set(this, void 0);
        _GraphQLHealthSpaceManager_appointments.set(this, new AppointmentsRequestFactory());
        _GraphQLHealthSpaceManager_cancelAppointment.set(this, new CancelAppointmentRequestFactory());
        __classPrivateFieldSet(this, _GraphQLHealthSpaceManager_sdk, sdk, "f");
        __classPrivateFieldSet(this, _GraphQLHealthSpaceManager_logger, loggerProvider.getLogger("GraphQLHealthSpaceManager"), "f");
    }
    getAppointments(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").verbose("calling appointments query...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthSpaceManager_sdk, "f").appointments(__classPrivateFieldGet(this, _GraphQLHealthSpaceManager_appointments, "f").create(request)));
            __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").verbose("appointments query complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").error("appointments query error", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").info("successfully called appointments query");
            }
            return new BWellQueryResult((_a = result.data) === null || _a === void 0 ? void 0 : _a.appointments, result.error);
        });
    }
    /**
     * Cancels an appointment by validating the request and calling the GraphQL mutation.
     *
     * @param request - The CancelAppointmentRequest containing appointment id and optional cancelation reason.
     * @returns A BWellTransactionResult containing the cancelled appointment data or an error.
     *
     * The method performs the following steps:
     * 1. Validates the request. If validation fails, returns a failure result with validation errors.
     * 2. Calls the cancel appointment mutation using the GraphQL SDK.
     * 3. Handles the transaction result:
     *    - If the mutation fails, logs the error and returns a failure result.
     *    - If successful, returns a success result with the updated appointment data.
     */
    cancelAppointment(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").verbose("calling cancel appointment mutation...");
            const result = yield this.handleTransaction(__classPrivateFieldGet(this, _GraphQLHealthSpaceManager_sdk, "f").cancelAppointment(__classPrivateFieldGet(this, _GraphQLHealthSpaceManager_cancelAppointment, "f").create(request)));
            __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").verbose("cancel appointment mutation complete");
            if (result.failure()) {
                __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").error("cancel appointment mutation error", result);
                return result.intoFailure();
            }
            __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").info("successfully called cancel appointment mutation");
            return BWellTransactionResult.success(result.data()
                .updateAppointment);
        });
    }
    getCancellationReasons(request) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const validationResult = this.validateRequest(request);
            if (validationResult.failure()) {
                return validationResult.toQueryResult();
            }
            __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").verbose("calling cancelationReasons query...");
            const result = yield this.handleQuery(__classPrivateFieldGet(this, _GraphQLHealthSpaceManager_sdk, "f").cancellationReasons(request.data()));
            __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").verbose("cancellationReasons query complete");
            if (result.hasError()) {
                __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").error("cancellationReasons query error", result.error);
            }
            else {
                __classPrivateFieldGet(this, _GraphQLHealthSpaceManager_logger, "f").info("successfully called cancellationReasons query");
            }
            return new BWellQueryResult((_a = result.data) === null || _a === void 0 ? void 0 : _a.cancelationReasons, result.error);
        });
    }
}
_GraphQLHealthSpaceManager_logger = new WeakMap(), _GraphQLHealthSpaceManager_sdk = new WeakMap(), _GraphQLHealthSpaceManager_appointments = new WeakMap(), _GraphQLHealthSpaceManager_cancelAppointment = new WeakMap();
