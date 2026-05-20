import { ValidationError } from "../../../errors/validation-error.js";
import { Consent, ConsentBundle, Person, VerificationResult } from "../../../models/user/index.js";
import type { BWellQueryResult, BWellTransactionResult } from "../../../results/index.js";
import { BaseManagerError } from "../errors.js";
import { CreateConsentRequest } from "./create-consent-request.js";
import { CreateVerificationUrlRequest } from "./create-verification-url-request.js";
import { CreateDataExportDirectDownloadUrlRequest, GetConsentsRequest } from "./index.js";
import { UpdateProfileRequest } from "./update-profile-request.js";
/**
 * User Manager for profile management, consent handling, and identity verification.
 * Provides methods for managing user data, including FHIR Consent.
 *
 * @title UserManager
 * @excerpt User Manager for profile management, consent handling, and identity verification
 * @category Managers
 */
export interface UserManager {
    /**
     * Retrieves the current user's profile information.
     * Gets demographic data for the authenticated user.
     *
     * @returns {Promise<BWellQueryResult<Person, BaseManagerError>>} - The user's profile information
     * @example
     * ```typescript
     * const profile = await sdk.user.getProfile();
     * ```
     */
    getProfile(): Promise<BWellQueryResult<Person, BaseManagerError>>;
    /**
     * Deletes the current user's account and all associated data.
     * Permanently removes the user from the system.
     *
     * @returns {Promise<BWellTransactionResult<null, BaseManagerError>>} - The result of the deletion operation
     * @example
     * ```typescript
     * await sdk.user.delete();
     * ```
     */
    delete(): Promise<BWellTransactionResult<null, BaseManagerError>>;
    /**
     * Updates the user's profile information.
     * Modifies demographic data for the authenticated user.
     *
     * @param {UpdateProfileRequest} request - Request class instance containing the profile fields to update
     * @returns {Promise<BWellTransactionResult<Person, BaseManagerError>>} - The updated user profile
     * @example
     * ```typescript
     * await sdk.user.updateProfile(
     *   new UpdateProfileRequest({
     *     firstName: 'John',
     *     lastName: 'Doe'
     *   })
     * );
     * ```
     */
    updateProfile(request: UpdateProfileRequest): Promise<BWellTransactionResult<Person, BaseManagerError>>;
    /**
     * Retrieves a list of consents for the current user, optionally filtered by category.
     *
     * @param {GetConsentsRequest} [request] - Optional request class instance to filter consents by category
     * @returns {Promise<BWellQueryResult<ConsentBundle, BaseManagerError>>} - A promise that resolves to a query result containing a bundle of consents
     * @example
     * ```typescript
     * const consents = await sdk.user.getConsents(
     *   new GetConsentsRequest({
     *     category: 'research'
     *   })
     * );
     * ```
     */
    getConsents(request?: GetConsentsRequest): Promise<BWellQueryResult<ConsentBundle, BaseManagerError>>;
    /**
     * Creates a new user consent.
     * Stores consent preferences for the authenticated user.
     *
     * @param {CreateConsentRequest} request - Request class instance containing the consent details to create
     * @returns {Promise<BWellTransactionResult<Consent, BaseManagerError | ValidationError>>} - The created consent object
     * @example
     * ```typescript
     * await sdk.user.createConsent(
     *   new CreateConsentRequest({
     *     status: 'active',
     *     provision: 'permit',
     *     category: 'research'
     *   })
     * );
     * ```
     */
    createConsent(request: CreateConsentRequest): Promise<BWellTransactionResult<Consent, BaseManagerError | ValidationError>>;
    /**
     * Creates a verification URL for identity verification.
     * Generates a URL for IAL2 verification flow.
     *
     * @param {CreateVerificationUrlRequest} request - Request class instance containing verification URL configuration including callback URL
     * @returns {Promise<BWellTransactionResult<string, BaseManagerError>>} - The generated verification URL
     * @example
     * ```typescript
     * const verificationUrl = await sdk.user.createVerificationUrl(
     *   new CreateVerificationUrlRequest({
     *     callbackUrl: 'https://myapp.com/callback'
     *   })
     * );
     * ```
     */
    createVerificationUrl(request: CreateVerificationUrlRequest): Promise<BWellTransactionResult<string, BaseManagerError>>;
    /**
     * Retrieves the user's identity verification status.
     * Gets the current state of IAL2 verification.
     *
     * @returns {Promise<BWellTransactionResult<VerificationResult, BaseManagerError>>} - The user's current verification status
     * @example
     * ```typescript
     * const status = await sdk.user.getVerificationStatus();
     * ```
     */
    getVerificationStatus(): Promise<BWellTransactionResult<VerificationResult, BaseManagerError>>;
    /**
     * Generates a URL to download exported user data.
     * Requires a data export and associated web-hook to be set up first (see [docs](https://developer.bwell.com/reference/post_users-id-data-exports)).
     * Please reach out to bwell customer support for further details.
     *
     * @param {CreateDataExportDirectDownloadUrlRequest} request - Request class instance containing export ID and password for data export access
     * @returns {Promise<BWellTransactionResult<string | null, BaseManagerError>>} - The generated download URL or null if not available
     * @example
     * ```typescript
     * const downloadUrl = await sdk.user.createDataExportDirectDownloadUrl(
     *   new CreateDataExportDirectDownloadUrlRequest({
     *     exportId: 'export123',
     *     password: 'securePassword'
     *   })
     * );
     * ```
     */
    createDataExportDirectDownloadUrl(request: CreateDataExportDirectDownloadUrlRequest): Promise<BWellTransactionResult<string | null, BaseManagerError>>;
}
