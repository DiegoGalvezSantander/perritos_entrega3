import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Footer from '../components/Footer';

function renderFooter() {
    return render(
        <BrowserRouter>
            <Footer />
        </BrowserRouter>
    );
}

describe('Renderizado - Footer', () => {
    afterEach(cleanup);

    it('muestra el nombre de la tienda', () => {
        renderFooter();
        expect(screen.getAllByText(/TiendaDeMascotas/i).length).toBeGreaterThan(0);
    });
    it('muestra el link de Productos', () => {
        renderFooter();
        expect(screen.getByText('Productos')).toBeTruthy();
    });
    it('muestra el link de Carrito', () => {
        renderFooter();
        expect(screen.getByText('Carrito')).toBeTruthy();
    });
    it('muestra el copyright', () => {
        renderFooter();
        expect(screen.getByText(/Todos los derechos reservados/i)).toBeTruthy();
    });
});