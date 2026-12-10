# AGENTS.md — Banco Universitario (Parcial II)

## Resumen del Proyecto

Aplicación web frontend para el **Banco Universitario**, desarrollada con **React + Vite + React-Bootstrap**.

- **Alcance actual (Entrega 2 / Parcial II):** Exclusivamente el **Sitio Web Institucional Público** y su diseño *responsive* (*mobile-first*). Es **100 % estático** (sin consumo de API REST, sin `.env`, sin `axios`, sin `jsPDF`). Debe enlazar hacia las vistas estáticas de inicio de sesión y registro.
- **Fuera de alcance (Diferido a Entrega 3 / Parcial III):** Carpetas `src/pages/banca/`, `src/services/`, `src/utils/`, componentes privados (`NavbarBanca.jsx`, `RutaPrivada.jsx`), vistas de Banca en Línea (`Dashboard`, `Transferencias`, `Contactos`, `Perfil`, `RecuperarClave`) y consumo de API REST. **NO crear esas carpetas ni implementar llamadas a API en esta entrega.**
- **Compatibilidad agnóstica:** Reglas válidas para Antigravity, OpenCode, Cursor o cualquier agente de código.

---

## Stack Tecnológico y Comandos

- **Framework:** React (Vite) + `react-router-dom`
- **UI y Estilos:** `react-bootstrap`, `bootstrap` + estilos personalizados en `src/assets/estilosGlobales.css`
- **Tipografía oficial:** `Montserrat Alternates` (`src/assets/fonts/Montserrat_Alternates_Regular.ttf`)
- **Servidor de desarrollo:** `npm run dev`
- **Verificación de compilación:** `npm run build`

---

## Rutas y Vistas de la Entrega 2

Todas las rutas van envueltas en `LayoutInstitucional.jsx` (`<NavbarPublica />` + `<main className="portal-institucional">` + `<Footer />`) junto con `ScrollToTop` en `src/App.jsx` para iniciar siempre arriba al cambiar de vista:

- `/` → `Inicio.jsx` *(Hero, 6 accesos rápidos, 4 beneficios, sección "Conoce más del banco")*
- `/servicios` → `Servicios.jsx` *(catálogo completo de los 5 servicios oficiales)*
- `/nosotros` → `Nosotros.jsx` *(reseña de 5 años en el mercado, Misión, Visión y 5 Objetivos)*
- `/contacto` → `Contacto.jsx` *(dirección, teléfono, fax, correo y redes sociales)*
- `/login` → `Login.jsx` *(maqueta visual estática, sin conexión a API ni JWT)*
- `/registro` → `Registro.jsx` *(maqueta visual estática, sin conexión a API ni JWT)*

---

## Convenciones Estrictas de Código

### Nomenclatura e Idioma
- **Archivos y componentes:** `PascalCase` estricto (ej. `Inicio.jsx`, `Servicios.jsx`, `Nosotros.jsx`, `Contacto.jsx`, `Login.jsx`, `Registro.jsx`, `NavbarPublica.jsx`, `BotonInteractivo.jsx`, `Footer.jsx`, `LayoutInstitucional.jsx`). La coincidencia exacta de mayúsculas y minúsculas en los `import` es obligatoria por compatibilidad Windows/Linux en Git.
- **Variables, props y funciones:** `camelCase` estricto en español (ej. `listaBeneficios`, `accesosRapidos`, `listaServicios`, `menuAbierto`, `manejarClicBoton`).
- **Textos visibles de la UI:** Siempre en español, respetando textualmente la información oficial del banco (reseña de 5 años en el mercado, Misión, Visión, 5 Objetivos, 5 Servicios completos y contacto detallados en `.agents/skills/sitio-institucional-responsive/SKILL.md`).

### Modularidad y Navegación
- Dividir la UI en componentes reutilizables (`NavbarPublica`, `BotonInteractivo`, `TarjetaAccesoRapido`, `TarjetaBeneficio`, `TarjetaInstitucional`, `TarjetaServicio`, `Footer`) alimentados desde arreglos/objetos de datos en lugar de duplicar bloques JSX.
- En `NavbarPublica.jsx`, al tocar un enlace en móvil (`360px–768px`), el menú hamburguesa debe cerrarse automáticamente.

### Aislamiento CSS y Diseño Responsive (Mobile-First)
- Envolver todas las vistas institucionales dentro de `<div className="portal-institucional">` mediante `LayoutInstitucional.jsx`.
- Prefijar todas las clases del portal público con `.portal-` bajo `.portal-institucional` en `src/assets/estilosGlobales.css` (sin modificar etiquetas globales como `body`, `table`, `button` sin clase) para evitar conflictos con el Parcial III.
- **Identidad visual oficial (Manual de Marca + Estados UI):**
  - Verde Petróleo Primario: `#085f63` *(variante oscura para hover/sombras: `#064a4d` / `#083F44`)*
  - Turquesa Secundario / Acento: `#49beb7`
  - Fondo Base Oficial: `#FFFFFF` *(y gris suave de contraste entre secciones: `#F4F6F8`)*
  - Botón Secundario Gris: `#E2E8F0` (`#CBD5E0` en `:hover`) con texto `#085f63`
- Prohibido usar el botón azul genérico de Bootstrap (`btn-primary`); usar siempre `BotonInteractivo.jsx`.

---

## Límites Estrictos (NUNCA HACER)

- **NUNCA** conectar `Inicio.jsx`, `Servicios.jsx`, `Nosotros.jsx`, `Contacto.jsx`, `Login.jsx`, `Registro.jsx` ni ningún componente a APIs REST, `fetch()`, `axios` o bases de datos.
- **NUNCA** crear `.env`, `src/pages/banca/`, `src/services/`, `src/utils/`, `NavbarBanca.jsx` ni `RutaPrivada.jsx` durante el Parcial II.
- **NUNCA** instalar nuevos paquetes `npm` (`axios`, `jspdf`, etc.) sin aprobación explícita del usuario.
- **NUNCA** usar anchos fijos en píxeles (ej. `width: 400px`) en tarjetas o contenedores, ni dejar desbordamiento horizontal (`overflow-x`) en pantallas móviles de `360px`.
- **Planificar primero:** Antes de escribir código, inspeccionar los archivos existentes, hacer preguntas breves si algo es ambiguo y presentar un plan conciso paso a paso.
