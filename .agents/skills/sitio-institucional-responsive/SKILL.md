---
name: sitio-institucional-responsive
description: Construye y mantiene el Sitio Web Institucional estático y responsive (Parcial II) del Banco Universitario en React + Vite + React-Bootstrap, incluyendo identidad de marca oficial, rutas /, /servicios, /nosotros, /contacto, /login y /registro con ScrollToTop, textos verbatim del banco, modularidad de componentes y aislamiento CSS bajo .portal-institucional.
---

# Skill: Sitio Web Institucional y UI Responsive (Parcial II)

## Objetivo

Implementar el Sitio Web Institucional público del **Banco Universitario** (`Inicio.jsx`, `Servicios.jsx`, `Nosotros.jsx`, `Contacto.jsx` y las maquetas estáticas `Login.jsx` y `Registro.jsx`) con fidelidad visual al manual de marca y prototipo de Figma, aislamiento estricto de CSS, alta modularidad y nomenclatura en español (`camelCase`), manteniéndolo **100 % estático** (sin backend, sin `.env`, sin `axios` ni `jsPDF`).

## Cuándo Usar Esta Skill

- Al crear o modificar vistas públicas en `src/pages/institucional/`.
- Al construir componentes modulares en `src/components/` (`NavbarPublica.jsx`, `BotonInteractivo.jsx`, `Footer.jsx`, `LayoutInstitucional.jsx` y tarjetas reutilizables).
- Al escribir estilos *mobile-first* en `src/assets/estilosGlobales.css`.
- Al auditar el diseño *responsive* (`360px`, `768px`, `1366px`), el cierre del menú hamburguesa en móvil y los imports entre Windows/Linux antes de hacer `push`.

## Flujo Obligatorio (Planificar y Aclarar Primero)

1. **Inspeccionar antes de asumir:** Revisar los archivos existentes y preguntar brevemente si falta algún recurso gráfico, ruta o detalle visual.
2. **Presentar plan breve:** Indicar los archivos exactos a crear o modificar antes de ejecutar cambios.

---

## Sistema Visual Oficial (Manual de Marca + Figma)

### 1. Paleta de Colores y Tipografía
- **Tipografía Primaria Oficial:** `Montserrat Alternates` (`src/assets/fonts/Montserrat_Alternates_Regular.ttf`, cargada mediante `@font-face` en `src/assets/estilosGlobales.css` con respaldo `sans-serif`).
- **Verde Petróleo Primario:** `#085f63` *(RGB: `8, 95, 99` — franja del hero, tarjetas de beneficios, `Footer`, íconos principales y botón primario)*.
- **Verde Petróleo Oscuro (Estados activos / sombra):** `#064a4d` (o `#083F44` para sombras interiores y `:active`).
- **Turquesa Secundario / Acento:** `#49beb7` *(RGB: `73, 190, 183` — icono de marca, hover en enlaces del menú, borde de foto circular y frase destacada `"simple y sin comisión"`)*.
- **Fondo Blanco Oficial:** `#FFFFFF` *(tarjetas, barra de navegación y contenedores principales)*.
- **Fondo Gris Claro de Secciones:** `#F4F6F8` *(contraste sutil detrás de tarjetas blancas)*.
- **Botón Secundario Gris:** `#E2E8F0` (`#CBD5E0` en `:hover`) con texto `#085f63`.
- **Texto oscuro:** `#1A202C`.

### 2. Versiones Oficiales del Logo
- **Primary (`src/assets/logoBanco.png` / `src/assets/logoBancoCuadrado.png`):** Ícono turquesa + barra vertical + texto *"BANCO UNIVERSITARIO"* en `#085f63`.
- **Wordmark Only:** Texto *"BANCO UNIVERSITARIO"*.
- **Icon (`public/favicon.png` y `src/assets/iconoBanco.png`):** Figura geométrica turquesa `#49beb7`.

### 3. Componentes Reutilizables Obligatorios (`src/components/`)
- **`LayoutInstitucional.jsx`**:
  - Envuelve `<NavbarPublica />`, `<main className="flex-grow-1"><Outlet /></main>` y `<Footer />` dentro de `<div className="portal-institucional">`.
- **`BotonInteractivo.jsx`**:
  - Variante `primario` (*"Iniciar Sesión"* / *"Banca en línea"*): fondo `#085f63`, texto `#FFFFFF`, bordes redondeados y sombra interior (`box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.35)`), oscureciendo en `:hover` y `:active`.
  - Variante `secundario` (*"Regístrate"*): fondo `#E2E8F0`, texto `#085f63`, transición a `#CBD5E0` en `:hover`.
  - Accesibilidad táctil en móvil: `min-height: 44px`.
