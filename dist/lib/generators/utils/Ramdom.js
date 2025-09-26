"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Random = void 0;
class Random {
    static number(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    static boolean() {
        return Math.random() > 0.5;
    }
    static arrayElement(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    static date(start, end) {
        return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    }
    static uuid() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0;
            const v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
}
exports.Random = Random;
//# sourceMappingURL=Ramdom.js.map