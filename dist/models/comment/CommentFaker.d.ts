import { Comment } from './types';
export declare class CommentFaker {
    private static commentMessages;
    private static names;
    /**
     * Genera un comentario fake
     */
    static generateFakeComment(postId: string): Comment;
    /**
     * Genera múltiples comentarios fake
     */
    static generateFakeComments(postId: string, count: number): Comment[];
    /**
     * Simula la respuesta de /post_id/comments
     */
    static generateCommentsResponse(postId: string, count?: number): any;
    /**
     * Simula la respuesta de crear un comentario
     */
    static generateCreateCommentResponse(): any;
}
//# sourceMappingURL=CommentFaker.d.ts.map