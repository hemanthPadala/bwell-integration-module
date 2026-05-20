import { graphQLSDKFactory } from "./graphql-api/graphql-sdk/index.js";
import { GraphQLIdentityManager } from "./graphql-api/identity/index.js";
export class IdentityManagerFactory {
    createIdentityManager(config, loggerProvider) {
        const { sdk } = graphQLSDKFactory(config.graphQL.apiUrl);
        return new GraphQLIdentityManager(sdk, loggerProvider);
    }
}
