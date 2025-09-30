import { FacebookPage, PagesResponse } from './types';
export declare class PageFacebookManager {
    private userPages;
    /**
     * Obtener páginas de un usuario (simula /user_id/accounts endpoint)
     */
    getUserPages(userId: string, limit?: number): PagesResponse;
    /**
     * Obtener una página específica por ID
     */
    getPageById(userId: string, pageId: string): FacebookPage | undefined;
    /**
     * Validar token de página
     */
    validatePageToken(pageToken: string): boolean;
    /**
     * Obtener página por token
     */
    getPageByToken(userId: string, pageToken: string): FacebookPage | undefined;
    /**
     * Buscar páginas por nombre
     */
    searchPages(query: string, userId?: string): FacebookPage[];
    /**
     * Crear una nueva página para un usuario (simula creación de página)
     */
    createPage(userId: string, pageData: Partial<FacebookPage>): FacebookPage;
    /**
     * Eliminar una página
     */
    deletePage(userId: string, pageId: string): boolean;
    private generatePaging;
}
//# sourceMappingURL=PageFacebookManager.d.ts.map