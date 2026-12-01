/**
 * Archivo: main.jsx
 * Proposito: punto de entrada del front-end. Monta la aplicacion en el DOM y
 *            la envuelve con los proveedores que necesita: enrutador, sesion
 *            y avisos emergentes.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ProveedorAutenticacion } from './contexto/ContextoAutenticacion';
import { ProveedorAvisos } from './contexto/ContextoAvisos';
import LimiteDeError from './componentes/comunes/LimiteDeError';
// Tipografias de la identidad del SGB, instaladas como paquetes npm:
// asi la aplicacion no depende de una CDN externa y funciona sin internet.
import '@fontsource/bebas-neue/400.css';
import '@fontsource/dm-serif-display/400.css';
import '@fontsource/dm-serif-display/400-italic.css';
import '@fontsource/dm-sans/300.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/paginas.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LimiteDeError>
      <BrowserRouter>
        <ProveedorAutenticacion>
          <ProveedorAvisos>
            <App />
          </ProveedorAvisos>
        </ProveedorAutenticacion>
      </BrowserRouter>
    </LimiteDeError>
  </StrictMode>
);
