/**
 * Address model representing an address expressed using postal conventions
 * (as opposed to GPS or other location definition formats).
 *
 * @category Models
 * @title Address
 * @excerpt Address model representing an address expressed using postal...
 */
export interface Address {
    /** Address use (home, work, etc.) */
    use: string | null;
    /** Address type */
    type: string | null;
    /** Full address as text */
    text: string | null;
    /**
     * This component contains the house number, apartment number, street name,
     * street direction, P.O. Box number, delivery hints, and similar address
     * information.
     */
    line: (string | null)[] | null;
    /**
     * The name of the city, town, suburb, village or other community or delivery
     * center.
     */
    city: string | null;
    /** District/county */
    district: string | null;
    /**
     * Sub-unit of a country with limited sovereignty in a federally organized
     * country. A code may be used if codes are in common use (e.g. US 2 letter state
     * codes).
     */
    state: string | null;
    /**
     * A postal code designating a region defined by the postal service.
     */
    postalCode: string | null;
    /** Country */
    country: string | null;
}
