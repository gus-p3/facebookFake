// Exportación principal de la librería

// User exports
export { FacebookUserManager } from './manager/user/FacebookUserManager';
export { TokenService } from './lib/generators/TokenService';
export { FacebookUser } from './constructor/user/FacebookUser';

// Page exports
export { PageFacebookManager } from './manager/page/PageFacebookManager';
export { PageFacebookFaker } from './constructor/page/PageFacebookFaker';

// Post exports
export { PostManager } from './manager/post/PostManager';
export { PostFaker } from './constructor/post/PostFaker';

// Comment exports
export { CommentManager } from './manager/comment/CommentManager';
export { CommentFaker } from './constructor/comment/CommentFaker';

// Reaction exports
export { ReactionManager } from './manager/reaction/ReactionManager';
export { ReactionFaker } from './constructor/reaction/ReactionFaker';

//Opinion export
export { PageRatingsManager } from './manager/opinions/PageRatingsManager';
export { PageRatingsFaker } from './constructor/opinions/OpinionPageFacebookFake';

// Exportar tipos principales
export type {
  CreateUserData as ICreateUserData
} from './models/user/types';

export type {
  FacebookPage as IFacebookPage,
  PagesResponse as IPagesResponse
} from './models/page/types';

export type {
  FacebookPost as IFacebookPost,
  CreatePostData as ICreatePostData,
  PostsResponse as IPostsResponse
} from './models/post/types';

export type {
  Comment as IComment,
  CreateCommentData as ICreateCommentData,
  CommentsResponse as ICommentsResponse
} from './models/comment/types';

export type {
  Reaction as IReaction,
  ReactionType as IReactionType,
  ReactionsResponse as IReactionsResponse
} from './models/reaction/types';

export type {
  PageRatings as IPageRatings,
  RecommendationTypes as IRecommendationTypes,
  Reviewer as IReviewer,
  RatingsResponse as IRatingsResponse
} from './models/opinions/types';

// Instancia preconfigurada para uso rápido
import { FacebookUserManager } from './manager/user/FacebookUserManager';
import { PageFacebookManager } from './manager/page/PageFacebookManager';
import { PostManager } from './manager/post/PostManager';
import { CommentManager } from './manager/comment/CommentManager';
import { ReactionManager } from './manager/reaction/ReactionManager';
import {PageRatingsManager} from './manager/opinions/PageRatingsManager';

/**
 * Clase principal que proporciona acceso a todas las funcionalidades
 */
export class FacebookFakeAPI {
  public readonly users: FacebookUserManager;
  public readonly pages: PageFacebookManager;
  public readonly posts: PostManager;
  public readonly comments: CommentManager;
  public readonly reactions: ReactionManager;
  public readonly opinions: PageRatingsManager;

  constructor() {
    this.users = new FacebookUserManager();
    this.pages = new PageFacebookManager();
    this.posts = new PostManager();
    this.comments = new CommentManager();
    this.reactions = new ReactionManager();
    this.opinions = new PageRatingsManager();
  }
}

export default FacebookFakeAPI;

