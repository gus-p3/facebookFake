import { Reaction, ReactionType, ReactionsResponse, CreateReactionData } from './../../models/reaction/types';
import { ReactionFaker } from './../../constructor/reaction/ReactionFaker';
import { Random } from '../../lib/utils/Random';

export class ReactionManager {
  private postReactions: Map<string, Reaction[]> = new Map(); // postId -> reactions[]

  /**
   * Obtener reacciones de una publicación (simula GET /post_id/reactions)
   */
  getPostReactions(postId: string): ReactionsResponse {
    if (!this.postReactions.has(postId)) {
      // Crear reacciones fake para la publicación si no existen
      const reactionCount = Random.number(5, 50);
      this.postReactions.set(postId, ReactionFaker.generateFakeReactions(postId, reactionCount));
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
  addReaction(postId: string, reactionData: CreateReactionData): { success: boolean } {
    if (!this.postReactions.has(postId)) {
      this.postReactions.set(postId, []);
    }

    const newReaction: Reaction = {
      id: `reaction_${Random.uuid()}`,
      type: reactionData.type,
      created_time: new Date().toISOString(),
      from: {
        id: `current_user_${Random.uuid()}`,
        name: 'Usuario Actual'
      }
    };

    this.postReactions.get(postId)!.push(newReaction);
    return { success: true };
  }

  /**
   * Remover una reacción (simula DELETE /post_id/reactions)
   */
  removeReaction(postId: string, userId: string): { success: boolean } {
    const reactions = this.postReactions.get(postId);
    if (!reactions) return { success: false };

    const initialLength = reactions.length;
    this.postReactions.set(
      postId, 
      reactions.filter(reaction => !reaction.from.id.includes(userId))
    );

    return { success: reactions.length < initialLength };
  }

  /**
   * Obtener estadísticas de reacciones
   */
  getReactionStats(postId: string): any {
    const reactions = this.postReactions.get(postId) || [];
    return this.calculateSummary(reactions);
  }

  /**
   * Obtener reacciones por tipo
   */
  getReactionsByType(postId: string, type: ReactionType): Reaction[] {
    const reactions = this.postReactions.get(postId) || [];
    return reactions.filter(reaction => reaction.type === type);
  }

  private calculateSummary(reactions: Reaction[]): any {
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
        case 'LIKE': summary.like_count++; break;
        case 'LOVE': summary.love_count++; break;
        case 'WOW': summary.wow_count++; break;
        case 'HAHA': summary.haha_count++; break;
        case 'SAD': summary.sad_count++; break;
        case 'ANGRY': summary.angry_count++; break;
        case 'CARE': summary.care_count++; break;
      }
    });

    return summary;
  }
}
