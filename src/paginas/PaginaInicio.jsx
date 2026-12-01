/**
 * Pagina: PaginaInicio
 * Proposito: pagina publica de presentacion. Muestra el catalogo de servicios
 *            tomado de la API (GET /api/servicios), de modo que los precios
 *            que ve el visitante son siempre los que tiene la base de datos.
 * Requerimiento: RF03.
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Boton from '../componentes/ui/Boton';
import Alerta from '../componentes/ui/Alerta';
import Cargando from '../componentes/ui/Cargando';
import TarjetaServicio from '../componentes/dominio/TarjetaServicio';
import { api } from '../lib/api';

export default function PaginaInicio() {
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let vigente = true;
    api.servicios.listar()
      .then((lista) => { if (vigente) setServicios(lista); })
      .catch((fallo) => { if (vigente) setError(fallo.message); })
      .finally(() => { if (vigente) setCargando(false); });
    return () => { vigente = false; };
  }, []);

  return (
    <>
      <section className="portada">
        <div className="contenedor">
          <p className="portada__etiqueta">Barberia profesional</p>
          <h1 className="portada__titulo">El arte<br />del <em>corte</em><br />perfecto</h1>
          <p className="portada__texto">
            Reserve su cita en linea, elija barbero y horario, y reciba la confirmacion al instante.
            Sin llamadas y sin filas.
          </p>
          <div className="portada__acciones">
            <Link to="/registro"><Boton variante="primario">Reservar cita</Boton></Link>
            <a href="#servicios"><Boton variante="secundario">Ver servicios</Boton></a>
          </div>
          <div className="portada__cifras">
            <div>
              <p className="portada__cifra">{cargando ? '-' : servicios.length}</p>
              <p className="portada__cifra-texto">Servicios</p>
            </div>
            <div>
              <p className="portada__cifra">24/7</p>
              <p className="portada__cifra-texto">Reservas en linea</p>
            </div>
            <div>
              <p className="portada__cifra">1 h</p>
              <p className="portada__cifra-texto">Para confirmar</p>
            </div>
          </div>
        </div>
      </section>

      <section className="seccion" id="servicios">
        <div className="contenedor">
          <h2 className="seccion__titulo">Nuestros servicios</h2>
          <p className="seccion__texto">
            Precios y duraciones actualizados directamente desde el sistema.
          </p>
          <Alerta tipo="error">{error}</Alerta>
          {cargando && <Cargando texto="Cargando servicios..." />}
          {!cargando && !error && (
            <div className="rejilla rejilla--3">
              {servicios.map((servicio) => <TarjetaServicio key={servicio.id} servicio={servicio} />)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
