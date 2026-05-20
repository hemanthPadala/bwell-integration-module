import type { GraphQLClient } from "graphql-request";
/**
 * @private
 */
export type Language = "en" | "es";
/**
 * Language Manager for language and localization utilities.
 * Provides methods for managing language settings and internationalization.
 * @title LanguageManager
 * @excerpt Language Manager for language and localization utilities
 * @category Managers
 */
export interface LanguageManager {
    /**
     * Sets the language for API requests.
     * Updates the accept-language header for localized responses.
     * @example
     * ```typescript
     * sdk.language.setLanguage('es'); // Set to Spanish
     * ```
     */
    setLanguage(language: Language): void;
    /**
     * Retrieves the currently configured language.
     * Gets the language code from the accept-language header.
     * @example
     * ```typescript
     * const currentLanguage = sdk.language.getLanguage();
     * ```
     */
    getLanguage(): string | null;
}
/**
 * @private
 * Internal implementation of the Language Manager.
 * This class should not be used directly by consumers.
 */
export declare class BwellSdkLanguageManager implements LanguageManager {
    #private;
    constructor(graphqlClient: GraphQLClient);
    setLanguage(language: Language): void;
    getLanguage(): string | null;
}
