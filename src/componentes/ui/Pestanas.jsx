/**
 * Componente: Pestanas
 * Proposito: navegacion por pestanas accesible sobre Tabs de Radix UI.
 *            Se usa en "Mi perfil" para separar los datos personales del
 *            cambio de contrasena sin cargar otra pagina.
 */
import * as Tabs from '@radix-ui/react-tabs';

export default function Pestanas({ valorInicial, pestanas = [] }) {
  return (
    <Tabs.Root defaultValue={valorInicial || pestanas[0]?.valor}>
      <Tabs.List className="pestanas__lista">
        {pestanas.map((pestana) => (
          <Tabs.Trigger key={pestana.valor} value={pestana.valor} className="pestanas__disparador">
            {pestana.titulo}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {pestanas.map((pestana) => (
        <Tabs.Content key={pestana.valor} value={pestana.valor}>
          {pestana.contenido}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
