# SGB – Front-end en React

**Evidencia:** GA7-220501096-AA4-EV03 – Componente front-end del proyecto formativo
**Proyecto formativo:** SGB – Sistema de Gestión para Barbería
**Aprendiz:** Andrés Felipe Cárdenas Arroyo · **Ficha:** 3186668
**Programa:** Tecnología en Análisis y Desarrollo de Software (SENA)
**Instructor:** Juan Camilo Pabon Bohorquez

Front-end construido con **React** que consume la **API REST del SGB** desarrollada en la
evidencia GA7-220501096-AA5-EV04. Los componentes utilizados y su justificación están
documentados en la evidencia **GA7-220501096-AA4-EV02**.

## Repositorios

| Parte | Repositorio |
|---|---|
| Front-end (este proyecto) | https://github.com/AndresCardenas10/ANDRESCARDENAS_AA4_EV03 |
| Back-end (API REST) | https://github.com/AndresCardenas10/ANDRESCARDENAS_AA5_EV04 |

## Tecnologías

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19 | Librería de interfaz basada en componentes |
| Vite | 8 | Servidor de desarrollo y empaquetado para producción |
| React Router DOM | 7 | Enrutado del lado del cliente y rutas protegidas por rol |
| Radix UI | 1.x / 2.x | Primitivas accesibles: Dialog, Select, Tabs, Toast, Label |
| lucide-react | 1.x | Iconografía |
| Fontsource | — | Tipografías Bebas Neue, DM Serif Display y DM Sans empaquetadas |
| Fetch API | nativa | Comunicación con la API REST |

Se usa **una sola familia de componentes (Radix UI)** para no mezclar librerías.
Sobre esas primitivas se construyeron los componentes propios de la aplicación,
con la identidad visual definida en la evidencia GA6-220501096-AA3-EV03.

## Requisitos

- Node.js 20 o superior
- La API del SGB corriendo en `http://localhost:3000`
  (repositorio `ANDRESCARDENAS_AA5_EV04`, con XAMPP/MySQL en el puerto 3307)

## Instalación y ejecución

```bash
npm install
npm run dev
```

La aplicación queda en **http://localhost:5173**.

En desarrollo no hace falta configurar nada más: Vite reenvía todas las peticiones
`/api` al backend en el puerto 3000 (ver `vite.config.js`), por lo que el navegador
considera que front y back están en el mismo origen y **no se requiere CORS**.

### Otros comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente lo que generó `build` |
| `npm run lint` | Revisa el código con oxlint |

## Estructura del proyecto

```
src/
├── main.jsx                  Punto de entrada: monta App y los proveedores
├── App.jsx                   Mapa de rutas (React Router)
├── lib/
│   ├── api.js                Único punto de contacto con la API REST
│   └── formato.js            Formato de pesos, fechas e iniciales
├── contexto/
│   ├── ContextoAutenticacion.jsx   Sesión (token JWT y usuario)
│   └── ContextoAvisos.jsx          Avisos emergentes (Radix Toast)
├── componentes/
│   ├── ui/                   Componentes base: Boton, Campo, Selector, Tarjeta,
│   │                         Modal, Alerta, Cargando, Pestanas
│   ├── layout/               BarraNavegacion, PieDePagina, LayoutPublico,
│   │                         LayoutPanel, BarraLateral, BarraSuperior
│   ├── comunes/              RutaProtegida, TarjetaIndicador, EtiquetaEstado,
│   │                         EstadoVacio
│   └── dominio/              TarjetaServicio, FormularioInicioSesion,
│                             FormularioRegistro, FormularioRecuperacion,
│                             FormularioReserva, FormularioPago,
│                             FormularioPerfil, FormularioContrasena,
│                             TablaCitas, ListaNotificaciones
├── paginas/                  Páginas públicas y panel del cliente
└── styles/                   variables.css (tokens), global.css, layout.css, paginas.css
```

## Funcionalidades implementadas

| Pantalla | Requerimientos |
|---|---|
| Portada con catálogo de servicios | RF03 |
| Registro de cliente | RNF04, RNF09 |
| Inicio de sesión con JWT | RNF04, RNF10, RNF11 |
| Recuperación de contraseña en dos pasos | RNF08 |
| Resumen del cliente | RF02 (vista del cliente), RF07 |
| Reserva de cita con horas disponibles reales | RF03, RF09 |
| Reprogramación de cita | RF10 |
| Cancelación de cita | RF05 |
| Registro de pago en efectivo o transferencia | RF04 |
| Historial de pagos | RF04 |
| Notificaciones | RF01, RF05, RF08 |
| Perfil y cambio de contraseña | RNF04, RNF11 |

El alcance de esta evidencia es el **rol Cliente**. Los paneles de barbero y
administrador se construyen sobre los mismos componentes en las evidencias siguientes.

## Despliegue en producción (GA8)

Al publicar el front-end en Netlify (o similar) deja de existir el proxy de Vite,
por lo que hay que hacer dos cosas:

1. Definir la variable de entorno del front-end:

   ```
   VITE_API_URL=https://<su-api>.onrender.com/api
   ```

2. Habilitar CORS en el backend (`src/app.js` del repositorio de la API):

   ```bash
   npm install cors
   ```

   ```js
   import cors from 'cors';
   app.use(cors({ origin: process.env.URL_FRONTEND || '*' }));
   ```

## Datos de prueba

Los usuarios dependen de la base de datos `sgb` del backend. Con los datos de
demostración del repositorio de la API se puede entrar con el usuario de rol
**Cliente**; el panel solo está habilitado para ese rol (RNF10).
