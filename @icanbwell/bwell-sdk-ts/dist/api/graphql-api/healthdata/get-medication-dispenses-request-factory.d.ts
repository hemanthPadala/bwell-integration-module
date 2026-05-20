import { GetMedicationDispensesQueryVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/request.js";
import { MedicationDispenseRequest } from "../../base/index.js";
export declare class GetMedicationDispensesRequestFactory implements RequestFactory<MedicationDispenseRequest, GetMedicationDispensesQueryVariables> {
    create(request: MedicationDispenseRequest): GetMedicationDispensesQueryVariables;
}
