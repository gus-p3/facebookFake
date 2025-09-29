import { FacebookUser } from './FacebookUser';
/**
 * Manager para manejar usuarios Facebook en memoria
 */
export declare class FacebookUserManager {
    private users;
    createFakeUser(): FacebookUser;
    createFakeUsers(count: number): FacebookUser[];
    getUserById(id: string): FacebookUser | undefined;
    getUserByToken(accessToken: string): FacebookUser | undefined;
    validateToken(accessToken: string): boolean;
    getAllUsers(): FacebookUser[];
    searchUsersByName(name: string): FacebookUser[];
    getTotalUsers(): number;
    deleteUser(id: string): boolean;
}
//# sourceMappingURL=FacebookUserManager.d.ts.map