/**
 * Componente: ProveedorAvisos (Context API + Radix Toast)
 * Proposito: mostrar mensajes emergentes de exito o error desde cualquier
 *            pantalla con una sola llamada: avisar('Cita agendada', 'exito').
 * Requerimiento: RNF09 (mensajes de error claros), RNF01 (interfaz intuitiva).
 */
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import * as Toast from '@radix-ui/react-toast';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';

const ContextoAvisos = createContext(null);
const ICONOS = { exito: CheckCircle2, error: XCircle, info: Info };

export function ProveedorAvisos({ children }) {
  const [avisos, setAvisos] = useState([]);

  const avisar = useCallback((mensaje, tipo = 'info') => {
    setAvisos((anteriores) => [...anteriores, { id: Date.now() + Math.random(), mensaje, tipo }]);
  }, []);

  const cerrar = useCallback((id) => {
    setAvisos((anteriores) => anteriores.filter((aviso) => aviso.id !== id));
  }, []);

  const valor = useMemo(() => ({ avisar }), [avisar]);

  return (
    <ContextoAvisos.Provider value={valor}>
      <Toast.Provider swipeDirection="right" duration={4500}>
        {children}
        {avisos.map((aviso) => {
          const Icono = ICONOS[aviso.tipo] || Info;
          return (
            <Toast.Root
              key={aviso.id}
              className={`aviso aviso--${aviso.tipo}`}
              onOpenChange={(abierto) => { if (!abierto) cerrar(aviso.id); }}
            >
              <Icono size={20} aria-hidden="true" />
              <Toast.Title className="aviso__titulo">{aviso.mensaje}</Toast.Title>
              <Toast.Close className="aviso__cerrar" aria-label="Cerrar aviso">
                <X size={16} />
              </Toast.Close>
            </Toast.Root>
          );
        })}
        <Toast.Viewport className="avisos" />
      </Toast.Provider>
    </ContextoAvisos.Provider>
  );
}

export function useAvisos() {
  const contexto = useContext(ContextoAvisos);
  if (!contexto) throw new Error('useAvisos debe usarse dentro de ProveedorAvisos');
  return contexto;
}
