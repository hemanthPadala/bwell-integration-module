export declare const ERRORS: {
    CODING_ERROR: string;
    NO_VALUES: string;
    EQUALS_OTHER_VALUES: string;
    NOT_EQUALS_OTHER_VALUES: string;
    APPROXIMATELY_OTHER_VALUES: string;
    GREATER_THAN_BOTH_VALUES: string;
    LESS_THAN_BOTH_VALUES: string;
    GREATER_THAN_LESS_THAN: string;
    GREATER_THAN_LESS_THAN_EQUAL: string;
    GREATER_EQUAL_LESS_THAN: string;
    GREATER_EQUAL_LESS_EQUAL: string;
    INVALID_DATE: string;
};
export declare const dateOperatorCases: string[][];
export declare const rangeOperatorCases: string[][];
export declare const mismatchedOperatorCases: ({
    name: string;
    values: {
        equals: Date;
        greaterThan: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: {
        approximately: Date;
        greaterThan: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: {
        notEquals: Date;
        greaterThan: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: {
        greaterThan: Date;
        greaterThanOrEqualTo: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: {
        lessThan: Date;
        lessThanOrEqualTo: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: {
        equals: Date;
        approximately: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: {
        greaterThanOrEqualTo: Date;
        lessThan: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: {
        greaterThan: Date;
        lessThan: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: {
        greaterThan: Date;
        lessThanOrEqualTo: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: {
        greaterThanOrEqualTo: Date;
        lessThanOrEqualTo: Date;
    }[];
    expectedErrors: string[];
} | {
    name: string;
    values: ({
        equals: Date;
        approximately?: undefined;
    } | {
        approximately: Date;
        equals?: undefined;
    })[];
    expectedErrors: never[];
} | {
    name: string;
    values: ({
        notEquals: Date;
        approximately?: undefined;
    } | {
        approximately: Date;
        notEquals?: undefined;
    })[];
    expectedErrors: never[];
} | {
    name: string;
    values: ({
        equals: Date;
        lessThan?: undefined;
    } | {
        lessThan: Date;
        equals?: undefined;
    })[];
    expectedErrors: never[];
} | {
    name: string;
    values: ({
        notEquals: Date;
        lessThanOrEqualTo?: undefined;
    } | {
        lessThanOrEqualTo: Date;
        notEquals?: undefined;
    })[];
    expectedErrors: never[];
} | {
    name: string;
    values: ({
        approximately: Date;
        greaterThan?: undefined;
    } | {
        greaterThan: Date;
        approximately?: undefined;
    })[];
    expectedErrors: never[];
} | {
    name: string;
    values: ({
        approximately: Date;
        greaterThanOrEqualTo?: undefined;
    } | {
        greaterThanOrEqualTo: Date;
        approximately?: undefined;
    })[];
    expectedErrors: never[];
} | {
    name: string;
    values: ({
        approximately: Date;
        lessThan?: undefined;
    } | {
        lessThan: Date;
        approximately?: undefined;
    })[];
    expectedErrors: never[];
} | {
    name: string;
    values: ({
        approximately: Date;
        lessThanOrEqualTo?: undefined;
    } | {
        lessThanOrEqualTo: Date;
        approximately?: undefined;
    })[];
    expectedErrors: never[];
})[];
