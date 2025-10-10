import { Comment, CreateCommentData, CommentsResponse } from './../../models/comment/types';
import { CommentFaker } from './../../constructor/comment/CommentFaker';
import { Random } from '../../lib/utils/Random';

export class CommentManager {
  private postComments: Map<string, Comment[]> = new Map(); // postId -> comments[]

  /**
   * Obtener comentarios de una publicación (simula GET /post_id/comments)
   */
  getPostComments(postId: string, limit: number = 10): CommentsResponse {
    if (!this.postComments.has(postId)) {
      // Crear comentarios fake para la publicación si no existen
      const commentCount = Random.number(3, 15);
      this.postComments.set(postId, CommentFaker.generateFakeComments(postId, commentCount));
    }

    const comments = this.postComments.get(postId) || [];
    const sortedComments = comments.sort((a, b) => 
      new Date(b.created_time).getTime() - new Date(a.created_time).getTime()
    );

    return {
      data: sortedComments.slice(0, limit)
    };
  }

  /**
   * Crear un nuevo comentario (simula POST /post_id/comments)
   */
  createComment(postId: string, commentData: CreateCommentData): { id: string } {
    if (!this.postComments.has(postId)) {
      this.postComments.set(postId, []);
    }

    const newComment: Comment = {
      id: `comment_${Random.uuid()}`,
      message: commentData.message,
      created_time: new Date().toISOString(),
      from: {
        id: `user_${Random.uuid()}`,
        name: 'Usuario Actual'
      },
      like_count: 0
    };

    this.postComments.get(postId)!.unshift(newComment);
    return { id: newComment.id };
  }

  /**
   * Obtener un comentario específico por ID
   */
  getCommentById(commentId: string): Comment | undefined {
    for (const comments of this.postComments.values()) {
      const comment = comments.find(c => c.id === commentId);
      if (comment) return comment;
    }
    return undefined;
  }

  /**
   * Obtener estadísticas de comentarios
   */
  getCommentStats(postId: string): { total: number } {
    const comments = this.postComments.get(postId) || [];
    return { total: comments.length };
  }
}
