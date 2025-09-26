export interface PageCategory {
    id: string;
    name: string;
}
export interface FacebookPage {
    id: string;
    name: string;
    access_token: string;
    category: string;
    category_list: PageCategory[];
    tasks: PageTask[];
    created_time?: Date;
    link?: string;
    picture?: PagePicture;
    about?: string;
    description?: string;
    fan_count?: number;
    is_verified?: boolean;
    verification_status?: string;
}
export interface PagePicture {
    data: {
        height: number;
        width: number;
        is_silhouette: boolean;
        url: string;
    };
}
export type PageTask = 'ANALYZE' | 'ADVERTISE' | 'MODERATE' | 'CREATE_CONTENT' | 'MANAGE' | 'MANAGE_JOBS' | 'MANAGE_LEADS' | 'MESSAGING';
export interface PagesResponse {
    data: FacebookPage[];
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