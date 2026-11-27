# M10.2. JSX con React — Proyecto de Demostración para el Aula

**Autor:** Jacobo González Hernández · Desarrollo de Interfaces (2º DAM)

**Aplicación desplegada:** https://TU-PROYECTO.vercel.app

## Mejoras implementadas en este sprint

- **Ticket 01:** selector de tema claro/oscuro en la cabecera y pie de página con nombre, módulo y año dinámico.
- **Ticket 02:** campo de alumno controlado con validación en tiempo real (error con `role="alert"` y saludo personalizado).
- **Ticket 03:** calculadora fiscal con IVA 21/10/4 %, descuento 0–50 % y desglose completo a 2 decimales.
- **Ticket 04:** corregida la "trampa del 0", botón "Marcar todas como leídas" y mensaje de estado vacío.
- **Ticket 05:** control de módulos duplicados, buscador por nombre o código y contador "Mostrando X de Y módulos".
- **Ticket 06:** historial de los últimos 5 eventos, botón para limpiarlo y 3 payloads XSS de prueba.
- **Ticket 07:** buscador de expedientes combinable con el filtro de aprobados, ordenación y estado vacío.
- **Ticket 08:** expedientes en estado y formulario controlado de alta (nombre, nota y módulos).
- **Ticket 09:** componente reutilizable `ResumenKPIs` (total, nota media y % de aprobados).
- **Ticket 10:** persistencia en `localStorage`, botón para restablecer los datos iniciales y build limpio.

Proyecto educativo en **React 18 + Vite** diseñado para explicar paso a paso todas las características de **JSX (JavaScript XML)** directamente desde Visual Studio Code.

## Puesta en marcha rápida (3 pasos)

1. Abre esta carpeta en **Visual Studio Code**.
2. Abre una terminal integrada (`Ctrl + ñ` o `Ctrl + \``) y ejecuta:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Se abrirá automáticamente en `http://localhost:5173`.

## Guion sugerido para la exposición en clase

Cada pestaña de la aplicación corresponde a un archivo numerado dentro de `src/components/`, con comentarios guiados (`[CLAVE EXPOSICIÓN]`):

1. `01_SintaxisYFragmentos.jsx` — Nodo raíz único, Fragmentos (`<>...</>`), cierre obligatorio, `className`, `htmlFor` y componentes en Mayúscula.
2. `02_ExpresionesYEstilos.jsx` — Llaves `{ }` (expresiones vs. sentencias), estilos en línea `style={{ }}` en `camelCase` y valores ignorados por React.
3. `03_RenderizadoCondicional.jsx` — *Early return*, operador ternario (`? :`), operador `&&` y demostración en vivo de la **trampa del `0`**.
4. `04_ListasYKeys.jsx` — Transformación de arrays con `.map()` y la importancia real de la prop `key` en el algoritmo de reconciliación.
5. `05_EventosYSeguridadXSS.jsx` — Eventos `onClick={fn}` vs. `onClick={() => fn(arg)}` y demostración práctica de protección automática contra **XSS**.
6. `06_DemoIntegradora.jsx` — Ejemplo completo integrando todas las reglas de JSX en un mini-panel de módulos.
