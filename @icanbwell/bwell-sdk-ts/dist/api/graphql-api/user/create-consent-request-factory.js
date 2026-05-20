import { isNotUndefined } from "../../../utils/index.js";
const CONSENT_CATEGORY_SYSTEM = "http://www.icanbwell.com/consent-category";
export class CreateConsentRequestFactory {
    create(request) {
        const input = request.data();
        // status and provision are required
        const data = {
            status: input.status,
            provision: {
                type: input.provision,
            },
        };
        if (isNotUndefined(input.organizationId)) {
            // Create the refrence object to the organization
            data.organization = [
                {
                    type: "Organization",
                    reference: `Organization/${input.organizationId}`,
                },
            ];
        }
        if (isNotUndefined(input.category)) {
            // Create a FHIR CodeableConcept object for Category
            data.category = [
                {
                    coding: [
                        {
                            system: CONSENT_CATEGORY_SYSTEM,
                            code: input.category,
                        },
                    ],
                },
            ];
        }
        return {
            consentInput: data,
        };
    }
}
