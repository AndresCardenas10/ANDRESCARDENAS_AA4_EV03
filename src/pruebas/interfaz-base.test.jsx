/**
 * Pruebas de componentes base de la interfaz (ui, comunes y layout).
 * Evidencia GA11: ajuste tecnico ACC-01 (aumentar la cobertura de pruebas del front-end).
 */
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Bell } from 'lucide-react';
import Modal from '../componentes/ui/Modal';
import Pestanas from '../componentes/ui/Pestanas';
import Selector from '../componentes/ui/Selector';
import Tarjeta from '../componentes/ui/Tarjeta';
import Cargando from '../componentes/ui/Cargando';
import EstadoVacio from '../componentes/comunes/EstadoVacio';
import TarjetaIndicador from '../componentes/comunes/TarjetaIndicador';
import LimiteDeError from '../componentes/comunes/LimiteDeError';
import RutaProtegida from '../componentes/comunes/RutaProtegida';
import TarjetaServicio from '../componentes/dominio/TarjetaServicio';
import ListaNotificaciones from '../componentes/dominio/ListaNotificaciones';
import BarraSuperior from '../componentes/layout/BarraSuperior';
import PieDePagina from '../componentes/layout/PieDePagina';

const estadoSesion = { usuario: null, cargando: false };
vi.mock('../contexto/ContextoAutenticacion', () => ({
  useAutenticacion: () => estadoSesion,
}));

