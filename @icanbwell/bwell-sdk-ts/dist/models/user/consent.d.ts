import type { CodeableConcept, EntryBundle, Meta, Period, Reference } from "../common/index.js";
/**
 * A record of a healthcare consumer's choices or choices made on their behalf by a third party.
 * Captures permissions, prohibitions and obligations with respect to access to or use of a resource.
 *
 * @category Models
 * @title Consent
 * @excerpt Healthcare consumer consent permissions and obligations
 */
export type Consent = {
    /**
     * The logical id of the resource, as used in the URL for the resource.
     */
    id: string;
    /**
     * Indicates the current state of this consent.
     */
    status: string | null;
    /**
     * When this Consent was created or indexed.
     */
    dateTime: string | null;
    /**
     * Metadata about the resource.
     */
    meta: Meta | null;
    /**
     * A selector of the type of consent being presented.
     */
    scope: CodeableConcept | null;
    /**
     * A classification of the type of consents found in the statement.
     */
    category: (CodeableConcept | null)[] | null;
    /**
     * The patient/healthcare consumer to whom this consent applies.
     */
    patient: Reference | null;
    /**
     * Who is agreeing to the policy and rules.
     */
    performer: (Reference | null)[] | null;
    /**
     * The organization that manages the consent.
     */
    organization: (Reference | null)[] | null;
    /**
     * The references to the policies that are included in this consent scope.
     */
    policy: (ConsentPolicy | null)[] | null;
    /**
     * A reference to the specific base computable regulation or policy.
     */
    policyRule: CodeableConcept | null;
    /**
     * An exception to the base policy of this consent.
     */
    provision: ConsentProvision | null;
};
/**
 * The references to the policies that are included in this consent scope.
 *
 * @title ConsentPolicy
 * @excerpt Policy references included in consent scope
 */
export type ConsentPolicy = {
    /**
     * Entity or Organization having regulatory jurisdiction or accountability for enforcing policies.
     */
    authority: string | null;
    /**
     * The references to the policies that are included in this consent scope.
     */
    uri: string | null;
};
/**
 * An exception to the base policy of this consent.
 *
 * @title ConsentProvision
 * @excerpt Exception to the base consent policy
 */
export type ConsentProvision = {
    /**
     * Action to take - permit or deny.
     */
    type: string | null;
    /**
     * Timeframe for this rule.
     */
    period: Period | null;
};
/**
 * Bundle of consent search results.
 * Contains multiple consent entries from search operations.
 *
 * @category Models
 * @title ConsentBundle
 * @excerpt Bundle of consent search results
 */
export type ConsentBundle = EntryBundle<Consent>;
