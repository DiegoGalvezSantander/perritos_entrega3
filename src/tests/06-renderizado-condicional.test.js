import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductoCard from '../components/ProductoCard';
import { CarritoProvider } from '../context/CarritoContext';

const producto = {
    id: 1,
    nombre: 'Rascador Premium',
    precio: 39990,
    imagen: 'IMG/ProductosGato/SuperRascadorGato.png'
};

function renderCard() {
    return render(
        <BrowserRouter>
            <CarritoProvider>
                <ProductoCard producto={producto} />
            </CarritoProvider>
        </BrowserRouter>
    );
}

function buscarPrecio(numero) {
    return screen.getByText((content, element) => {
        if (element.tagName !== 'P') return false;
        const limpio = element.textContent.replace(/[^0-9]/g, '');
        return limpio.includes(String(numero));
    });
}

describe('Renderizado - ProductoCard', () => {
    beforeEach(() => localStorage.clear());
    afterEach(cleanup);

    it('renderiza el nombre del producto', () => {
        renderCard();
        expect(screen.getByText('Rascador Premium')).toBeTruthy();
    });
    it('renderiza el precio formateado', () => {
        renderCard();
        expect(buscarPrecio(39990)).toBeTruthy();
    });
    it('renderiza el botón "Añadir al carrito"', () => {
        renderCard();
        expect(screen.getByText(/Añadir al carrito/i)).toBeTruthy();
    });
    it('renderiza la imagen con el alt correcto', () => {
        renderCard();
        expect(screen.getByAltText('Rascador Premium')).toBeTruthy();
    });
    it('no lanza error al hacer click en "Añadir al carrito"', () => {
        renderCard();
        const btn = screen.getByText(/Añadir al carrito/i);
        expect(() => fireEvent.click(btn)).not.toThrow();
    });
});