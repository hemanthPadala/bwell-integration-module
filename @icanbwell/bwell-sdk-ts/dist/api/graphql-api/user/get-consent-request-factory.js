export class GetConsentRequestFactory {
    create(request) {
        const input = request.data();
        return {
            category: {
                value: {
                    value: input.category,
                },
            },
        };
    }
}
