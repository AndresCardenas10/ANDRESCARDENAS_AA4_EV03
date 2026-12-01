/**
 * Componente: ProveedorAutenticacion (Context API)
 * Proposito: guardar en un solo lugar la sesion del usuario (token JWT y datos)
 *            y ponerla a disposicion de toda la aplicacion con el hook useAutenticacion.
 *            Evita pasar el usuario de componente en componente (prop drilling).
 * Requerimientos: RNF04, RNF10 (acceso segun rol), RNF11.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, borrarToken, configurarSesionExpirada, guardarToken, obtenerToken } from '../lib/api';

const ContextoAutenticacion = createContext(null);

export function ProveedorAutenticacion({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  const cerrarSesion = useCallback(() => {
    borrarToken();
    setUsuario(null);
  }, []);

  // Si cualquier peticion recibe 401, la sesion se cierra automaticamente.
  useEffect(() => {
    configurarSesionExpirada(cerrarSesion);
  }, [cerrarSesion]);

  // Al abrir la aplicacion, si hay token guardado se recupera el perfil.
  useEffect(() => {
    let vigente = true;
    async function recuperarSesion() {
      if (!obtenerToken()) {
        setCargando(false);
        return;
      }
      try {
        const perfil = await api.autenticacion.perfil();
        if (vigente) setUsuario(perfil);
      } catch {
        borrarToken();
      } finally {
        if (vigente) setCargando(false);
      }
    }
    recuperarSesion();
    return () => { vigente = false; };
  }, []);

  const iniciarSesion = useCallback(async (correo, contrasena) => {
    const datos = await api.autenticacion.iniciarSesion(correo, contrasena);
    guardarToken(datos.token);
    setUsuario(datos.usuario);
    return datos.usuario;
  }, []);

  const valor = useMemo(
    () => ({ usuario, cargando, iniciarSesion, cerrarSesion, setUsuario, autenticado: Boolean(usuario) }),
    [usuario, cargando, iniciarSesion, cerrarSesion]
  );

  return <ContextoAutenticacion.Provider value={valor}>{children}</ContextoAutenticacion.Provider>;
}

export function useAutenticacion() {
  const contexto = useContext(ContextoAutenticacion);
  if (!contexto) throw new Error('useAutenticacion debe usarse dentro de ProveedorAutenticacion');
  return contexto;
}
