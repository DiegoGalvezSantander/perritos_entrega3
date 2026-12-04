import { calcularTotal } from '../utils/productos';
import {
    agregarAlCarrito,
    cambiarCantidadEnCarrito,
    eliminarDelCarrito
} from '../utils/carrito';

describe('Carrito - calcularTotal', () => {
    it('suma precio × cantidad de varios productos', () => {
        const carrito = [
            { precio: 1000, cantidad: 2 },
            { precio: 500, cantidad: 3 }
        ];
        expect(calcularTotal(carrito)).toBe(3500);
    });
    it('carrito vacío tiene total 0', () => {
        expect(calcularTotal([])).toBe(0);
    });
    it('cantidad 0 no suma', () => {
        expect(calcularTotal([{ precio: 1000, cantidad: 0 }])).toBe(0);
    });
});

describe('Carrito - agregarAlCarrito', () => {
    it('agrega producto nuevo con cantidad 1', () => {
        const resultado = agregarAlCarrito([], { id: 1, precio: 100 });
        expect(resultado.length).toBe(1);
        expect(resultado[0].cantidad).toBe(1);
    });
    it('incrementa cantidad si el producto ya existe', () => {
        const resultado = agregarAlCarrito(
            [{ id: 1, precio: 100, cantidad: 1 }],
            { id: 1, precio: 100 }
        );
        expect(resultado.length).toBe(1);
        expect(resultado[0].cantidad).toBe(2);
    });
});

describe('Carrito - cambiarCantidadEnCarrito', () => {
    it('suma delta positivo', () => {
        const resultado = cambiarCantidadEnCarrito(
            [{ id: 1, cantidad: 2 }], 1, 3
        );
        expect(resultado[0].cantidad).toBe(5);
    });
    it('elimina el producto si la cantidad llega a 0 o menos', () => {
        const resultado = cambiarCantidadEnCarrito(
            [{ id: 1, cantidad: 1 }], 1, -1
        );
        expect(resultado.length).toBe(0);
    });
});

describe('Carrito - eliminarDelCarrito', () => {
    it('remueve el producto por id', () => {
        const resultado = eliminarDelCarrito(
            [{ id: 1 }, { id: 2 }, { id: 3 }], 2
        );
        expect(resultado.length).toBe(2);
        expect(resultado.find(p => p.id === 2)).toBeUndefined();
    });
});