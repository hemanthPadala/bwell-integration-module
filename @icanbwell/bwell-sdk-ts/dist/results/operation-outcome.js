export const ISSUE_INFORMATION_SEVERITY = "INFORMATION";
export const ISSUE_WARNING_SEVERITY = "WARNING";
export const ISSUE_ERROR_SEVERITY = "ERROR";
export const ISSUE_FATAL_SEVERITY = "FATAL";
export class OperationOutcome {
    constructor(issue) {
        this.issue = issue;
    }
    message() {
        var _a, _b;
        const issuesText = [];
        for (const issue of this.issue) {
            const text = (_b = (_a = issue.details) === null || _a === void 0 ? void 0 : _a.text) === null || _b === void 0 ? void 0 : _b.trim();
            if (text === undefined || text === null || text.length === 0) {
                continue;
            }
            issuesText.push(text);
        }
        return issuesText.join(", ");
    }
    success() {
        for (const issue of this.issue) {
            const severity = issue.severity.toUpperCase();
            if (severity === ISSUE_ERROR_SEVERITY ||
                severity === ISSUE_FATAL_SEVERITY) {
                return false;
            }
        }
        return true;
    }
    static error(error) {
        return new OperationOutcome([
            {
                severity: ISSUE_ERROR_SEVERITY,
                code: "EXCEPTION",
                details: { text: error.message },
            },
        ]);
    }
    static success() {
        return new OperationOutcome([
            {
                severity: ISSUE_INFORMATION_SEVERITY,
                code: "INFORMATIONAL",
                details: {},
            },
        ]);
    }
}
