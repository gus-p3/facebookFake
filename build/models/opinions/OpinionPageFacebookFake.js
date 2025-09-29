"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageRatingsFaker = void 0;
const Random_1 = require("../../lib/utils/Random");
class PageRatingsFaker {
    /**
     * Genera una opinión fake similar a la respuesta real de Facebook
     */
    static generateFakeRating(pageId) {
        const firstName = Random_1.Random.arrayElement(this.names);
        const lastName = Random_1.Random.arrayElement(this.lastNames);
        const recommendation_type = Random_1.Random.arrayElement(['positive', 'negative', 'neutral']);
        return {
            created_time: Random_1.Random.date(new Date(2020, 0, 1), new Date()).toISOString(),
            recommendation_type: recommendation_type,
            review_text: Random_1.Random.arrayElement(this.reviewTexts),
            reviewer: {
                id: `psid_${Random_1.Random.uuid().substring(0, 8)}`,
                name: `${firstName} ${lastName}`
            },
            id: `rating_${Random_1.Random.uuid()}`
        };
    }
    /**
     * Genera múltiples opiniones fake
     */
    static generateFakeRatings(count, pageId) {
        return Array.from({ length: count }, () => this.generateFakeRating(pageId));
    }
    /**
     * Simula la respuesta completa de la API de Facebook para /page_id/ratings
     */
    static generateRatingsResponse(count = 5) {
        const ratings = this.generateFakeRatings(count);
        return {
            data: ratings,
            paging: {
                cursors: {
                    before: `cursor_before_${Random_1.Random.uuid()}`,
                    after: `cursor_after_${Random_1.Random.uuid()}`
                },
                next: count > 5 ? `https://graph.facebook.com/v15.0/page_id/ratings?after=${Random_1.Random.uuid()}` : undefined
            }
        };
    }
    /**
     * Genera opiniones con distribución realista (más positivas que negativas)
     */
    static generateRealisticRatings(count, pageId) {
        const ratings = [];
        for (let i = 0; i < count; i++) {
            const firstName = Random_1.Random.arrayElement(this.names);
            const lastName = Random_1.Random.arrayElement(this.lastNames);
            // Distribución realista: 70% positivas, 20% neutrales, 10% negativas
            const random = Math.random();
            let recommendation_type;
            if (random < 0.7) {
                recommendation_type = 'positive';
            }
            else if (random < 0.9) {
                recommendation_type = 'neutral';
            }
            else {
                recommendation_type = 'negative';
            }
            // Textos específicos para cada tipo de recomendación
            const positiveTexts = [
                '¡Excelente página! Muy recomendable.',
                'Contenido de alta calidad, me encanta.',
                'Muy útil para mi trabajo diario.',
                'Siempre publican información interesante.',
                'La mejor página sobre este tema.'
            ];
            const neutralTexts = [
                'Está bien, pero podría mejorar.',
                'Contenido regular, ni bueno ni malo.',
                'A veces publican cosas interesantes.',
                'No está mal, pero hay mejores opciones.',
                'Podrían esforzarse un poco más.'
            ];
            const negativeTexts = [
                'No cumple con las expectativas.',
                'Contenido de baja calidad.',
                'Demasiada publicidad, poca sustancia.',
                'No recomendaría esta página.',
                'Esperaba más, me siento decepcionado.'
            ];
            let review_text;
            switch (recommendation_type) {
                case 'positive':
                    review_text = Random_1.Random.arrayElement(positiveTexts);
                    break;
                case 'neutral':
                    review_text = Random_1.Random.arrayElement(neutralTexts);
                    break;
                case 'negative':
                    review_text = Random_1.Random.arrayElement(negativeTexts);
                    break;
            }
            ratings.push({
                created_time: Random_1.Random.date(new Date(2020, 0, 1), new Date()).toISOString(),
                recommendation_type,
                review_text: review_text,
                reviewer: {
                    id: `psid_${Random_1.Random.uuid().substring(0, 8)}`,
                    name: `${firstName} ${lastName}`
                },
                id: `rating_${Random_1.Random.uuid()}`
            });
        }
        return ratings;
    }
}
exports.PageRatingsFaker = PageRatingsFaker;
PageRatingsFaker.reviewTexts = [
    '¡Excelente página! Me encanta el contenido que comparten.',
    'Muy buena información, siempre actualizada y relevante.',
    'La mejor página sobre este tema, muy recomendada.',
    'Contenido de calidad, aprendo mucho cada día.',
    'Buena página, pero podrían mejorar la frecuencia de publicaciones.',
    'Me gusta, pero a veces el contenido se repite mucho.',
    'No cumple con lo que promete, esperaba más calidad.',
    'La atención al cliente es muy lenta, deberían mejorar.',
    'Contenido interesante, pero demasiada publicidad.',
    '¡Increíble! Siempre encuentro lo que necesito aquí.',
    'Muy profesional, se nota que saben del tema.',
    'Buen intento, pero necesitan más experiencia.',
    'No volvería a seguir esta página, contenido mediocre.',
    '¡Fantástico! Comparto todos sus posts con mis amigos.',
    'Podrían ser más activos, publican muy poco.',
    'El contenido es bueno, pero la presentación no es atractiva.',
    'Muy útil para mi trabajo, gracias por compartir.',
    'No me convence, hay páginas mejores sobre el mismo tema.',
    '¡Bravo! Siempre con información de primera calidad.',
    'Regular, a veces aciertan y otras no tanto.'
];
PageRatingsFaker.names = ['Carlos', 'Ana', 'Luis', 'Marta', 'Diego', 'Sofía', 'Miguel', 'Elena', 'Javier', 'Laura'];
PageRatingsFaker.lastNames = ['Gómez', 'López', 'Martínez', 'Rodríguez', 'Pérez', 'García', 'Fernández', 'González'];
//# sourceMappingURL=OpinionPageFacebookFake.js.map