describe('Modal', () => {
  it('muestra titulo, descripcion, contenido y acciones cuando esta abierto', () => {
    render(
      <Modal abierto alCambiar={() => {}} titulo="Cancelar cita" descripcion="Esta accion no se puede deshacer" acciones={<button>Confirmar</button>}>
        <p>Contenido del modal</p>
      </Modal>
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Cancelar cita')).toBeInTheDocument();
    expect(screen.getByText('Esta accion no se puede deshacer')).toBeInTheDocument();
    expect(screen.getByText('Contenido del modal')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Confirmar' })).toBeInTheDocument();
  });

  it('no dibuja nada cuando esta cerrado', () => {
    render(<Modal abierto={false} alCambiar={() => {}} titulo="Oculto" descripcion="x" />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('avisa que debe cerrarse al pulsar el boton Cerrar', async () => {
    const alCambiar = vi.fn();
    render(<Modal abierto alCambiar={alCambiar} titulo="Titulo" descripcion="Descripcion" />);
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    expect(alCambiar).toHaveBeenCalledWith(false);
  });
});

describe('Pestanas', () => {
  const pestanas = [
    { valor: 'datos', titulo: 'Mis datos', contenido: <p>Formulario de datos</p> },
    { valor: 'clave', titulo: 'Contrasena', contenido: <p>Formulario de clave</p> },
  ];

  it('abre la primera pestana por defecto', () => {
    render(<Pestanas pestanas={pestanas} />);
    expect(screen.getByText('Formulario de datos')).toBeInTheDocument();
    expect(screen.queryByText('Formulario de clave')).not.toBeInTheDocument();
  });

  it('cambia de contenido al elegir otra pestana', async () => {
    render(<Pestanas pestanas={pestanas} />);
    await userEvent.click(screen.getByRole('tab', { name: 'Contrasena' }));
    expect(screen.getByText('Formulario de clave')).toBeInTheDocument();
  });

  it('respeta la pestana inicial indicada', () => {
    render(<Pestanas valorInicial="clave" pestanas={pestanas} />);
    expect(screen.getByText('Formulario de clave')).toBeInTheDocument();
  });
});

describe('Selector', () => {
  const opciones = [{ valor: 1, texto: 'Corte clasico' }, { valor: 2, texto: 'Barba' }];

  it('muestra el marcador cuando no hay valor elegido', () => {
    render(<Selector opciones={opciones} marcador="Elija un servicio" etiquetaAccesible="Servicio" alCambiar={() => {}} />);
    expect(screen.getByRole('combobox', { name: 'Servicio' })).toHaveTextContent('Elija un servicio');
  });

  it('queda deshabilitado cuando se indica', () => {
    render(<Selector opciones={opciones} etiquetaAccesible="Servicio" disabled alCambiar={() => {}} />);
    expect(screen.getByRole('combobox', { name: 'Servicio' })).toBeDisabled();
  });
});

describe('Tarjeta', () => {
  it('muestra titulo, subtitulo, acciones y contenido', () => {
    render(<Tarjeta titulo="Resumen" subtitulo="Ultimos 30 dias" acciones={<button>Ver todo</button>}><p>Cuerpo</p></Tarjeta>);
    expect(screen.getByRole('heading', { name: 'Resumen' })).toBeInTheDocument();
    expect(screen.getByText('Ultimos 30 dias')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver todo' })).toBeInTheDocument();
    expect(screen.getByText('Cuerpo')).toBeInTheDocument();
  });

  it('sin titulo ni acciones no dibuja encabezado', () => {
    const { container } = render(<Tarjeta><p>Solo contenido</p></Tarjeta>);
    expect(container.querySelector('header')).toBeNull();
  });
});

describe('Cargando', () => {
  it('anuncia el estado de espera con texto por defecto y personalizado', () => {
    const { rerender } = render(<Cargando />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...');
    rerender(<Cargando texto="Buscando horas..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Buscando horas...');
  });
});

describe('EstadoVacio', () => {
  it('explica que no hay datos y ofrece la accion siguiente', () => {
    render(<EstadoVacio titulo="Sin citas" texto="Aun no tiene citas." accion={<button>Reservar</button>} icono={Bell} />);
    expect(screen.getByRole('heading', { name: 'Sin citas' })).toBeInTheDocument();
    expect(screen.getByText('Aun no tiene citas.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reservar' })).toBeInTheDocument();
  });
});

describe('TarjetaIndicador', () => {
  it('muestra la cifra destacada con su pie', () => {
    render(<TarjetaIndicador titulo="Proximas citas" valor="3" pie="esta semana" icono={Bell} />);
    expect(screen.getByText('Proximas citas')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('esta semana')).toBeInTheDocument();
  });
});

describe('TarjetaServicio', () => {
  it('muestra nombre, categoria, precio en pesos y duracion', () => {
    render(<TarjetaServicio servicio={{ nombre: 'Corte clasico', descripcion: 'Corte a tijera', categoria: 'Cabello', precio: 25000, duracionMin: 30 }} />);
    expect(screen.getByRole('heading', { name: 'Corte clasico' })).toBeInTheDocument();
    expect(screen.getByText('Cabello')).toBeInTheDocument();
    expect(screen.getByText(/25\.000/)).toBeInTheDocument();
    expect(screen.getByText(/30 min/)).toBeInTheDocument();
  });
});

describe('ListaNotificaciones', () => {
  it('muestra el estado vacio cuando no hay avisos', () => {
    render(<ListaNotificaciones notificaciones={[]} />);
    expect(screen.getByText('Sin notificaciones')).toBeInTheDocument();
  });

  it('permite marcar como leida solo las notificaciones nuevas', async () => {
    const alMarcarLeida = vi.fn();
    const notificaciones = [
      { id: 7, mensaje: 'Su cita fue confirmada', leida: false, creadoEn: '2026-12-02 10:00:00' },
      { id: 8, mensaje: 'Pago verificado', leida: true, creadoEn: '2026-12-01 09:00:00' },
    ];
    render(<ListaNotificaciones notificaciones={notificaciones} alMarcarLeida={alMarcarLeida} />);
    expect(screen.getAllByRole('button', { name: 'Marcar leida' })).toHaveLength(1);
    await userEvent.click(screen.getByRole('button', { name: 'Marcar leida' }));
    expect(alMarcarLeida).toHaveBeenCalledWith(7);
  });
});

describe('LimiteDeError', () => {
  function Roto() {
    throw new Error('Fallo de prueba');
  }

  it('muestra el contenido cuando no hay errores', () => {
    render(<LimiteDeError><p>Todo bien</p></LimiteDeError>);
    expect(screen.getByText('Todo bien')).toBeInTheDocument();
  });

  it('captura un error de renderizado y ofrece recargar la pagina', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<LimiteDeError><Roto /></LimiteDeError>);
    expect(screen.getByText('Ocurrio un error inesperado')).toBeInTheDocument();
    expect(screen.getByText('Fallo de prueba')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Recargar la pagina' })).toBeInTheDocument();
  });
});

describe('RutaProtegida (RNF10: acceso segun el rol)', () => {
  function montar(rolesPermitidos) {
    return render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route element={<RutaProtegida rolesPermitidos={rolesPermitidos} />}>
            <Route path="/admin" element={<p>Zona privada</p>} />
          </Route>
          <Route path="/ingresar" element={<p>Pantalla de ingreso</p>} />
          <Route path="/" element={<p>Inicio publico</p>} />
        </Routes>
      </MemoryRouter>
    );
  }

  it('mientras verifica la sesion muestra un indicador de espera', () => {
    Object.assign(estadoSesion, { usuario: null, cargando: true });
    montar(['administrador']);
    expect(screen.getByRole('status')).toHaveTextContent('Verificando sesion...');
  });

  it('sin sesion lleva a la pantalla de ingreso', () => {
    Object.assign(estadoSesion, { usuario: null, cargando: false });
    montar(['administrador']);
    expect(screen.getByText('Pantalla de ingreso')).toBeInTheDocument();
  });

  it('con un rol no autorizado devuelve al inicio', () => {
    Object.assign(estadoSesion, { usuario: { rol: 'cliente' }, cargando: false });
    montar(['administrador']);
    expect(screen.getByText('Inicio publico')).toBeInTheDocument();
  });

  it('con el rol autorizado deja ver la zona privada', () => {
    Object.assign(estadoSesion, { usuario: { rol: 'administrador' }, cargando: false });
    montar(['administrador']);
    expect(screen.getByText('Zona privada')).toBeInTheDocument();
  });
});

describe('BarraSuperior y PieDePagina', () => {
  it('la barra superior muestra el titulo y abre el menu', async () => {
    const alAbrirMenu = vi.fn();
    render(<BarraSuperior titulo="Mis citas" subtitulo="Proximos dias" acciones={<button>Nueva</button>} alAbrirMenu={alAbrirMenu} />);
    expect(screen.getByRole('heading', { name: 'Mis citas' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Abrir menu' }));
    expect(alAbrirMenu).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Nueva' })).toBeInTheDocument();
  });

  it('el pie de pagina enlaza con ingreso, registro y recuperacion', () => {
    render(<MemoryRouter><PieDePagina /></MemoryRouter>);
    expect(screen.getByRole('link', { name: 'Iniciar sesion' })).toHaveAttribute('href', '/ingresar');
    expect(screen.getByRole('link', { name: 'Crear cuenta' })).toHaveAttribute('href', '/registro');
    expect(screen.getByRole('link', { name: 'Recuperar contrasena' })).toHaveAttribute('href', '/recuperar');
  });
});