- **`NavbarPublica.jsx`**:
  - Izquierda: logotipo oficial (`logoBanco.png`).
  - Centro/Derecha (`lg+`): enlaces `Inicio` (`/`), `Servicios` (`/servicios`), `Nosotros` (`/nosotros`), `Contacto` (`/contacto`) en `#1A202C` con transición a `#49beb7` en `:hover`, más botones `Iniciar Sesión` (`/login`) y `Regístrate` (`/registro`) con `BotonInteractivo`.
  - Móvil (`< 992px`): menú hamburguesa (`<Navbar.Toggle />` + `<Navbar.Collapse>`) con despliegue vertical y cierre automático al tocar un enlace (`expanded={menuAbierto}`, `onSelect={() => setMenuAbierto(false)}`).
- **`Footer.jsx`**:
  - Fondo `#085f63`, texto blanco, `<Row className="text-center text-md-start">` con tres `<Col md={4} xs={12}>`:
    - **Columna 1:** Logo claro + `"© 2026 Banco Universitario. Todos los derechos reservados."`
    - **Columna 2:** Dirección `"Av. Universidad, Edificio Banco Universitario, piso 12, Caracas, Venezuela."`, Teléfono `"+58 212-555-5555"`, Fax `"+58 212-555-5556"` y Correo `"info@bancouniversitario.com.ve"`.
    - **Columna 3:** Íconos circulares blancos de Instagram, Twitter / X y Facebook (`@bancouniversitariove`).

---

## Secciones de `Inicio.jsx` (Ruta `/` — Integrante 3, `TASK-14` a `TASK-20`)

1. **Hero Banner:**
   - `<Container fluid className="p-0">`.
   - Imagen (`bannerEstudiante.jpg`): `width: 100%; object-fit: cover; max-height: 480px;` (ajustar altura en móvil `360px–768px` para evitar recortes bruscos).
   - Franja inferior `#085f63` con tipografía fluida `clamp(1.2rem, 2.5vw, 2rem)`:
     - Línea 1 (blanco): `"Tu banca universitaria,"`
     - Línea 2 (`#49beb7`): `"simple y sin comisión"`

2. **6 Accesos Rápidos (`accesosRapidos` + `TarjetaAccesoRapido.jsx`):**
   - Grilla: `<Row className="g-3">` con `<Col lg={2} sm={4} xs={6}>` (6 columnas en desktop, 3 en tablet, 2 en móvil).
   - Tarjetas blancas redondeadas con ícono y etiqueta: `Transferencias`, `Depósitos`, `Retiros`, `Matrícula`, `Becas`, `Sucursales`.

3. **4 Tarjetas de Beneficios (`listaBeneficios` + `TarjetaBeneficio.jsx`):**
   - Grilla: `<Row className="g-4">` con `<Col md={6} xs={12}>` (2x2 en desktop, 1 columna apilada en móvil sin que el texto pise la imagen).
   - Estilo: `.portal-tarjeta-primaria` (`#085f63`), `display: flex; align-items: center; justify-content: space-between;`.
   - Foto circular a la derecha: `.portal-imagen-circular` (`aspect-ratio: 1 / 1; border-radius: 50%; object-fit: cover; border: 3px solid #49beb7;`).
   - Textos exactos:
     1. **"Descuentos en tu matrícula y beneficios exclusivos"** — `"Alianzas estratégicas con universidades para becas y prácticas laborales."` (`beneficioBecas.jpg`)
     2. **"Aprende a gestionar tu dinero"** — `"Talleres y capacitaciones gratuitas sobre ahorro, inversión y crédito responsable."` (`beneficioGestion.jpg`)
     3. **"100% libre de comisiones"** — `"Mueve tu dinero entre compañeros sin pagar comisiones adicionales."` (`beneficioComisiones.jpg`)
     4. **"Tu dinero siempre seguro"** — `"Herramientas tecnológicas fáciles y seguras para depósitos y retiros en cualquier momento."` (`beneficioSeguridad.jpg`)

4. **Sección "Conoce más del banco" (`pilaresInstitucionales` + `TarjetaInstitucional.jsx`):**
   - Grilla: `<Row className="g-3">` con `<Col md={4} xs={12}>` y `h-100` en cada tarjeta blanca.
   - Resúmenes:
     - **Misión:** `"Somos una confiable institución financiera comprometida con los estudiantes universitarios"`
     - **Visión:** `"Queremos ser la principal opción financiera para estudiantes universitarios en el país"`
     - **Objetivos:** `"Servicios eficientes, educación financiera, alianzas e innovación"`

