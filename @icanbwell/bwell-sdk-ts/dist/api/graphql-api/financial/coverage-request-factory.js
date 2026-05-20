/**
 * Factory to create Coverage GraphQL variables from CoveragesRequest.
 */
export class CoveragesRequestFactory {
    create(request) {
        var _a, _b, _c, _d, _e;
        const input = request.data();
        return {
            page: input.page,
            pageSize: input.pageSize,
            id: (_a = input.id) !== null && _a !== void 0 ? _a : null,
            beneficiary: (_b = input.beneficiary) !== null && _b !== void 0 ? _b : null,
            lastUpdated: (_c = input.lastUpdated) !== null && _c !== void 0 ? _c : null,
            patient: (_d = input.patient) !== null && _d !== void 0 ? _d : null,
            sort: (_e = input.sort) !== null && _e !== void 0 ? _e : null,
            total: "accurate",
        };
    }
}
