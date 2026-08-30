import { describe, it, expect } from 'vitest';
import { slugify } from '../src/index';
describe('slugify-fast', () => {
    it('converts strings into URL slugs', () => {
        expect(slugify('Hello World! 🚀')).toBe('hello-world');
        expect(slugify('Café & Crème', { separator: '_' })).toBe('cafe_creme');
    });
});
