import { PageRatings } from './types';
export declare class PageRatingsFaker {
    private static reviewTexts;
    private static names;
    private static lastNames;
    /**
     * Genera una opinión fake similar a la respuesta real de Facebook
     */
    static generateFakeRating(pageId?: string): PageRatings;
    /**
     * Genera múltiples opiniones fake
     */
    static generateFakeRatings(count: number, pageId?: string): PageRatings[];
    /**
     * Simula la respuesta completa de la API de Facebook para /page_id/ratings
     */
    static generateRatingsResponse(count?: number): any;
    /**
     * Genera opiniones con distribución realista (más positivas que negativas)
     */
    static generateRealisticRatings(count: number, pageId?: string): PageRatings[];
}
//# sourceMappingURL=OpinionPageFacebookFake.d.ts.map