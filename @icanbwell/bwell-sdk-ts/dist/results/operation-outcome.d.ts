import { OperationOutcomeIssue } from "../graphql/schema.js";
export declare const ISSUE_INFORMATION_SEVERITY = "INFORMATION";
export declare const ISSUE_WARNING_SEVERITY = "WARNING";
export declare const ISSUE_ERROR_SEVERITY = "ERROR";
export declare const ISSUE_FATAL_SEVERITY = "FATAL";
export type IssueSeverity = typeof ISSUE_INFORMATION_SEVERITY | typeof ISSUE_ERROR_SEVERITY | typeof ISSUE_WARNING_SEVERITY | typeof ISSUE_FATAL_SEVERITY;
export declare class OperationOutcome {
    readonly issue: OperationOutcomeIssue[];
    constructor(issue: OperationOutcomeIssue[]);
    message(): string;
    success(): boolean;
    static error(error: Error): OperationOutcome;
    static success(): OperationOutcome;
}
