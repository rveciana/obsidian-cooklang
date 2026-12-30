import { describe, it, expect, vi } from 'vitest';
import { formatNumber } from './utils.js';



describe('formatNumber', () => {
    
    it('Should parse a simple string with a number only', () => {
        expect(formatNumber(2)).toBe("2");
    });
    it('Should parse a simple string with a string only', () => {
        expect(formatNumber("hello")).toBe("hello");
    });
    it('Should parse a string with a number and a string', () => {
        expect(formatNumber("2 kilos")).toBe("2 kilos");
        expect(formatNumber("about 2 kilos")).toBe("about 2 kilos");
    });
    it('Should parse a string with a scaled number and a string', () => {
        expect(formatNumber("2 kilos", true, 2)).toBe("4 kilos");
        expect(formatNumber("2 kilos", true, 0.5)).toBe("1 kilos");
    });
    it('Should parse a string with a scaled number with decimals', () => {
        expect(formatNumber("2.5 kilos", true, 2)).toBe("5 kilos");
    });
    it('Should parse a string with a scaled number with decimals, rounding to two decimals', () => {
        expect(formatNumber("2.555 kilos", false, 2)).toBe("5.11 kilos");
        expect(formatNumber("2.5 dl", false, 0.5)).toBe("1.25 dl");
        expect(formatNumber("1 kilos", false, 0.3333333)).toBe("0.33 kilos");
    });
    it('Should convert to fractions', () => {
        expect(formatNumber(0.33333, true)).toBe("1/3");
        expect(formatNumber(0.5, true)).toBe("1/2");
        expect(formatNumber(0.2, true)).toBe("1/5");
    });
    it('Should keep accented characters and punctuation', () => {
        expect(formatNumber("1 EL gerösteter")).toBe("1 EL gerösteter");
        expect(formatNumber("2 cuillères à café", true, 2)).toBe("4 cuillères à café");
    });
    it('Should scale both ends of a range', () => {
        expect(formatNumber("4-5 EL")).toBe("4-5 EL");
        expect(formatNumber("4-5 EL", true, 2)).toBe("8-10 EL");
    });
    it('Should scale fractions and decimal commas inside a text', () => {
        expect(formatNumber("1/2 cup", true, 2)).toBe("1 cup");
        expect(formatNumber("1 1/2 cups", true, 2)).toBe("3 cups");
        expect(formatNumber("0,5 dl", false, 3)).toBe("1.5 dl");
    });
    it('Should not divide by zero', () => {
        expect(formatNumber("1/0 cup", true, 2)).toBe("1/0 cup");
    });

    
});