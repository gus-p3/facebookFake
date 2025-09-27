export interface Comment {
    id: string;
    message: string;
    created_time: string;
    from: {
        id: string;
        name: string;
    };
    like_count: number;
}
export interface CreateCommentData {
    message: string;
}
export interface CommentsResponse {
    data: Comment[];
    paging?: {
        cursors: {
            before: string;
            after: string;
        };
        next?: string;
    };
}
//# sourceMappingURL=types.d.ts.map