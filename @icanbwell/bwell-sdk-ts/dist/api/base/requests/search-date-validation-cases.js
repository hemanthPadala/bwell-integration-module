export const ERRORS = {
    CODING_ERROR: "Each Coding in the list must have at least one non-null and non-empty value for system or code",
    NO_VALUES: "At least one SearchDateValue must be set to instantiate a SearchDate",
    EQUALS_OTHER_VALUES: "The equals value cannot be set with any other values",
    NOT_EQUALS_OTHER_VALUES: "The notEquals value cannot be set with any other values",
    APPROXIMATELY_OTHER_VALUES: "The approximately value cannot be set with any other values",
    GREATER_THAN_BOTH_VALUES: "The greaterThan/greaterThanOrEqualTo value cannot be set with both values",
    LESS_THAN_BOTH_VALUES: "The lessThan/lessThanOrEqualTo value cannot be set with both values",
    GREATER_THAN_LESS_THAN: "The greaterThan value must be less than the lessThan value",
    GREATER_THAN_LESS_THAN_EQUAL: "The greaterThan value must be less than the lessThanOrEqualTo value",
    GREATER_EQUAL_LESS_THAN: "The greaterThanOrEqualTo value must be less than the lessThan value",
    GREATER_EQUAL_LESS_EQUAL: "The greaterThanOrEqualTo value must be less than the lessThanOrEqualTo value",
    INVALID_DATE: "The date is not valid",
};
export const dateOperatorCases = [
    ["equals"],
    ["notEquals"],
    ["greaterThan"],
    ["greaterThanOrEqualTo"],
    ["lessThan"],
    ["lessThanOrEqualTo"],
    ["approximately"],
];
export const rangeOperatorCases = [
    ["greaterThan", "lessThan"],
    ["greaterThan", "lessThanOrEqualTo"],
    ["greaterThanOrEqualTo", "lessThan"],
    ["greaterThanOrEqualTo", "lessThanOrEqualTo"],
    ["approximately", "greaterThan"],
    ["approximately", "greaterThanOrEqualTo"],
    ["approximately", "lessThan"],
    ["approximately", "lessThanOrEqualTo"],
    ["approximately", "approximately"],
];
export const mismatchedOperatorCases = [
    {
        name: "returns an error if greaterThan is used with equals",
        values: [
            { equals: new Date("2021-01-01"), greaterThan: new Date("2021-01-02") },
        ],
        expectedErrors: [ERRORS.EQUALS_OTHER_VALUES],
    },
    {
        name: "returns an error if greaterThan is used with approximately",
        values: [
            {
                approximately: new Date("2021-01-01"),
                greaterThan: new Date("2021-01-02"),
            },
        ],
        expectedErrors: [ERRORS.APPROXIMATELY_OTHER_VALUES],
    },
    {
        name: "returns an error if greaterThan is used with notEquals",
        values: [
            {
                notEquals: new Date("2021-01-01"),
                greaterThan: new Date("2021-01-02"),
            },
        ],
        expectedErrors: [ERRORS.NOT_EQUALS_OTHER_VALUES],
    },
    {
        name: "returns an error if greaterThanOrEqualTo is used with greaterThan",
        values: [
            {
                greaterThan: new Date("2021-01-01"),
                greaterThanOrEqualTo: new Date("2021-01-02"),
            },
        ],
        expectedErrors: [ERRORS.GREATER_THAN_BOTH_VALUES],
    },
    {
        name: "returns an error if lessThan is used with lessThanOrEqualTo",
        values: [
            {
                lessThan: new Date("2021-01-01"),
                lessThanOrEqualTo: new Date("2021-01-02"),
            },
        ],
        expectedErrors: [ERRORS.LESS_THAN_BOTH_VALUES],
    },
    {
        name: "returns an error if approximately is used with equals",
        values: [
            { equals: new Date("2021-01-01"), approximately: new Date("2021-01-02") },
        ],
        expectedErrors: [ERRORS.EQUALS_OTHER_VALUES],
    },
    {
        name: "returns an error if greaterThan is set with greaterThanOrEqualTo",
        values: [
            {
                greaterThan: new Date("2021-01-02"),
                greaterThanOrEqualTo: new Date("2021-01-01"),
            },
        ],
        expectedErrors: [ERRORS.GREATER_THAN_BOTH_VALUES],
    },
    {
        name: "returns an error if greaterThanOrEqualTo is lessThan",
        values: [
            {
                greaterThanOrEqualTo: new Date("2021-01-02"),
                lessThan: new Date("2021-01-01"),
            },
        ],
        expectedErrors: [ERRORS.GREATER_EQUAL_LESS_THAN],
    },
    {
        name: "returns an error if greaterThan is lessThan",
        values: [
            { greaterThan: new Date("2021-01-02"), lessThan: new Date("2021-01-01") },
        ],
        expectedErrors: [ERRORS.GREATER_THAN_LESS_THAN],
    },
    {
        name: "returns an error if greaterThan is lessThanOrEqualTo",
        values: [
            {
                greaterThan: new Date("2021-01-02"),
                lessThanOrEqualTo: new Date("2021-01-01"),
            },
        ],
        expectedErrors: [ERRORS.GREATER_THAN_LESS_THAN_EQUAL],
    },
    {
        name: "returns an error if greaterThanOrEqualTo is greater than lessThanOrEqualTo",
        values: [
            {
                greaterThanOrEqualTo: new Date("2021-01-02"),
                lessThanOrEqualTo: new Date("2021-01-01"),
            },
        ],
        expectedErrors: [ERRORS.GREATER_EQUAL_LESS_EQUAL],
    },
    {
        name: "returns no errors if all values are valid for range of greaterThan - lessThan",
        values: [
            { greaterThan: new Date("2021-01-01"), lessThan: new Date("2021-01-02") },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of greaterThanOrEqualTo - lessThanOrEqualTo",
        values: [
            {
                greaterThanOrEqualTo: new Date("2021-01-01"),
                lessThanOrEqualTo: new Date("2021-01-02"),
            },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of greaterThan - lessThanOrEqualTo",
        values: [
            {
                greaterThan: new Date("2021-01-01"),
                lessThanOrEqualTo: new Date("2021-02-01"),
            },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of greaterThanOrEqualTo - lessThan",
        values: [
            {
                greaterThanOrEqualTo: new Date("2021-01-01"),
                lessThan: new Date("2021-02-01"),
            },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of equals - approximately",
        values: [
            { equals: new Date("2021-01-01") },
            { approximately: new Date("2021-02-01") },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of notEquals - approximately",
        values: [
            { notEquals: new Date("2021-01-01") },
            { approximately: new Date("2021-02-01") },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of equals - lessThan",
        values: [
            { equals: new Date("2021-01-01") },
            { lessThan: new Date("2021-02-01") },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of notEquals - lessThanOrEqualTo",
        values: [
            { notEquals: new Date("2021-01-01") },
            { lessThanOrEqualTo: new Date("2021-02-01") },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of approximately - greaterThan",
        values: [
            { approximately: new Date("2021-01-01") },
            { greaterThan: new Date("2021-02-01") },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of approximately - greaterThanOrEqualTo",
        values: [
            { approximately: new Date("2021-01-01") },
            { greaterThanOrEqualTo: new Date("2021-02-01") },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of approximately - lessThan",
        values: [
            { approximately: new Date("2021-01-01") },
            { lessThan: new Date("2021-02-01") },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of approximately - lessThanOrEqualTo",
        values: [
            { approximately: new Date("2021-01-01") },
            { lessThanOrEqualTo: new Date("2021-02-01") },
        ],
        expectedErrors: [],
    },
    {
        name: "returns no errors if all values are valid for range of approximately - approximately",
        values: [
            { approximately: new Date("2021-01-01") },
            { approximately: new Date("2021-02-01") },
        ],
        expectedErrors: [],
    },
];
