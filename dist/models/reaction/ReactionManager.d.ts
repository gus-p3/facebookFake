import { Reaction, ReactionType, ReactionsResponse, CreateReactionData } from './types';
export declare class ReactionManager {
    private postReactions;
    /**
     * Obtener reacciones de una publicación (simula GET /post_id/reactions)
     */
    getPostReactions(postId: string): ReactionsResponse;
    /**
     * Agregar una reacción a una publicación (simula POST /post_id/reactions)
     */
    addReaction(postId: string, reactionData: CreateReactionData): {
        success: boolean;
    };
    /**
     * Remover una reacción (simula DELETE /post_id/reactions)
     */
    removeReaction(postId: string, userId: string): {
        success: boolean;
    };
    /**
     * Obtener estadísticas de reacciones
     */
    getReactionStats(postId: string): any;
    /**
     * Obtener reacciones por tipo
     */
    getReactionsByType(postId: string, type: ReactionType): Reaction[];
    private calculateSummary;
}
//# sourceMappingURL=ReactionManager.d.ts.map