---

## Vistas Secundarias y Textos Oficiales Completos

### `Servicios.jsx` (Ruta `/servicios` — Integrante 4, `TASK-21`)
Catálogo detallado y responsive de los 5 servicios oficiales (`listaServicios` + `TarjetaServicio.jsx`):
1. **Transferencias entre estudiantes sin comisión:** El Banco Universitario ofrece un servicio de transferencias entre estudiantes sin costo alguno, con el objetivo de facilitar el intercambio de dinero entre los estudiantes universitarios. Este permite transferir dinero de manera rápida, segura y eficiente, lo que permite a los estudiantes contar con una alternativa más para realizar sus pagos y transacciones.
2. **Depósitos en efectivo:** El Banco Universitario permite a los estudiantes realizar depósitos en efectivo de manera sencilla y cómoda en cualquiera de sus sucursales. Este servicio está disponible las 24 horas del día, los 7 días de la semana, lo que permite a los estudiantes realizar sus depósitos en cualquier momento que lo necesiten.
3. **Retiros en efectivo:** El Banco Universitario también permite a los estudiantes realizar retiros en efectivo de manera rápida y segura. Los estudiantes pueden realizar retiros en cualquiera de las sucursales del banco, con la tranquilidad de que sus fondos están seguros y protegidos.
4. **Pago de matrícula estudiantil:** El Banco Universitario también ofrece un servicio de pago de matrícula estudiantil, que permite a los estudiantes universitarios pagar sus matrículas de manera rápida y sencilla. Este servicio se realiza en línea y está disponible las 24 horas del día, lo que permite a los estudiantes realizar sus pagos en cualquier momento que lo necesiten.
5. **Cobro de becas estudiantiles:** El Banco Universitario también permite a los estudiantes universitarios cobrar sus becas estudiantiles de manera sencilla y eficiente. Este servicio está disponible en cualquiera de las sucursales del banco, lo que permite a los estudiantes acceder a sus fondos de manera rápida y segura.

### `Nosotros.jsx` (Ruta `/nosotros` — Integrante 4, `TASK-22`)
- **Párrafo introductorio (reseña de 5 años):**
  > El Banco Universitario tiene 5 años en el mercado, prestando servicios financieros a estudiantes mediante sus sucursales y cajeros electrónicos, ahora buscando dar el salto a la banca electrónica para seguir impulsando su crecimiento.
- **Misión:**
  > Somos una confiable institución financiera comprometida con los estudiantes universitarios, brindando soluciones financieras ágiles y eficientes. Nuestra misión es facilitar la gestión de sus recursos y contribuir al crecimiento económico y personal de nuestros clientes.
- **Visión:**
  > Queremos ser la principal opción financiera para estudiantes universitarios en el país. Deseamos ser reconocidos por nuestros servicios innovadores, la calidad de atención al cliente y nuestro compromiso con la educación y el desarrollo social.
- **Objetivos (5 objetivos oficiales):**
  1. Brindar a los estudiantes universitarios un servicio eficiente y de calidad en la gestión de sus recursos financieros, a través de nuestros canales digitales y nuestros puntos de atención presencial.
  2. Fomentar el uso de nuestras plataformas digitales para hacer transferencias entre estudiantes sin comisión, depósitos y retiros en efectivo, ofreciendo herramientas tecnológicas fáciles y seguras.
  3. Promover la educación financiera de los estudiantes universitarios, a través de charlas, talleres y capacitaciones sobre temas como el ahorro, la inversión y el uso responsable del crédito.
  4. Establecer alianzas estratégicas con universidades y empresas para ofrecer beneficios exclusivos a nuestros clientes, tales como descuentos en matrículas, becas, prácticas laborales, entre otros.
  5. Mantener una cultura de innovación y mejora continua en nuestros procesos, productos y servicios, para estar siempre a la vanguardia de las necesidades de nuestros clientes y del mercado.

### `Contacto.jsx` (Ruta `/contacto` — Integrante 4, `TASK-23`)
- **Dirección:** Av. Universidad, Edificio Banco Universitario, piso 12, Caracas, Venezuela.
- **Teléfono:** +58 212-555-5555
- **Fax:** +58 212-555-5556
- **Correo electrónico:** info@bancouniversitario.com.ve
- **Redes sociales:** Facebook `@bancouniversitariove`, Instagram `@bancouniversitariove`, Twitter / X `@bancouniversitariove`.

