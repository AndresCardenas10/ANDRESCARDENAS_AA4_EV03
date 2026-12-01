/**
 * Pagina: PanelNotificaciones
 * Proposito: mostrar los avisos generados por el sistema y permitir marcarlos
 *            como leidos, uno por uno o todos a la vez.
 * Requerimientos: RF01, RF05, RF08.
 */
import { useCallback, useEffect, useState } from 'react';
import Tarjeta from '../../componentes/ui/Tarjeta';
import Boton from '../../componentes/ui/Boton';
import Alerta from '../../componentes/ui/Alerta';
import Cargando from '../../componentes/ui/Cargando';
import ListaNotificaciones from '../../componentes/dominio/ListaNotificaciones';
import { api } from '../../lib/api';
import { useAvisos } from '../../contexto/ContextoAvisos';

export default function PanelNotificaciones() {
  const [notificaciones, setNotificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const { avisar } = useAvisos();

  const cargar = useCallback(async () => {
    try {
      setNotificaciones(await api.notificaciones.listar());
      setError('');
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  async function marcarLeida(id) {
    try {
      await api.notificaciones.marcarLeida(id);
      setNotificaciones((previas) => previas.map((n) => (n.id === id ? { ...n, leida: true } : n)));
    } catch (fallo) {
      avisar(fallo.message, 'error');
    }
  }

  async function marcarTodas() {
    try {
      await api.notificaciones.marcarTodas();
      setNotificaciones((previas) => previas.map((n) => ({ ...n, leida: true })));
      avisar('Notificaciones marcadas como leidas.', 'exito');
    } catch (fallo) {
      avisar(fallo.message, 'error');
    }
  }

  const sinLeer = notificaciones.filter((n) => !n.leida).length;

  return (
    <>
      <Alerta tipo="error">{error}</Alerta>
      <Tarjeta
        titulo="Notificaciones"
        subtitulo={sinLeer ? `Tiene ${sinLeer} aviso(s) sin leer.` : 'No tiene avisos sin leer.'}
        acciones={sinLeer > 0 && <Boton variante="secundario" pequeno onClick={marcarTodas}>Marcar todas</Boton>}
      >
        {cargando ? <Cargando /> : <ListaNotificaciones notificaciones={notificaciones} alMarcarLeida={marcarLeida} />}
      </Tarjeta>
    </>
  );
}
