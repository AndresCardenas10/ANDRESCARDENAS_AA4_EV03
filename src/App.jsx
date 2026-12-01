/**
 * Componente: App
 * Proposito: definir el mapa de rutas de la aplicacion con React Router.
 *            Las rutas publicas usan LayoutPublico y las privadas pasan primero
 *            por RutaProtegida, que exige sesion y el rol Cliente.
 */
import { Route, Routes } from 'react-router-dom';
import LayoutPublico from './componentes/layout/LayoutPublico';
import LayoutPanel from './componentes/layout/LayoutPanel';
import RutaProtegida from './componentes/comunes/RutaProtegida';
import PaginaInicio from './paginas/PaginaInicio';
import PaginaInicioSesion from './paginas/PaginaInicioSesion';
import PaginaRegistro from './paginas/PaginaRegistro';
import PaginaRecuperar from './paginas/PaginaRecuperar';
import PaginaNoEncontrada from './paginas/PaginaNoEncontrada';
import PanelResumen from './paginas/cliente/PanelResumen';
import PanelReservar from './paginas/cliente/PanelReservar';
import PanelCitas from './paginas/cliente/PanelCitas';
import PanelPagos from './paginas/cliente/PanelPagos';
import PanelNotificaciones from './paginas/cliente/PanelNotificaciones';
import PanelPerfil from './paginas/cliente/PanelPerfil';

export default function App() {
  return (
    <Routes>
      {/* Zona publica */}
      <Route element={<LayoutPublico />}>
        <Route path="/" element={<PaginaInicio />} />
      </Route>
      <Route path="/ingresar" element={<PaginaInicioSesion />} />
      <Route path="/registro" element={<PaginaRegistro />} />
      <Route path="/recuperar" element={<PaginaRecuperar />} />

      {/* Zona privada del cliente (RNF10) */}
      <Route element={<RutaProtegida rolesPermitidos={['Cliente']} />}>
        <Route path="/cliente" element={<LayoutPanel />}>
          <Route index element={<PanelResumen />} />
          <Route path="reservar" element={<PanelReservar />} />
          <Route path="citas" element={<PanelCitas />} />
          <Route path="pagos" element={<PanelPagos />} />
          <Route path="notificaciones" element={<PanelNotificaciones />} />
          <Route path="perfil" element={<PanelPerfil />} />
        </Route>
      </Route>

      <Route path="*" element={<PaginaNoEncontrada />} />
    </Routes>
  );
}
