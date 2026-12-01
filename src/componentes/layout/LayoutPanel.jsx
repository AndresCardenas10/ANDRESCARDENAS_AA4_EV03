/**
 * Componente: LayoutPanel
 * Proposito: estructura comun del panel privado del cliente: barra lateral,
 *            barra superior y area de contenido. Define el titulo de cada
 *            seccion y controla la apertura del menu en pantallas pequenas.
 */
import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bell, CalendarDays, CalendarPlus, CreditCard, LayoutGrid, UserRound } from 'lucide-react';
import BarraLateral from './BarraLateral';
import BarraSuperior from './BarraSuperior';
import { useAutenticacion } from '../../contexto/ContextoAutenticacion';

const GRUPOS = [
  {
    titulo: 'Principal',
    opciones: [
      { a: '/cliente', texto: 'Resumen', icono: LayoutGrid, exacta: true },
      { a: '/cliente/reservar', texto: 'Reservar cita', icono: CalendarPlus },
      { a: '/cliente/citas', texto: 'Mis citas', icono: CalendarDays },
    ],
  },
  {
    titulo: 'Cuenta',
    opciones: [
      { a: '/cliente/pagos', texto: 'Pagos', icono: CreditCard },
      { a: '/cliente/notificaciones', texto: 'Notificaciones', icono: Bell },
      { a: '/cliente/perfil', texto: 'Mi perfil', icono: UserRound },
    ],
  },
];

const TITULOS = {
  '/cliente': ['Mi panel', 'Resumen de su actividad'],
  '/cliente/reservar': ['Reservar cita', 'Agende su proxima visita'],
  '/cliente/citas': ['Mis citas', 'Consulte, reprograme o cancele'],
  '/cliente/pagos': ['Pagos', 'Historial de sus pagos'],
  '/cliente/notificaciones': ['Notificaciones', 'Avisos del sistema'],
  '/cliente/perfil': ['Mi perfil', 'Datos personales y contrasena'],
};

export default function LayoutPanel() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { usuario, cerrarSesion } = useAutenticacion();
  const { pathname } = useLocation();
  const navegar = useNavigate();

  const [titulo, subtitulo] = TITULOS[pathname] || ['Mi panel', ''];

  function salir() {
    cerrarSesion();
    navegar('/');
  }

  return (
    <div className="panel">
      <BarraLateral grupos={GRUPOS} usuario={usuario} alCerrarSesion={salir} abierta={menuAbierto} />
      {menuAbierto && (
        <button type="button" className="panel__velo" aria-label="Cerrar menu" onClick={() => setMenuAbierto(false)} />
      )}
      <div className="panel__contenido">
        <BarraSuperior titulo={titulo} subtitulo={subtitulo} alAbrirMenu={() => setMenuAbierto(true)} />
        <main className="panel__cuerpo" onClick={() => menuAbierto && setMenuAbierto(false)}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
