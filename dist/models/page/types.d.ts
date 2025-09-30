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
    created_time?: Date | undefined;
    link?: string | undefined;
    picture?: PagePicture | undefined;
    about?: string | undefined;
    description?: string | undefined;
    fan_count?: number | undefined;
    is_verified?: boolean | undefined;
    verification_status?: string | undefined;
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