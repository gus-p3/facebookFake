import { FacebookPage } from './types';
export declare class PageFacebookFaker {
    private static pageNames;
    private static categories;
    private static tasks;
    /**
     * Genera una página fake similar a la respuesta real de Facebook
     */
    static generateFakePage(userId?: string, idPage?: string, access_token?: string): FacebookPage;
    /**
     * Genera múltiples páginas fake
     */
    static generateFakePages(count: number, userId?: string, idPage?: string, access_token?: string): FacebookPage[];
    /**
     * Simula la respuesta completa de la API de Facebook
     */
    static generatePagesResponse(count?: number): any;
    private static generatePageAccessToken;
    private static generateRandomTasks;
    private static generatePagePicture;
    private static generatePageDescription;
}
//# sourceMappingURL=PageFacebookFaker.d.ts.map