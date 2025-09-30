"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageFacebookManager = void 0;
const PageFacebookFaker_1 = require("./PageFacebookFaker");
const Random_1 = require("../../lib/utils/Random");
class PageFacebookManager {
    constructor() {
        this.userPages = new Map(); // userId -> pages[]
    }
    /**
     * Obtener páginas de un usuario (simula /user_id/accounts endpoint)
     */
    getUserPages(userId, limit = 10) {
        if (!this.userPages.has(userId)) {
            // Crear páginas fake para el usuario si no existen
            const pageCount = Random_1.Random.number(1, limit);
            this.userPages.set(userId, PageFacebookFaker_1.PageFacebookFaker.generateFakePages(pageCount, userId));
        }
        const pages = this.userPages.get(userId) || [];
        return {
            data: pages.slice(0, limit),
            paging: this.generatePaging(pages.length, limit)
        };
    }
    /**
     * Obtener una página específica por ID
     */
    getPageById(userId, pageId) {
        // Primero buscar en las páginas existentes del usuario
        if (this.userPages.has(userId)) {
            const userPages = this.userPages.get(userId);
            const existingPage = userPages.find(p => p.id === pageId);
            if (existingPage)
                return existingPage;
        }
        // Si no encuentra la página, crear una nueva con el ID proporcionado
        const newPage = PageFacebookFaker_1.PageFacebookFaker.generateFakePage(userId, pageId);
        // Asegurarse de que el usuario tenga un array de páginas
        if (!this.userPages.has(userId)) {
            this.userPages.set(userId, []);
        }
        // Agregar la nueva página al usuario
        this.userPages.get(userId).push(newPage);
        return newPage;
    }
    /**
     * Validar token de página
     */
    validatePageToken(pageToken) {
        for (const pages of this.userPages.values()) {
            if (pages.some(page => page.access_token === pageToken)) {
                return true;
            }
        }
        return false;
    }
    /**
     * Obtener página por token
     */
    getPageByToken(userId, pageToken) {
        // Primero buscar en las páginas existentes del usuario
        if (this.userPages.has(userId)) {
            const userPages = this.userPages.get(userId);
            const existingPage = userPages.find(p => p.access_token === pageToken);
            if (existingPage)
                return existingPage;
        }
        // Si no encuentra la página, crear una nueva con el token proporcionado
        const newPage = PageFacebookFaker_1.PageFacebookFaker.generateFakePage(userId, undefined, pageToken);
        // Asegurarse de que el usuario tenga un array de páginas
        if (!this.userPages.has(userId)) {
            this.userPages.set(userId, []);
        }
        // Agregar la nueva página al usuario
        this.userPages.get(userId).push(newPage);
        return newPage;
    }
    /**
     * Buscar páginas por nombre
     */
    searchPages(query, userId) {
        const searchTerm = query.toLowerCase();
        let allPages = [];
        if (userId) {
            allPages = this.userPages.get(userId) || [];
        }
        else {
            // Buscar en todas las páginas de todos los usuarios
            for (const pages of this.userPages.values()) {
                allPages = allPages.concat(pages);
            }
        }
        return allPages.filter(page => {
            var _a;
            return page.name.toLowerCase().includes(searchTerm) ||
                page.category.toLowerCase().includes(searchTerm) ||
                ((_a = page.about) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(searchTerm));
        });
    }
    /**
     * Crear una nueva página para un usuario (simula creación de página)
     */
    createPage(userId, pageData) {
        const newPage = PageFacebookFaker_1.PageFacebookFaker.generateFakePage(userId);
        // Sobrescribir con datos proporcionados
        Object.assign(newPage, pageData);
        if (!this.userPages.has(userId)) {
            this.userPages.set(userId, []);
        }
        this.userPages.get(userId).push(newPage);
        return newPage;
    }
    /**
     * Eliminar una página
     */
    deletePage(userId, pageId) {
        const userPages = this.userPages.get(userId);
        if (!userPages)
            return false;
        const initialLength = userPages.length;
        this.userPages.set(userId, userPages.filter(page => page.id !== pageId));
        return userPages.length < initialLength;
    }
    generatePaging(total, limit) {
        if (total <= limit) {
            return {
                cursors: {
                    before: `cursor_before_${Random_1.Random.uuid()}`,
                    after: `cursor_after_${Random_1.Random.uuid()}`
                }
            };
        }
        return {
            cursors: {
                before: `cursor_before_${Random_1.Random.uuid()}`,
                after: `cursor_after_${Random_1.Random.uuid()}`
            },
            next: `https://graph.facebook.com/v15.0/me/accounts?after=${Random_1.Random.uuid()}`,
            previous: `https://graph.facebook.com/v15.0/me/accounts?before=${Random_1.Random.uuid()}`
        };
    }
}
exports.PageFacebookManager = PageFacebookManager;
//# sourceMappingURL=PageFacebookManager.js.map