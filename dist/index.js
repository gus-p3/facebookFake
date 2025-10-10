"use strict";
// // Exportación principal de la librería
Object.defineProperty(exports, "__esModule", { value: true });
// // User exports
// export { FacebookUserManager } from './models/user/FacebookUserManager';
// export { TokenService } from './models/user/TokenService';
// export { FacebookUser } from './models/user/FacebookUser';
// // Page exports
// export { PageFacebookManager } from './models/page/PageFacebookManager';
// export { PageFacebookFaker } from './models/page/PageFacebookFaker';
// // Post exports
// export { PostManager } from './models/post/PostManager';
// export { PostFaker } from './models/post/PostFaker';
// // Comment exports
// export { CommentManager } from './models/comment/CommentManager';
// export { CommentFaker } from './models/comment/CommentFaker';
// // Reaction exports
// export { ReactionManager } from './models/reaction/ReactionManager';
// export { ReactionFaker } from './models/reaction/ReactionFaker';
// //Opinion export
// export { PageRatingsManager } from './models/opinions/PageRatingsManager';
// export { PageRatingsFaker } from './models/opinions/OpinionPageFacebookFake';
// // Exportar tipos principales
// export type {
//   CreateUserData as ICreateUserData
// } from './models/user/types';
// export type {
//   FacebookPage as IFacebookPage,
//   PagesResponse as IPagesResponse
// } from './models/page/types';
// export type {
//   FacebookPost as IFacebookPost,
//   CreatePostData as ICreatePostData,
//   PostsResponse as IPostsResponse
// } from './models/post/types';
// export type {
//   Comment as IComment,
//   CreateCommentData as ICreateCommentData,
//   CommentsResponse as ICommentsResponse
// } from './models/comment/types';
// export type {
//   Reaction as IReaction,
//   ReactionType as IReactionType,
//   ReactionsResponse as IReactionsResponse
// } from './models/reaction/types';
// export type {
//   PageRatings as IPageRatings,
//   RecommendationTypes as IRecommendationTypes,
//   Reviewer as IReviewer,
//   RatingsResponse as IRatingsResponse
// } from './models/opinions/types';
// // Instancia preconfigurada para uso rápido
// import { FacebookUserManager } from './models/user/FacebookUserManager';
// import { PageFacebookManager } from './models/page/PageFacebookManager';
// import { PostManager } from './models/post/PostManager';
// import { CommentManager } from './models/comment/CommentManager';
// import { ReactionManager } from './models/reaction/ReactionManager';
// import {PageRatingsManager} from './models/opinions/PageRatingsManager';
// /**
//  * Clase principal que proporciona acceso a todas las funcionalidades
//  */
// export class FacebookFakeAPI {
//   public readonly users: FacebookUserManager;
//   public readonly pages: PageFacebookManager;
//   public readonly posts: PostManager;
//   public readonly comments: CommentManager;
//   public readonly reactions: ReactionManager;
//   public readonly opinions: PageRatingsManager;
//   constructor() {
//     this.users = new FacebookUserManager();
//     this.pages = new PageFacebookManager();
//     this.posts = new PostManager();
//     this.comments = new CommentManager();
//     this.reactions = new ReactionManager();
//     this.opinions = new PageRatingsManager();
//   }
// }
// export default FacebookFakeAPI;
const PageFacebookManager_1 = require("./models/page/PageFacebookManager");
const FacebookUserManager_1 = require("./models/user/FacebookUserManager");
function main() {
    console.log('🌟 INICIANDO PRUEBAS DE PÁGINAS DE FACEBOOK\n');
    const userManager = new FacebookUserManager_1.FacebookUserManager();
    const pageManager = new PageFacebookManager_1.PageFacebookManager();
    const paginaEncontrada = pageManager.getPageById("hola", "hola");
    console.log(paginaEncontrada);
}
// Ejecutar la demostración
main();
//# sourceMappingURL=index.js.map