### `Login.jsx` (`/login`, Integrante 2, `TASK-24`) y `Registro.jsx` (`/registro`, Integrante 1, `TASK-25`)
- Pantallas visuales estáticas *responsive* para enlazar el portal institucional con la futura Banca en Línea.
- **Sin peticiones HTTP, sin `axios`, sin JWT y sin `fetch()`** en el Parcial II.

---

## Estructura de Carpetas Depurada (Parcial II)

```text
banco-universitario/
├── .gitignore
├── index.html
├── package.json
├── README.md
├── public/
│   └── favicon.png                    # Ícono oficial del banco
└── src/
    ├── App.jsx                        # Rutas /, /servicios, /nosotros, /contacto, /login, /registro + ScrollToTop
    ├── main.jsx                       # Importa bootstrap.min.css + estilosGlobales.css
    ├── assets/
    │   ├── fonts/
    │   │   └── Montserrat_Alternates_Regular.ttf
    │   ├── bannerEstudiante.jpg
    │   ├── beneficioBecas.jpg
    │   ├── beneficioComisiones.jpg
    │   ├── beneficioGestion.jpg
    │   ├── beneficioSeguridad.jpg
    │   ├── iconoBanco.png
    │   ├── logoBanco.png
    │   ├── logoBancoCuadrado.png
    │   └── estilosGlobales.css        # Clases prefijadas (.portal-*) bajo .portal-institucional
    ├── components/
    │   ├── BotonInteractivo.jsx       # Botones primario y secundario del diseño
    │   ├── Footer.jsx                 # Pie de página institucional de 3 columnas
    │   ├── LayoutInstitucional.jsx    # NavbarPublica + .portal-institucional + Footer
    │   ├── NavbarPublica.jsx          # Barra responsive con cierre automático en móvil
    │   ├── TarjetaAccesoRapido.jsx    # Tarjeta reutilizable de acceso rápido
    │   ├── TarjetaBeneficio.jsx       # Tarjeta verde petróleo con foto circular
    │   ├── TarjetaInstitucional.jsx   # Tarjeta Misión / Visión / Objetivos
    │   └── TarjetaServicio.jsx        # Tarjeta de servicio detallado (Servicios.jsx)
    └── pages/
        └── institucional/
            ├── Inicio.jsx
            ├── Servicios.jsx
            ├── Nosotros.jsx
            ├── Contacto.jsx
            ├── Login.jsx              # Maqueta visual estática (TASK-24)
            └── Registro.jsx           # Maqueta visual estática (TASK-25)
```

---

## Restricciones Críticas

1. **Compatibilidad Windows vs. Linux:** Cada `import` debe coincidir exactamente en mayúsculas y minúsculas con el nombre real del archivo (`PascalCase`).
2. **Identificadores en `camelCase` español:** Variables, arreglos, props y funciones deben usar `camelCase` en español (`datosBeneficios`, `esBotonPrimario`, `alternarMenu`).
3. **Aislamiento CSS estricto:** Todo estilo personalizado del portal público debe usar clases prefijadas `.portal-*` dentro de `.portal-institucional` en `estilosGlobales.css`. Prohibido modificar etiquetas globales (`body`, `table`, `button` sin clase).
4. **Sin anchos fijos en píxeles:** Prohibido usar `width: 400px` o `width: 1200px` en tarjetas o contenedores; usar `width: 100%`, `max-width` y grillas de React-Bootstrap.
5. **100 % Estática:** No crear `.env`, `src/pages/banca/`, `src/services/`, `src/utils/`, ni instalar `axios` o `jspdf` durante el Parcial II.

---

## Checklist de Calidad Pre-Push (`TASK-26` y `TASK-27`)

- [ ] ¿Todos los archivos de componentes/vistas están en `PascalCase` y sus `import` coinciden exactamente en mayúsculas/minúsculas?
- [ ] ¿Todas las variables, props y funciones están en `camelCase` en español?
- [ ] ¿Todos los estilos personalizados están aislados bajo `.portal-institucional` / clases `.portal-*` con `overflow-x: hidden`?
- [ ] ¿Probado en DevTools (`F12`) en `360px`, `768px` y `1366px`: cero scroll horizontal, el menú móvil se cierra al tocar un enlace, `ScrollToTop` sube la vista al navegar y las fotos circulares mantienen `aspect-ratio: 1/1`?
- [ ] ¿`Servicios.jsx`, `Nosotros.jsx` y `Contacto.jsx` muestran los textos completos oficiales (incluidos los 5 años en el mercado) sin llamadas a API?
