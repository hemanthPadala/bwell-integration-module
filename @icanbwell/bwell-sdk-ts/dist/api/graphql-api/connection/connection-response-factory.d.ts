import { GetMemberConnectionsQueryResults } from "../../../graphql/operations/types.js";
import { MemberConnection } from "../../../models/index.js";
import { BWellQueryResult, BWellQueryResultFactory } from "../../../results/index.js";
export declare class GraphQLGetMemberConnectionsBWellResponseFactory implements BWellQueryResultFactory<BWellQueryResult<GetMemberConnectionsQueryResults>, BWellQueryResult<MemberConnection[]>> {
    #private;
    create(result: BWellQueryResult<GetMemberConnectionsQueryResults>): BWellQueryResult<MemberConnection[]>;
}
