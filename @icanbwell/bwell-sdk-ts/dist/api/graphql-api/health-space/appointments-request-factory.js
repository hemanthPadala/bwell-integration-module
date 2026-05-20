/**
 * A factory class for creating `AppointmentsQueryVariables` objects from `AppointmentsRequest` objects.
 * Implements the `RequestFactory` interface.
 *
 * @implements RequestFactory<AppointmentsRequest, AppointmentsQueryVariables>
 */
export class AppointmentsRequestFactory {
    create(request) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        const input = request.data();
        return {
            source: (_a = input._source) !== null && _a !== void 0 ? _a : null,
            id: (_b = input._id) !== null && _b !== void 0 ? _b : null,
            count: (_c = input._count) !== null && _c !== void 0 ? _c : 25,
            getPagesOffset: (_d = input._getpagesoffset) !== null && _d !== void 0 ? _d : 0,
            date: (_e = input.date) !== null && _e !== void 0 ? _e : null,
            sort: (_f = input._sort) !== null && _f !== void 0 ? _f : null,
            supportingInformation: (_g = input.supporting_info) !== null && _g !== void 0 ? _g : null,
            status: (_h = input.status) !== null && _h !== void 0 ? _h : null,
        };
    }
}
