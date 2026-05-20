import { toSortString } from "../healthdata/health-data-request-factory.js";
/**
 * Factory to create ExplanationOfBenefit GraphQL variables from ExplanationOfBenefitsRequest.
 */
export class ExplanationOfBenefitsRequestFactory {
    create(request) {
        var _a, _b, _c, _d, _e;
        const input = request.data();
        return {
            page: input.page,
            pageSize: input.pageSize,
            id: (_a = input.id) !== null && _a !== void 0 ? _a : null,
            lastUpdated: (_b = input.lastUpdated) !== null && _b !== void 0 ? _b : null,
            patient: (_c = input.patient) !== null && _c !== void 0 ? _c : null,
            sort: (_e = (_d = input.sort) === null || _d === void 0 ? void 0 : _d.map((sort) => toSortString(sort))) !== null && _e !== void 0 ? _e : null,
            total: "accurate",
        };
    }
}
