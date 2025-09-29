import { FacebookPicture, CreateUserData } from './types';
/**
 * Representa un usuario autenticado con Facebook Login.
 */
export declare class FacebookUser {
    id: string;
    name: string;
    first_name: string;
    last_name: string;
    email: string;
    picture?: FacebookPicture;
    short_name: string;
    name_format: string;
    birthday: string;
    gender: string;
    readonly provider: string;
    accessToken: string;
    constructor(data: CreateUserData);
    private generatePicture;
    static fromGraphAPI(graphApiResponse: any, accessToken: string): FacebookUser;
    static generateFakeUser(accessToken: string, idUser?: string): FacebookUser;
    toPublicJSON(): object;
    isTokenExpiringSoon(thresholdMinutes?: number): boolean;
}
//# sourceMappingURL=FacebookUser.d.ts.map