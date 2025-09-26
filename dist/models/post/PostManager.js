"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostManager = void 0;
const PostFaker_1 = require("./PostFaker");
const Ramdom_1 = require("../../lib/utils/Ramdom");
class PostManager {
    constructor() {
        this.pagePosts = new Map(); // pageId -> posts[]
    }
    /**
     * Obtener el feed de una página (simula GET /page_id/feed)
     */
    getPageFeed(pageId, limit = 10) {
        if (!this.pagePosts.has(pageId)) {
            // Crear publicaciones fake para la página si no existen
            const postCount = Ramdom_1.Random.number(3, 8);
            this.pagePosts.set(pageId, PostFaker_1.PostFaker.generateFakePosts(pageId, postCount));
        }
        const posts = this.pagePosts.get(pageId) || [];
        const sortedPosts = posts.sort((a, b) => new Date(b.created_time).getTime() - new Date(a.created_time).getTime());
        return {
            data: sortedPosts.slice(0, limit)
        };
    }
    /**
     * Crear una nueva publicación (simula POST /page_id/feed)
     */
    createPost(pageId, postData) {
        if (!this.pagePosts.has(pageId)) {
            this.pagePosts.set(pageId, []);
        }
        const newPost = {
            id: `post_${Ramdom_1.Random.uuid()}`,
            message: postData.message,
            link: postData.link,
            created_time: new Date().toISOString(),
            is_published: postData.published !== false,
            scheduled_publish_time: postData.scheduled_publish_time,
            type: postData.link ? 'link' : 'status',
            permalink_url: `https://www.facebook.com/post_${Ramdom_1.Random.uuid()}`,
            targeting: postData.targeting
        };
        this.pagePosts.get(pageId).unshift(newPost);
        return { id: newPost.id };
    }
    /**
     * Obtener una publicación específica por ID
     */
    getPostById(postId) {
        for (const posts of this.pagePosts.values()) {
            const post = posts.find(p => p.id === postId);
            if (post)
                return post;
        }
        return undefined;
    }
    /**
     * Buscar publicaciones por texto
     */
    searchPosts(pageId, query) {
        const posts = this.pagePosts.get(pageId) || [];
        const searchTerm = query.toLowerCase();
        return posts.filter(post => { var _a; return (_a = post.message) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(searchTerm); });
    }
}
exports.PostManager = PostManager;
//# sourceMappingURL=PostManager.js.map