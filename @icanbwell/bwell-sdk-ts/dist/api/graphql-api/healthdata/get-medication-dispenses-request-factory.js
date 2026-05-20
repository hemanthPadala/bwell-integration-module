import { isNotNullOrUndefined, isNotNullOrUndefinedOrEmptyString, } from "../../../utils/type-utils.js";
import { toSortString } from "./health-data-request-factory.js";
export class GetMedicationDispensesRequestFactory {
    create(request) {
        var _a, _b, _c, _d;
        const input = request.data();
        let prescription = null;
        if (isNotNullOrUndefined(input.prescription)) {
            const filtered = input.prescription.filter((p) => isNotNullOrUndefinedOrEmptyString(p));
            if (filtered.length > 0) {
                prescription = filtered.join(",");
            }
        }
        return {
            id: input.ids ? { values: input.ids } : null,
            page: input.page,
            pageSize: input.pageSize,
            prescription: prescription ? { value: prescription } : null,
            lastUpdated: (_a = input.lastUpdated) !== null && _a !== void 0 ? _a : null,
            sort: (_c = (_b = input.sort) === null || _b === void 0 ? void 0 : _b.map((sort) => toSortString(sort))) !== null && _c !== void 0 ? _c : null,
            status: (_d = input.status) !== null && _d !== void 0 ? _d : null,
            total: "accurate",
        };
    }
}
