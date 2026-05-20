/**
 * A utility method for determining if a string is blank.
 * @param str The string to examine.
 * @returns true if the string is blank (i.e. "" or "  ").
 */
export function isBlank(str) {
    return str.trim() === "";
}
