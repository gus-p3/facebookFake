import { PageRatings, RatingsResponse } from './types';
export declare class PageRatingsManager {
    private pageRatings;
    /**
     * Obtener opiniones de una página (simula /page_id/ratings endpoint)
     */
    getPageRatings(pageId: string, limit?: number): RatingsResponse;
    /**
     * Agregar una nueva opinión a una página
     */
    addRating(pageId: string, ratingData: Partial<PageRatings>): PageRatings;
    /**
     * Obtener estadísticas de las opiniones
     */
    getRatingStats(pageId: string): {
        total: number;
        positive: number;
        neutral: number;
        negative: number;
    };
    /**
     * Buscar opiniones por texto
     */
    searchRatings(pageId: string, query: string): PageRatings[];
    private generatePaging;
}
//# sourceMappingURL=PageRatingsManager.d.ts.map