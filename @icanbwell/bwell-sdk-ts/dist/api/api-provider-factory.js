import { graphQLSDKFactory } from "./graphql-api/graphql-sdk/index.js";
import { GraphQLApiProvider } from "./graphql-api/index.js";
export class ApiProviderFactory {
    createApiProvider(config, loggerProvider, tokenManager) {
        // TODO: PHR-1137 - Handle optional params better
        const { sdk, client } = graphQLSDKFactory(config.graphQL.apiUrl, tokenManager, config.bwellConfig.language);
        return new GraphQLApiProvider(sdk, loggerProvider, client);
    }
}
