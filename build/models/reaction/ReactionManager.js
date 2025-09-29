"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReactionManager = void 0;
const ReactionFaker_1 = require("./ReactionFaker");
const Random_1 = require("../../lib/utils/Random");
class ReactionManager {
    constructor() {
        this.postReactions = new Map(); // postId -> reactions[]
    }
    /**
     * Obtener reacciones de una publicación (simula GET /post_id/reactions)
     */
    getPostReactions(postId) {
        if (!this.postReactions.has(postId)) {
            // Crear reacciones fake para la publicación si no existen
            const reactionCount = Random_1.Random.number(5, 50);
            this.postReactions.set(postId, ReactionFaker_1.ReactionFaker.generateFakeReactions(postId, reactionCount));
        }
        const reactions = this.postReactions.get(postId) || [];
        const summary = this.calculateSummary(reactions);
        return {
            data: reactions,
            summary
        };
    }
    /**
     * Agregar una reacción a una publicación (simula POST /post_id/reactions)
     */
    addReaction(postId, reactionData) {
        if (!this.postReactions.has(postId)) {
            this.postReactions.set(postId, []);
        }
        const newReaction = {
            id: `reaction_${Random_1.Random.uuid()}`,
            type: reactionData.type,
            created_time: new Date().toISOString(),
            from: {
                id: `current_user_${Random_1.Random.uuid()}`,
                name: 'Usuario Actual'
            }
        };
        this.postReactions.get(postId).push(newReaction);
        return { success: true };
    }
    /**
     * Remover una reacción (simula DELETE /post_id/reactions)
     */
    removeReaction(postId, userId) {
        const reactions = this.postReactions.get(postId);
        if (!reactions)
            return { success: false };
        const initialLength = reactions.length;
        this.postReactions.set(postId, reactions.filter(reaction => !reaction.from.id.includes(userId)));
        return { success: reactions.length < initialLength };
    }
    /**
     * Obtener estadísticas de reacciones
     */
    getReactionStats(postId) {
        const reactions = this.postReactions.get(postId) || [];
        return this.calculateSummary(reactions);
    }
    /**
     * Obtener reacciones por tipo
     */
    getReactionsByType(postId, type) {
        const reactions = this.postReactions.get(postId) || [];
        return reactions.filter(reaction => reaction.type === type);
    }
    calculateSummary(reactions) {
        const summary = {
            total_count: reactions.length,
            like_count: 0,
            love_count: 0,
            wow_count: 0,
            haha_count: 0,
            sad_count: 0,
            angry_count: 0,
            care_count: 0
        };
        reactions.forEach(reaction => {
            switch (reaction.type) {
                case 'LIKE':
                    summary.like_count++;
                    break;
                case 'LOVE':
                    summary.love_count++;
                    break;
                case 'WOW':
                    summary.wow_count++;
                    break;
                case 'HAHA':
                    summary.haha_count++;
                    break;
                case 'SAD':
                    summary.sad_count++;
                    break;
                case 'ANGRY':
                    summary.angry_count++;
                    break;
                case 'CARE':
                    summary.care_count++;
                    break;
            }
        });
        return summary;
    }
}
exports.ReactionManager = ReactionManager;
//# sourceMappingURL=ReactionManager.js.map