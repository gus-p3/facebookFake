"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageFacebookFaker = void 0;
// src/models/Page/PageFaker.ts
const Ramdom_1 = require("../../lib/utils/Ramdom");
class PageFacebookFaker {
    /**
     * Genera una página fake similar a la respuesta real de Facebook
     */
    static generateFakePage(userId) {
        const category = Ramdom_1.Random.arrayElement(this.categories);
        const tasks = this.generateRandomTasks();
        return {
            id: `page_${Ramdom_1.Random.uuid()}`,
            name: Ramdom_1.Random.arrayElement(this.pageNames),
            access_token: this.generatePageAccessToken(),
            category: category.name,
            category_list: [category],
            tasks: tasks,
            created_time: Ramdom_1.Random.date(new Date(2015, 0, 1), new Date()),
            link: `https://www.facebook.com/${Ramdom_1.Random.number(100000, 999999)}`,
            picture: this.generatePagePicture(),
            about: this.generatePageDescription(),
            description: `Página oficial de ${Ramdom_1.Random.arrayElement(this.pageNames)}`,
            fan_count: Ramdom_1.Random.number(100, 100000),
            is_verified: Ramdom_1.Random.boolean(),
            verification_status: Ramdom_1.Random.boolean() ? 'blue_verified' : 'not_verified',
        };
    }
    /**
     * Genera múltiples páginas fake
     */
    static generateFakePages(count, userId) {
        return Array.from({ length: count }, () => this.generateFakePage(userId));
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
                    before: `cursor_before_${Ramdom_1.Random.uuid()}`,
                    after: `cursor_after_${Ramdom_1.Random.uuid()}`
                },
                next: `https://graph.facebook.com/v15.0/me/accounts?after=${Ramdom_1.Random.uuid()}`,
                previous: `https://graph.facebook.com/v15.0/me/accounts?before=${Ramdom_1.Random.uuid()}`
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
        const taskCount = Ramdom_1.Random.number(2, this.tasks.length);
        const shuffledTasks = [...this.tasks].sort(() => 0.5 - Math.random());
        return shuffledTasks.slice(0, taskCount);
    }
    static generatePagePicture() {
        return {
            data: {
                height: 200,
                width: 200,
                is_silhouette: false,
                url: `https://picsum.photos/200/200?random=${Ramdom_1.Random.number(1, 1000)}`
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
        return Ramdom_1.Random.arrayElement(descriptions);
    }
}
exports.PageFacebookFaker = PageFacebookFaker;
PageFacebookFaker.pageNames = [
    'Tech Innovators', 'Digital Marketing Pros', 'Web Development Masters',
    'AI Revolution', 'Cloud Computing Experts', 'Mobile App Developers',
    'Data Science Community', 'Cyber Security Hub', 'Blockchain Enthusiasts',
    'Startup Founders Network', 'Digital Creators', 'E-commerce Solutions',
    'Social Media Experts', 'Content Strategy Pros', 'UI/UX Designers'
];
PageFacebookFaker.categories = [
    { id: '2200', name: 'Software Company' },
    { id: '2256', name: 'Internet Company' },
    { id: '361282040719868', name: 'Blogger' },
    { id: '1303', name: 'Consulting Agency' },
    { id: '2236', name: 'Marketing Agency' },
    { id: '2740', name: 'Education Website' },
    { id: '2303', name: 'Community Organization' },
    { id: '1988', name: 'Product/Service' },
    { id: '2603', name: 'Media/News Company' },
    { id: '2703', name: 'Technology Company' }
];
PageFacebookFaker.tasks = [
    'ANALYZE', 'ADVERTISE', 'MODERATE', 'CREATE_CONTENT', 'MANAGE'
];
//# sourceMappingURL=OpinionPageFacebook.js.map