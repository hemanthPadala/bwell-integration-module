/**
 * ContactPoint model representing details for all kinds of technology mediated
 * contact points for a person or organization, including telephone, email, etc.
 *
 * @category Models
 * @title ContactPoint
 * @excerpt ContactPoint model representing details for all kinds of...
 */
export interface ContactPoint {
    /** Unique identifier */
    id: string | null;
    /**
     * Telecommunications form for contact point - what communications system is
     * required to make use of the contact.
     * Uses the Code scalar type from the GraphQL schema.
     */
    system: string | null;
    /**
     * The actual contact point details, in a form that is meaningful to the
     * designated communication system (i.e. phone number or email address).
     */
    value: string | null;
    /**
     * Specifies a preferred order in which to use a set of contacts. ContactPoints
     * with lower rank values are more preferred than those with higher rank values. */
    rank: number | null;
    /**
     * Identifies the purpose for the contact point.
     * Uses the Code scalar type from the GraphQL schema.
     */
    use: string | null;
}
