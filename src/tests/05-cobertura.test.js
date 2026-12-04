import { filtrarProductos } from '../utils/productos';

describe('Filtros - filtrarProductos', () => {
    const productos = [
        { nombre: 'Rascador Premium', categoria: 'Juguetes' },
        { nombre: 'Cerdito Oink', categoria: 'Juguetes' },
        { nombre: 'Arnés Gato', categoria: 'Accesorios' }
    ];

    it('filtra por nombre case-insensitive', () => {
        expect(filtrarProductos(productos, { busqueda: 'RASCADOR' }).length).toBe(1);
    });
    it('filtra por categoría', () => {
        expect(filtrarProductos(productos, { categoria: 'Juguetes' }).length).toBe(2);
    });
    it('sin filtros retorna todos los productos', () => {
        expect(filtrarProductos(productos).length).toBe(3);
    });
    it('retorna vacío si no hay coincidencias', () => {
        expect(filtrarProductos(productos, { busqueda: 'zzzz' }).length).toBe(0);
    });
    it('filtra por nombre + categoría combinados', () => {
        expect(filtrarProductos(productos, { busqueda: 'Rascador', categoria: 'Juguetes' }).length).toBe(1);
    });
});