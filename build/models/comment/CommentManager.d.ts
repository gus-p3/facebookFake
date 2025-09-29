import { Comment, CreateCommentData, CommentsResponse } from './types';
export declare class CommentManager {
    private postComments;
    /**
     * Obtener comentarios de una publicación (simula GET /post_id/comments)
     */
    getPostComments(postId: string, limit?: number): CommentsResponse;
    /**
     * Crear un nuevo comentario (simula POST /post_id/comments)
     */
    createComment(postId: string, commentData: CreateCommentData): {
        id: string;
    };
    /**
     * Obtener un comentario específico por ID
     */
    getCommentById(commentId: string): Comment | undefined;
    /**
     * Obtener estadísticas de comentarios
     */
    getCommentStats(postId: string): {
        total: number;
    };
}
//# sourceMappingURL=CommentManager.d.ts.map