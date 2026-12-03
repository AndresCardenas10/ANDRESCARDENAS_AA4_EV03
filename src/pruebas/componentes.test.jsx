/**
 * Pruebas unitarias de componentes de interfaz.
 * Se verifica que cada componente dibuje lo que corresponde y reaccione
 * a la interaccion del usuario.
 */
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Boton from '../componentes/ui/Boton';
import Campo from '../componentes/ui/Campo';
import Alerta from '../componentes/ui/Alerta';
import EtiquetaEstado from '../componentes/comunes/EtiquetaEstado';
import TablaCitas from '../componentes/dominio/TablaCitas';

describe('Boton', () => {
  it('muestra el texto y responde al clic', async () => {
    const alHacerClic = vi.fn();
    render(<Boton onClick={alHacerClic}>Reservar cita</Boton>);
    await userEvent.click(screen.getByRole('button', { name: 'Reservar cita' }));
    expect(alHacerClic).toHaveBeenCalledTimes(1);
  });

  it('queda deshabilitado mientras esta cargando, para evitar envios dobles', async () => {
    const alHacerClic = vi.fn();
    render(<Boton cargando onClick={alHacerClic}>Guardar</Boton>);
    const boton = screen.getByRole('button');
    expect(boton).toBeDisabled();
    expect(boton).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(boton);
    expect(alHacerClic).not.toHaveBeenCalled();
  });

  it('aplica la clase de la variante indicada', () => {
    render(<Boton variante="peligro">Cancelar</Boton>);
    expect(screen.getByRole('button')).toHaveClass('boton--peligro');
  });
});

describe('Campo', () => {
  it('asocia la etiqueta con el control', () => {
    render(<Campo etiqueta="Correo electronico" nombre="correo" valor="" alCambiar={() => {}} />);
    expect(screen.getByLabelText(/Correo electronico/)).toBeInTheDocument();
  });

  it('muestra el mensaje de error y marca el campo como invalido', () => {
    render(<Campo etiqueta="Correo" nombre="correo" valor="" alCambiar={() => {}} error="El correo no tiene un formato valido." />);
    expect(screen.getByRole('alert')).toHaveTextContent('formato valido');
    expect(screen.getByLabelText('Correo')).toHaveAttribute('aria-invalid', 'true');
  });

  it('informa cada cambio al componente que lo usa', async () => {
    const alCambiar = vi.fn();
    render(<Campo etiqueta="Nombre" nombre="nombre" valor="" alCambiar={alCambiar} />);
    await userEvent.type(screen.getByLabelText('Nombre'), 'Ana');
    expect(alCambiar).toHaveBeenCalledTimes(3);
  });
});

describe('Alerta', () => {
  it('no dibuja nada cuando no hay mensaje', () => {
    const { container } = render(<Alerta tipo="error">{''}</Alerta>);
    expect(container).toBeEmptyDOMElement();
  });

  it('anuncia el error a los lectores de pantalla', () => {
    render(<Alerta tipo="error">No se pudo conectar</Alerta>);
    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo conectar');
  });
});

describe('EtiquetaEstado', () => {
  it('muestra el estado con su clase de color', () => {
    render(<EtiquetaEstado estado="confirmada" />);
    const etiqueta = screen.getByText('confirmada');
    expect(etiqueta).toHaveClass('etiqueta--confirmada');
  });

  it('indica "Sin pago" cuando el estado viene vacio', () => {
    render(<EtiquetaEstado estado={null} />);
    expect(screen.getByText('Sin pago')).toBeInTheDocument();
  });
});

describe('TablaCitas', () => {
  const cita = {
    id: 1, nombreServicio: 'Combo Premium', nombreBarbero: 'Carlos Barbero',
    fechaHora: '2027-01-15 10:00:00', precio: 40000, estado: 'confirmada', estadoPago: null,
  };

  it('muestra los datos de la cita', () => {
    render(<TablaCitas citas={[cita]} />);
    expect(screen.getByText('Combo Premium')).toBeInTheDocument();
    expect(screen.getByText('Carlos Barbero')).toBeInTheDocument();
  });

  it('permite cancelar una cita confirmada y avisa cual', async () => {
    const alCancelar = vi.fn();
    render(<TablaCitas citas={[cita]} alCancelar={alCancelar} />);
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(alCancelar).toHaveBeenCalledWith(cita);
  });

  it('no ofrece cancelar una cita ya completada', () => {
    render(<TablaCitas citas={[{ ...cita, estado: 'completada' }]} alCancelar={() => {}} />);
    expect(screen.queryByRole('button', { name: 'Cancelar' })).not.toBeInTheDocument();
  });

  it('ofrece pagar solo cuando la cita aun no tiene pago', () => {
    render(<TablaCitas citas={[cita]} alPagar={() => {}} />);
    expect(screen.getByRole('button', { name: 'Pagar' })).toBeInTheDocument();
  });
});
