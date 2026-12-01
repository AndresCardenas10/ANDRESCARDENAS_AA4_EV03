/**
 * Componente: RutaProtegida
 * Proposito: envolver las rutas privadas. Si no hay sesion lleva al inicio de
 *            sesion, y si el rol del usuario no esta autorizado lo devuelve a
 *            su propia zona. Asi la restriccion por rol se escribe una sola vez.
 * Requerimiento: RNF10 (restringir el acceso segun el rol del usuario).
 */
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAutenticacion } from '../../contexto/ContextoAutenticacion';
import Cargando from '../ui/Cargando';

export default function RutaProtegida({ rolesPermitidos }) {
  const { usuario, cargando } = useAutenticacion();
  const ubicacion = useLocation();

  if (cargando) return <div className="contenedor" style={{ padding: '3rem 0' }}><Cargando texto="Verificando sesion..." /></div>;
  if (!usuario) return <Navigate to="/ingresar" state={{ desde: ubicacion.pathname }} replace />;
  if (rolesPermitidos && !rolesPermitidos.includes(usuario.rol)) return <Navigate to="/" replace />;

  return <Outlet />;
}
