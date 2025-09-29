"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReactionFaker = void 0;
const Random_1 = require("../../lib/utils/Random");
class ReactionFaker {
    /**
     * Genera una reacción fake
     */
    static generateFakeReaction(postId) {
        return {
            id: `reaction_${Random_1.Random.uuid()}`,
            type: Random_1.Random.arrayElement(this.reactionTypes),
            created_time: Random_1.Random.date(new Date(2024, 0, 1), new Date()).toISOString(),
            from: {
                id: `user_${Random_1.Random.uuid()}`,
                name: Random_1.Random.arrayElement(this.names)
            }
        };
    }
    /**
     * Genera múltiples reacciones fake con distribución realista
     */
    static generateFakeReactions(postId, count) {
        const reactions = [];
        // Distribución realista: más LIKEs, menos reacciones negativas
        for (let i = 0; i < count; i++) {
            let type;
            const random = Math.random();
            if (random < 0.6)
                type = 'LIKE'; // 60% likes
            else if (random < 0.75)
                type = 'LOVE'; // 15% love
            else if (random < 0.85)
                type = 'HAHA'; // 10% haha
            else if (random < 0.90)
                type = 'WOW'; // 5% wow
            else if (random < 0.94)
                type = 'CARE'; // 4% care
            else if (random < 0.97)
                type = 'SAD'; // 3% sad
            else
                type = 'ANGRY'; // 3% angry
            reactions.push({
                id: `reaction_${Random_1.Random.uuid()}`,
                type,
                created_time: Random_1.Random.date(new Date(2024, 0, 1), new Date()).toISOString(),
                from: {
                    id: `user_${Random_1.Random.uuid()}`,
                    name: Random_1.Random.arrayElement(this.names)
                }
            });
        }
        return reactions;
    }
    /**
     * Simula la respuesta de /post_id/reactions
     */
    static generateReactionsResponse(postId, count = 10) {
        const reactions = this.generateFakeReactions(postId, count);
        const summary = this.calculateSummary(reactions);
        return {
            data: reactions,
            summary
        };
    }
    static calculateSummary(reactions) {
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
exports.ReactionFaker = ReactionFaker;
ReactionFaker.reactionTypes = ['LIKE', 'LOVE', 'WOW', 'HAHA', 'SAD', 'ANGRY', 'CARE'];
ReactionFaker.names = ['Carlos', 'Ana', 'Luis', 'Marta', 'Diego', 'Sofía', 'Miguel', 'Elena', 'Javier', 'Laura'];
//# sourceMappingURL=ReactionFaker.js.map