import { validarPassword, validarNombre } from '../utils/productos';

describe('Validaciones - Contraseña', () => {
    it('rechaza contraseña corta (< 4)', () => {
        expect(validarPassword('Ab1').valido).toBe(false);
    });
    it('rechaza contraseña larga (> 10)', () => {
        expect(validarPassword('Abcdefghij1').valido).toBe(false);
    });
    it('rechaza contraseña sin mayúscula', () => {
        expect(validarPassword('abcd1').valido).toBe(false);
    });
    it('rechaza contraseña sin número', () => {
        expect(validarPassword('Abcde').valido).toBe(false);
    });
    it('acepta contraseña válida "Abcd1"', () => {
        expect(validarPassword('Abcd1').valido).toBe(true);
    });
});

describe('Validaciones - Nombre', () => {
    it('acepta nombre válido', () => {
        expect(validarNombre('Juan')).toBe(true);
    });
    it('rechaza nombre vacío', () => {
        expect(validarNombre('')).toBe(false);
    });
    it('rechaza nombre que excede el máximo', () => {
        expect(validarNombre('a'.repeat(51), 50)).toBe(false);
    });
    it('acepta nombre justo en el límite', () => {
        expect(validarNombre('a'.repeat(50), 50)).toBe(true);
    });
});