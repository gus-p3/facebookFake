"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentFaker = void 0;
const Random_1 = require("../../lib/utils/Random");
class CommentFaker {
    /**
     * Genera un comentario fake
     */
    static generateFakeComment(postId) {
        return {
            id: `comment_${Random_1.Random.uuid()}`,
            message: Random_1.Random.arrayElement(this.commentMessages),
            created_time: Random_1.Random.date(new Date(2024, 0, 1), new Date()).toISOString(),
            from: {
                id: `user_${Random_1.Random.uuid()}`,
                name: Random_1.Random.arrayElement(this.names)
            },
            like_count: Random_1.Random.number(0, 50)
        };
    }
    /**
     * Genera múltiples comentarios fake
     */
    static generateFakeComments(postId, count) {
        return Array.from({ length: count }, () => this.generateFakeComment(postId));
    }
    /**
     * Simula la respuesta de /post_id/comments
     */
    static generateCommentsResponse(postId, count = 5) {
        const comments = this.generateFakeComments(postId, count).sort((a, b) => new Date(b.created_time).getTime() - new Date(a.created_time).getTime());
        return {
            data: comments
        };
    }
    /**
     * Simula la respuesta de crear un comentario
     */
    static generateCreateCommentResponse() {
        return {
            id: `comment_${Random_1.Random.uuid()}`
        };
    }
}
exports.CommentFaker = CommentFaker;
CommentFaker.commentMessages = [
    '¡Excelente publicación! Me encanta este producto 👍',
    '¿Tienen disponible en otros colores?',
    '¡Qué buena oferta! Voy a compartirlo con mis amigos',
    '¿Hacen envíos a otras ciudades?',
    'Ya compré este producto y es de muy buena calidad',
    '¿Cuál es el tiempo de entrega aproximado?',
    '¡Justo lo que estaba buscando! Gracias por compartir',
    '¿Aceptan pagos con tarjeta de crédito?',
    '¡Increíble precio! No me lo puedo perder',
    '¿Tienen garantía este producto?',
    'Muy buena atención al cliente, los recomiendo',
    '¿Puedo recoger en tienda?',
    '¡Qué bonito diseño! Perfecto para regalar',
    '¿Tienen talla grande disponible?',
    '¡Llegó rápido y en perfecto estado!'
];
CommentFaker.names = ['Carlos', 'Ana', 'Luis', 'Marta', 'Diego', 'Sofía', 'Miguel', 'Elena'];
//# sourceMappingURL=CommentFaker.js.map