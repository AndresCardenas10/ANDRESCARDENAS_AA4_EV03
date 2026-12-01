/**
 * Pagina: PanelPerfil
 * Proposito: reunir en una sola pantalla, mediante pestanas, la edicion de los
 *            datos personales y el cambio de contrasena.
 */
import Tarjeta from '../../componentes/ui/Tarjeta';
import Pestanas from '../../componentes/ui/Pestanas';
import FormularioPerfil from '../../componentes/dominio/FormularioPerfil';
import FormularioContrasena from '../../componentes/dominio/FormularioContrasena';

export default function PanelPerfil() {
  return (
    <Tarjeta titulo="Mi perfil" subtitulo="Actualice sus datos o cambie su contrasena.">
      <Pestanas
        pestanas={[
          { valor: 'datos', titulo: 'Datos personales', contenido: <FormularioPerfil /> },
          { valor: 'contrasena', titulo: 'Contrasena', contenido: <FormularioContrasena /> },
        ]}
      />
    </Tarjeta>
  );
}
