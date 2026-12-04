import { validarRut } from '../utils/productos';

describe('Validaciones - RUT', () => {
    it('acepta RUT válido 111111111', () => {
        expect(validarRut('111111111')).toBe(true);
    });
    it('acepta RUT válido 123456785', () => {
        expect(validarRut('123456785')).toBe(true);
    });
    it('acepta RUT con formato 11.111.111-1', () => {
        expect(validarRut('11.111.111-1')).toBe(true);
    });
    it('rechaza RUT inválido 123456789', () => {
        expect(validarRut('123456789')).toBe(false);
    });
    it('rechaza RUT con letras abcdefgh', () => {
        expect(validarRut('abcdefgh')).toBe(false);
    });
    it('rechaza RUT vacío', () => {
        expect(validarRut('')).toBe(false);
    });
    it('rechaza RUT con menos de 6 dígitos', () => {
        expect(validarRut('12345')).toBe(false);
    });
});