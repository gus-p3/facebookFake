"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentManager = void 0;
const CommentFaker_1 = require("./CommentFaker");
const Random_1 = require("../../lib/utils/Random");
class CommentManager {
    constructor() {
        this.postComments = new Map(); // postId -> comments[]
    }
    /**
     * Obtener comentarios de una publicación (simula GET /post_id/comments)
     */
    getPostComments(postId, limit = 10) {
        if (!this.postComments.has(postId)) {
            // Crear comentarios fake para la publicación si no existen
            const commentCount = Random_1.Random.number(3, 15);
            this.postComments.set(postId, CommentFaker_1.CommentFaker.generateFakeComments(postId, commentCount));
        }
        const comments = this.postComments.get(postId) || [];
        const sortedComments = comments.sort((a, b) => new Date(b.created_time).getTime() - new Date(a.created_time).getTime());
        return {
            data: sortedComments.slice(0, limit)
        };
    }
    /**
     * Crear un nuevo comentario (simula POST /post_id/comments)
     */
    createComment(postId, commentData) {
        if (!this.postComments.has(postId)) {
            this.postComments.set(postId, []);
        }
        const newComment = {
            id: `comment_${Random_1.Random.uuid()}`,
            message: commentData.message,
            created_time: new Date().toISOString(),
            from: {
                id: `user_${Random_1.Random.uuid()}`,
                name: 'Usuario Actual'
            },
            like_count: 0
        };
        this.postComments.get(postId).unshift(newComment);
        return { id: newComment.id };
    }
    /**
     * Obtener un comentario específico por ID
     */
    getCommentById(commentId) {
        for (const comments of this.postComments.values()) {
            const comment = comments.find(c => c.id === commentId);
            if (comment)
                return comment;
        }
        return undefined;
    }
    /**
     * Obtener estadísticas de comentarios
     */
    getCommentStats(postId) {
        const comments = this.postComments.get(postId) || [];
        return { total: comments.length };
    }
}
exports.CommentManager = CommentManager;
//# sourceMappingURL=CommentManager.js.map