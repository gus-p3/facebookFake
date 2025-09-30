export { FacebookUserManager } from './models/user/FacebookUserManager';
export { TokenService } from './models/user/TokenService';
export { FacebookUser } from './models/user/FacebookUser';
export { PageFacebookManager } from './models/page/PageFacebookManager';
export { PageFacebookFaker } from './models/page/PageFacebookFaker';
export { PostManager } from './models/post/PostManager';
export { PostFaker } from './models/post/PostFaker';
export { CommentManager } from './models/comment/CommentManager';
export { CommentFaker } from './models/comment/CommentFaker';
export { ReactionManager } from './models/reaction/ReactionManager';
export { ReactionFaker } from './models/reaction/ReactionFaker';
export { PageRatingsManager } from './models/opinions/PageRatingsManager';
export { PageRatingsFaker } from './models/opinions/OpinionPageFacebookFake';
export type { CreateUserData as ICreateUserData } from './models/user/types';
export type { FacebookPage as IFacebookPage, PagesResponse as IPagesResponse } from './models/page/types';
export type { FacebookPost as IFacebookPost, CreatePostData as ICreatePostData, PostsResponse as IPostsResponse } from './models/post/types';
export type { Comment as IComment, CreateCommentData as ICreateCommentData, CommentsResponse as ICommentsResponse } from './models/comment/types';
export type { Reaction as IReaction, ReactionType as IReactionType, ReactionsResponse as IReactionsResponse } from './models/reaction/types';
export type { PageRatings as IPageRatings, RecommendationTypes as IRecommendationTypes, Reviewer as IReviewer, RatingsResponse as IRatingsResponse } from './models/opinions/types';
import { FacebookUserManager } from './models/user/FacebookUserManager';
import { PageFacebookManager } from './models/page/PageFacebookManager';
import { PostManager } from './models/post/PostManager';
import { CommentManager } from './models/comment/CommentManager';
import { ReactionManager } from './models/reaction/ReactionManager';
import { PageRatingsManager } from './models/opinions/PageRatingsManager';
/**
 * Clase principal que proporciona acceso a todas las funcionalidades
 */
export declare class FacebookFakeAPI {
    readonly users: FacebookUserManager;
    readonly pages: PageFacebookManager;
    readonly posts: PostManager;
    readonly comments: CommentManager;
    readonly reactions: ReactionManager;
    readonly opinions: PageRatingsManager;
    constructor();
}
export default FacebookFakeAPI;
//# sourceMappingURL=index.d.ts.map