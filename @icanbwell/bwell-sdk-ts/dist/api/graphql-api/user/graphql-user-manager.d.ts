import { ValidationError } from "../../../errors/validation-error.js";
import { LoggerProvider } from "../../../logger/index.js";
import { Consent, ConsentBundle, Person, VerificationResult } from "../../../models/user/index.js";
import { BWellQueryResult, BWellTransactionResult } from "../../../results/index.js";
import { BaseManagerError } from "../../base/errors.js";
import { CreateConsentRequest, CreateDataExportDirectDownloadUrlRequest, CreateVerificationUrlRequest, GetConsentsRequest, UpdateProfileRequest } from "../../base/user/index.js";
import type { UserManager } from "../../base/user/user-manager.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import type { GraphQLSdk } from "../graphql-sdk/index.js";
export declare class GraphQLUserManager extends GraphQLManager implements UserManager {
    #private;
    constructor(sdk: GraphQLSdk, loggerProvider?: LoggerProvider);
    getProfile(): Promise<BWellQueryResult<Person, BaseManagerError>>;
    delete(): Promise<BWellTransactionResult<null, BaseManagerError>>;
    updateProfile(request: UpdateProfileRequest): Promise<BWellTransactionResult<Person, BaseManagerError>>;
    getConsents(request?: GetConsentsRequest): Promise<BWellQueryResult<ConsentBundle, BaseManagerError | ValidationError>>;
    createConsent(request: CreateConsentRequest): Promise<BWellTransactionResult<Consent, BaseManagerError | ValidationError>>;
    createDataExportDirectDownloadUrl(request: CreateDataExportDirectDownloadUrlRequest): Promise<BWellTransactionResult<string | null, BaseManagerError>>;
    createVerificationUrl(request: CreateVerificationUrlRequest): Promise<BWellTransactionResult<string, BaseManagerError>>;
    getVerificationStatus(): Promise<BWellTransactionResult<VerificationResult, BaseManagerError>>;
}
