import { Random } from '../../lib/utils/Random';
import { Reaction, ReactionType } from './../../models/reaction/types';

export class ReactionFaker {
  private static reactionTypes: ReactionType[] = ['LIKE', 'LOVE', 'WOW', 'HAHA', 'SAD', 'ANGRY', 'CARE'];
  
  private static names = ['Carlos', 'Ana', 'Luis', 'Marta', 'Diego', 'Sofía', 'Miguel', 'Elena', 'Javier', 'Laura'];

  /**
   * Genera una reacción fake
   */
  static generateFakeReaction(postId: string): Reaction {
    return {
      id: `reaction_${Random.uuid()}`,
      type: Random.arrayElement(this.reactionTypes),
      created_time: Random.date(new Date(2024, 0, 1), new Date()).toISOString(),
      from: {
        id: `user_${Random.uuid()}`,
        name: Random.arrayElement(this.names)
      }
    };
  }

  /**
   * Genera múltiples reacciones fake con distribución realista
   */
  static generateFakeReactions(postId: string, count: number): Reaction[] {
    const reactions: Reaction[] = [];
    
    // Distribución realista: más LIKEs, menos reacciones negativas
    for (let i = 0; i < count; i++) {
      let type: ReactionType;
      const random = Math.random();
      
      if (random < 0.6) type = 'LIKE';           // 60% likes
      else if (random < 0.75) type = 'LOVE';     // 15% love
      else if (random < 0.85) type = 'HAHA';     // 10% haha
      else if (random < 0.90) type = 'WOW';      // 5% wow
      else if (random < 0.94) type = 'CARE';     // 4% care
      else if (random < 0.97) type = 'SAD';      // 3% sad
      else type = 'ANGRY';                       // 3% angry

      reactions.push({
        id: `reaction_${Random.uuid()}`,
        type,
        created_time: Random.date(new Date(2024, 0, 1), new Date()).toISOString(),
        from: {
          id: `user_${Random.uuid()}`,
          name: Random.arrayElement(this.names)
        }
      });
    }
    
    return reactions;
  }

  /**
   * Simula la respuesta de /post_id/reactions
   */
  static generateReactionsResponse(postId: string, count: number = 10): any {
    const reactions = this.generateFakeReactions(postId, count);
    const summary = this.calculateSummary(reactions);

    return {
      data: reactions,
      summary
    };
  }

  private static calculateSummary(reactions: Reaction[]): any {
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