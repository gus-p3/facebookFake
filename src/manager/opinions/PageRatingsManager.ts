import { PageRatings, RatingsResponse } from './../../models/opinions/types';
import { PageRatingsFaker } from './../../constructor/opinions/OpinionPageFacebookFake';
import { Random } from '../../lib/utils/Random';

export class PageRatingsManager {
  private pageRatings: Map<string, PageRatings[]> = new Map(); // pageId -> ratings[]

  /**
   * Obtener opiniones de una página (simula /page_id/ratings endpoint)
   */
  getPageRatings(pageId: string, limit: number = 10): RatingsResponse {
    if (!this.pageRatings.has(pageId)) {
      // Crear opiniones fake para la página si no existen
      const ratingCount = Random.number(5, 20);
      this.pageRatings.set(pageId, PageRatingsFaker.generateRealisticRatings(ratingCount, pageId));
    }

    const ratings = this.pageRatings.get(pageId) || [];
    
    return {
      data: ratings.slice(0, limit),
      paging: this.generatePaging(ratings.length, limit, pageId)
    };
  }

  /**
   * Agregar una nueva opinión a una página
   */
  addRating(pageId: string, ratingData: Partial<PageRatings>): PageRatings {
    if (!this.pageRatings.has(pageId)) {
      this.pageRatings.set(pageId, []);
    }

    const newRating: PageRatings = {
      id: `rating_${Random.uuid()}`,
      created_time: new Date().toISOString(),
      recommendation_type: 'positive',
      review_text: '',
      reviewer: { id: '', name: '' },
      ...ratingData
    };

    this.pageRatings.get(pageId)!.unshift(newRating); // Agregar al inicio
    return newRating;
  }

  /**
   * Obtener estadísticas de las opiniones
   */
  getRatingStats(pageId: string): { total: number; positive: number; neutral: number; negative: number } {
    const ratings = this.pageRatings.get(pageId) || [];
    
    return {
      total: ratings.length,
      positive: ratings.filter(r => r.recommendation_type === 'positive').length,
      neutral: ratings.filter(r => r.recommendation_type === 'neutral').length,
      negative: ratings.filter(r => r.recommendation_type === 'negative').length
    };
  }

  /**
   * Buscar opiniones por texto
   */
  searchRatings(pageId: string, query: string): PageRatings[] {
    const ratings = this.pageRatings.get(pageId) || [];
    const searchTerm = query.toLowerCase();
    
    return ratings.filter(rating => 
      rating.review_text.toLowerCase().includes(searchTerm) ||
      rating.reviewer.name.toLowerCase().includes(searchTerm)
    );
  }

  private generatePaging(total: number, limit: number, pageId: string): any {
    if (total <= limit) {
      return {
        cursors: {
          before: `cursor_before_${Random.uuid()}`,
          after: `cursor_after_${Random.uuid()}`
        }
      };
    }

    return {
      cursors: {
        before: `cursor_before_${Random.uuid()}`,
        after: `cursor_after_${Random.uuid()}`
      },
      next: `https://graph.facebook.com/v15.0/${pageId}/ratings?after=${Random.uuid()}`
    };
  }
}
