export type ReactionType = 'LIKE' | 'LOVE' | 'WOW' | 'HAHA' | 'SAD' | 'ANGRY' | 'CARE';
export interface Reaction {
    id: string;
    type: ReactionType;
    created_time: string;
    from: {
        id: string;
        name: string;
    };
}
export interface ReactionsResponse {
    data: Reaction[];
    summary: {
        total_count: number;
        like_count?: number;
        love_count?: number;
        wow_count?: number;
        haha_count?: number;
        sad_count?: number;
        angry_count?: number;
        care_count?: number;
    };
}
export interface CreateReactionData {
    type: ReactionType;
}
//# sourceMappingURL=types.d.ts.map