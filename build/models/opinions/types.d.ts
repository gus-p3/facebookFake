export interface PageRatings {
    created_time: string;
    recommendation_type: RecommendationTypes;
    review_text: string;
    reviewer: Reviewer;
    id: string;
}
export type RecommendationTypes = 'positive' | 'negative' | 'neutral';
export interface Reviewer {
    id: string;
    name: string;
}
export interface RatingsResponse {
    data: PageRatings[];
    paging?: {
        cursors: {
            before: string;
            after: string;
        };
        next?: string;
        previous?: string;
    };
}
//# sourceMappingURL=types.d.ts.map