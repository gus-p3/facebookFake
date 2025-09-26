export class Random {
    static number(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    static boolean(): boolean {
        return Math.random() > 0.5;
    }
    static arrayElement<T>(array: T[]): T {
        return array[Math.floor(Math.random() * array.length)]!;
    }

    static date(start: Date, end: Date): Date {
        return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    }

    static uuid(): string {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0;
            const v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
}
