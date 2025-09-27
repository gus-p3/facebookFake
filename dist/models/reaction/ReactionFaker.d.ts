import { Reaction } from './types';
export declare class ReactionFaker {
    private static reactionTypes;
    private static names;
    /**
     * Genera una reacción fake
     */
    static generateFakeReaction(postId: string): Reaction;
    /**
     * Genera múltiples reacciones fake con distribución realista
     */
    static generateFakeReactions(postId: string, count: number): Reaction[];
    /**
     * Simula la respuesta de /post_id/reactions
     */
    static generateReactionsResponse(postId: string, count?: number): any;
    private static calculateSummary;
}
//# sourceMappingURL=ReactionFaker.d.ts.map