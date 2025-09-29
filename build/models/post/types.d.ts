export interface FacebookPost {
    id: string;
    message?: string | undefined;
    link?: string | undefined;
    created_time: string;
    updated_time?: string | undefined;
    is_published: boolean;
    scheduled_publish_time?: string | undefined;
    type: 'status' | 'link' | 'photo' | 'video';
    permalink_url?: string | undefined;
    picture?: string | undefined;
    full_picture?: string | undefined;
    targeting?: Targeting | undefined;
}
export interface Targeting {
    geo_locations?: {
        countries?: string[];
        cities?: Array<{
            key: string;
            name: string;
        }>;
    };
}
export interface CreatePostData {
    message?: string;
    link?: string;
    published?: boolean;
    scheduled_publish_time?: string;
    targeting?: Targeting;
}
export interface PostResponse {
    id: string;
    post_id?: string;
    success?: boolean;
}
export interface PostsResponse {
    data: FacebookPost[];
    paging?: {
        cursors: {
            before: string;
            after: string;
        };
        next?: string;
    };
}
export type PostType = 'status' | 'link' | 'photo' | 'video';
//# sourceMappingURL=types.d.ts.map