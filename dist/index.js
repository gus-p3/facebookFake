"use strict";
// Exportación principal de la librería
Object.defineProperty(exports, "__esModule", { value: true });
exports.FacebookFakeAPI = exports.PageRatingsFaker = exports.PageRatingsManager = exports.ReactionFaker = exports.ReactionManager = exports.CommentFaker = exports.CommentManager = exports.PostFaker = exports.PostManager = exports.PageFacebookFaker = exports.PageFacebookManager = exports.FacebookUser = exports.TokenService = exports.FacebookUserManager = void 0;
// User exports
var FacebookUserManager_1 = require("./models/user/FacebookUserManager");
Object.defineProperty(exports, "FacebookUserManager", { enumerable: true, get: function () { return FacebookUserManager_1.FacebookUserManager; } });
var TokenService_1 = require("./models/user/TokenService");
Object.defineProperty(exports, "TokenService", { enumerable: true, get: function () { return TokenService_1.TokenService; } });
var FacebookUser_1 = require("./models/user/FacebookUser");
Object.defineProperty(exports, "FacebookUser", { enumerable: true, get: function () { return FacebookUser_1.FacebookUser; } });
// Page exports
var PageFacebookManager_1 = require("./models/page/PageFacebookManager");
Object.defineProperty(exports, "PageFacebookManager", { enumerable: true, get: function () { return PageFacebookManager_1.PageFacebookManager; } });
var PageFacebookFaker_1 = require("./models/page/PageFacebookFaker");
Object.defineProperty(exports, "PageFacebookFaker", { enumerable: true, get: function () { return PageFacebookFaker_1.PageFacebookFaker; } });
// Post exports
var PostManager_1 = require("./models/post/PostManager");
Object.defineProperty(exports, "PostManager", { enumerable: true, get: function () { return PostManager_1.PostManager; } });
var PostFaker_1 = require("./models/post/PostFaker");
Object.defineProperty(exports, "PostFaker", { enumerable: true, get: function () { return PostFaker_1.PostFaker; } });
// Comment exports
var CommentManager_1 = require("./models/comment/CommentManager");
Object.defineProperty(exports, "CommentManager", { enumerable: true, get: function () { return CommentManager_1.CommentManager; } });
var CommentFaker_1 = require("./models/comment/CommentFaker");
Object.defineProperty(exports, "CommentFaker", { enumerable: true, get: function () { return CommentFaker_1.CommentFaker; } });
// Reaction exports
var ReactionManager_1 = require("./models/reaction/ReactionManager");
Object.defineProperty(exports, "ReactionManager", { enumerable: true, get: function () { return ReactionManager_1.ReactionManager; } });
var ReactionFaker_1 = require("./models/reaction/ReactionFaker");
Object.defineProperty(exports, "ReactionFaker", { enumerable: true, get: function () { return ReactionFaker_1.ReactionFaker; } });
//Opinion export
var PageRatingsManager_1 = require("./models/opinions/PageRatingsManager");
Object.defineProperty(exports, "PageRatingsManager", { enumerable: true, get: function () { return PageRatingsManager_1.PageRatingsManager; } });
var OpinionPageFacebookFake_1 = require("./models/opinions/OpinionPageFacebookFake");
Object.defineProperty(exports, "PageRatingsFaker", { enumerable: true, get: function () { return OpinionPageFacebookFake_1.PageRatingsFaker; } });
// Instancia preconfigurada para uso rápido
const FacebookUserManager_2 = require("./models/user/FacebookUserManager");
const PageFacebookManager_2 = require("./models/page/PageFacebookManager");
const PostManager_2 = require("./models/post/PostManager");
const CommentManager_2 = require("./models/comment/CommentManager");
const ReactionManager_2 = require("./models/reaction/ReactionManager");
const PageRatingsManager_2 = require("./models/opinions/PageRatingsManager");
/**
 * Clase principal que proporciona acceso a todas las funcionalidades
 */
class FacebookFakeAPI {
    constructor() {
        this.users = new FacebookUserManager_2.FacebookUserManager();
        this.pages = new PageFacebookManager_2.PageFacebookManager();
        this.posts = new PostManager_2.PostManager();
        this.comments = new CommentManager_2.CommentManager();
        this.reactions = new ReactionManager_2.ReactionManager();
        this.opinions = new PageRatingsManager_2.PageRatingsManager();
    }
}
exports.FacebookFakeAPI = FacebookFakeAPI;
exports.default = FacebookFakeAPI;
//# sourceMappingURL=index.js.map