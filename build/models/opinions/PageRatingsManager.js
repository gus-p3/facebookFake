"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageRatingsManager = void 0;
const OpinionPageFacebookFake_1 = require("./OpinionPageFacebookFake");
const Random_1 = require("../../lib/utils/Random");
class PageRatingsManager {
    constructor() {
        this.pageRatings = new Map(); // pageId -> ratings[]
    }
    /**
     * Obtener opiniones de una página (simula /page_id/ratings endpoint)
     */
    getPageRatings(pageId, limit = 10) {
        if (!this.pageRatings.has(pageId)) {
            // Crear opiniones fake para la página si no existen
            const ratingCount = Random_1.Random.number(5, 20);
            this.pageRatings.set(pageId, OpinionPageFacebookFake_1.PageRatingsFaker.generateRealisticRatings(ratingCount, pageId));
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
    addRating(pageId, ratingData) {
        if (!this.pageRatings.has(pageId)) {
            this.pageRatings.set(pageId, []);
        }
        const newRating = Object.assign({ id: `rating_${Random_1.Random.uuid()}`, created_time: new Date().toISOString(), recommendation_type: 'positive', review_text: '', reviewer: { id: '', name: '' } }, ratingData);
        this.pageRatings.get(pageId).unshift(newRating); // Agregar al inicio
        return newRating;
    }
    /**
     * Obtener estadísticas de las opiniones
     */
    getRatingStats(pageId) {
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
    searchRatings(pageId, query) {
        const ratings = this.pageRatings.get(pageId) || [];
        const searchTerm = query.toLowerCase();
        return ratings.filter(rating => rating.review_text.toLowerCase().includes(searchTerm) ||
            rating.reviewer.name.toLowerCase().includes(searchTerm));
    }
    generatePaging(total, limit, pageId) {
        if (total <= limit) {
            return {
                cursors: {
                    before: `cursor_before_${Random_1.Random.uuid()}`,
                    after: `cursor_after_${Random_1.Random.uuid()}`
                }
            };
        }
        return {
            cursors: {
                before: `cursor_before_${Random_1.Random.uuid()}`,
                after: `cursor_after_${Random_1.Random.uuid()}`
            },
            next: `https://graph.facebook.com/v15.0/${pageId}/ratings?after=${Random_1.Random.uuid()}`
        };
    }
}
exports.PageRatingsManager = PageRatingsManager;
//# sourceMappingURL=PageRatingsManager.js.map