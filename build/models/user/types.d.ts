export interface FacebookPicture {
    data: {
        height: number;
        width: number;
        is_silhouette: boolean;
        url: string;
    };
}
export interface CreateUserData {
    id?: string;
    name?: string;
    first_name?: string;
    last_name?: string;
    email?: string;
    picture?: FacebookPicture;
    short_name?: string;
    name_format?: string;
    birthday?: string;
    gender?: string;
    accessToken: string;
}
//# sourceMappingURL=types.d.ts.map