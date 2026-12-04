import { validarEmail } from '../utils/productos';

describe('Validaciones - Email', () => {
    it('acepta @duoc.cl', () => {
        expect(validarEmail('test@duoc.cl')).toBe(true);
    });
    it('acepta @profesor.duoc.cl', () => {
        expect(validarEmail('test@profesor.duoc.cl')).toBe(true);
    });
    it('acepta @gmail.com', () => {
        expect(validarEmail('test@gmail.com')).toBe(true);
    });
    it('rechaza @hotmail.com', () => {
        expect(validarEmail('test@hotmail.com')).toBe(false);
    });
    it('rechaza email vacío', () => {
        expect(validarEmail('')).toBe(false);
    });
    it('rechaza email sin @', () => {
        expect(validarEmail('testduoc.cl')).toBe(false);
    });
    it('rechaza email con más de 100 caracteres', () => {
        const largo = 'a'.repeat(101) + '@duoc.cl';
        expect(validarEmail(largo)).toBe(false);
    });
});