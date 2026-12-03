// Configuracion comun de las pruebas unitarias.
// Agrega los comparadores de jest-dom (toBeInTheDocument, toHaveTextContent, etc.)
// y limpia el almacenamiento local entre pruebas para que no se contaminen.
import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
