"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageFacebookFaker = void 0;
// src/models/Page/PageFaker.ts
const Random_1 = require("../../lib/utils/Random");
class PageFacebookFaker {
    /**
     * Genera una página fake similar a la respuesta real de Facebook
     */
    static generateFakePage(userId, idPage, access_token) {
        const category = Random_1.Random.arrayElement(this.categories);
        const tasks = this.generateRandomTasks();
        // Generar ID automáticamente si no se proporciona
        const pageId = idPage || `page_${Random_1.Random.uuid()}`;
        // Generar access_token automáticamente si no se proporciona
        const pageAccessToken = access_token || this.generatePageAccessToken();
        return {
            id: pageId,
            name: Random_1.Random.arrayElement(this.pageNames),
            access_token: pageAccessToken,
            category: category.name,
            category_list: [category],
            tasks: tasks,
            created_time: Random_1.Random.date(new Date(2015, 0, 1), new Date()),
            link: `https://www.facebook.com/${Random_1.Random.number(100000, 999999)}`,
            picture: this.generatePagePicture(),
            about: this.generatePageDescription(),
            description: `Página oficial de ${Random_1.Random.arrayElement(this.pageNames)}`,
            fan_count: Random_1.Random.number(100, 100000),
            is_verified: Random_1.Random.boolean(),
            verification_status: Random_1.Random.boolean() ? 'blue_verified' : 'not_verified',
        };
    }
    /**
     * Genera múltiples páginas fake
     */
    static generateFakePages(count, userId, idPage, access_token) {
        return Array.from({ length: count }, () => this.generateFakePage(userId, idPage, access_token));
    }
    /**
     * Simula la respuesta completa de la API de Facebook
     */
    static generatePagesResponse(count = 5) {
        const pages = this.generateFakePages(count);
        return {
            data: pages,
            paging: {
                cursors: {
                    before: `cursor_before_${Random_1.Random.uuid()}`,
                    after: `cursor_after_${Random_1.Random.uuid()}`
                },
                next: `https://graph.facebook.com/v15.0/me/accounts?after=${Random_1.Random.uuid()}`,
                previous: `https://graph.facebook.com/v15.0/me/accounts?before=${Random_1.Random.uuid()}`
            }
        };
    }
    static generatePageAccessToken() {
        const prefix = 'EAA';
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const tokenLength = 200;
        let token = prefix;
        for (let i = 0; i < tokenLength - prefix.length; i++) {
            token += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return token;
    }
    static generateRandomTasks() {
        const taskCount = Random_1.Random.number(2, this.tasks.length);
        const shuffledTasks = [...this.tasks].sort(() => 0.5 - Math.random());
        return shuffledTasks.slice(0, taskCount);
    }
    static generatePagePicture() {
        return {
            data: {
                height: 200,
                width: 200,
                is_silhouette: false,
                url: `https://picsum.photos/200/200?random=${Random_1.Random.number(1, 1000)}`
            }
        };
    }
    static generatePageDescription() {
        const descriptions = [
            'Compartiendo las últimas tendencias en tecnología y desarrollo.',
            'Tu fuente confiable para estrategias de marketing digital.',
            'Comunidad de desarrolladores apasionados por la innovación.',
            'Explorando el futuro de la inteligencia artificial juntos.',
            'Conectando emprendedores y startups con oportunidades.'
        ];
        return Random_1.Random.arrayElement(descriptions);
    }
}
exports.PageFacebookFaker = PageFacebookFaker;
PageFacebookFaker.pageNames = [
    'Supermercado MegaMart', 'Tienda Departamental El Centro', 'ElectroShop México',
    'Moda Express Boutique', 'Deportivos Activos', 'Librería Cultural',
    'Juguetería Divertida', 'Muebles Hogar Comfort', 'Tecnología Total',
    'Belleza y Cuidado Personal', 'Farmacia del Ahorro', 'Automotriz Rápida',
    'Zapatería Estilo', 'Óptica Visión Clara', 'Regalos Originales',
    'Deportes Extremos', 'Computación y Más', 'Celulares y Accesorios',
    'Hogar y Jardín', 'Maternidad y Bebés', 'Mascotas Felices',
    'Ferretería ConstruMax', 'Joyería Elegante', 'Ropa Deportiva Pro',
    'Calzado Comfort', 'Electrodomésticos Modernos', 'Papelería Escolar',
    'Instrumentos Musicales', 'Artículos de Viaje', 'Cosméticos Naturales'
];
PageFacebookFaker.categories = [
    { id: '2200', name: 'Retail Store' },
    { id: '2256', name: 'Shopping & Retail' },
    { id: '361282040719868', name: 'Department Store' },
    { id: '1303', name: 'Supermarket' },
    { id: '2236', name: 'Clothing Store' },
    { id: '2740', name: 'Electronics Store' },
    { id: '2303', name: 'Home Goods Store' },
    { id: '1988', name: 'Product/Service' },
    { id: '2603', name: 'Jewelry/Watches' },
    { id: '2703', name: 'Sports & Recreation' },
    { id: '2800', name: 'Health/Beauty' },
    { id: '2900', name: 'Book Store' },
    { id: '3000', name: 'Toy Store' },
    { id: '3100', name: 'Automotive Store' },
    { id: '3200', name: 'Pet Store' },
    { id: '3300', name: 'Furniture Store' },
    { id: '3400', name: 'Shoe Store' },
    { id: '3500', name: 'Music Store' }
];
PageFacebookFaker.tasks = [
    'ANALYZE', 'ADVERTISE', 'MODERATE', 'CREATE_CONTENT', 'MANAGE'
];
//# sourceMappingURL=PageFacebookFaker.js.map