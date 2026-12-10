# Banco Universitario — Portal Web Institucional

Aplicación web estática y responsiva correspondiente al **Parcial II (15 %)** de la asignatura **7832 — Laboratorio II** (Decanato de Ciencias y Tecnología — UCLA).

> **Alcance del Parcial II:** Exclusivamente el **Sitio Web Institucional** público y *responsive* (`Inicio`, `Servicios`, `Nosotros`, `Contacto`), enlazado visualmente con las vistas estáticas de inicio de sesión (`/login`) y registro (`/registro`). La Banca en Línea privada y el consumo de la API REST (`Axios`, `jsPDF`, `.env`) quedan diferidos para el **Parcial III**.

---

## Equipo de Desarrollo y Reparto en Jira (`L2`)

* **Integrante 1** (`feature/configuracion-base`, `feature/vistas-acceso`) — Setup, repositorio, CSS base, `LayoutInstitucional.jsx`, rutas (`TASK-01` a `TASK-08`), `Registro.jsx` (`TASK-25`) y revisión Windows/Linux + merge a `main` (`TASK-27`).
* **Integrante 2** (`feature/componentes-ui`, `feature/vistas-acceso`) — `BotonInteractivo.jsx`, `NavbarPublica.jsx` y `Footer.jsx` desktop y móvil (`TASK-09` a `TASK-13`), y `Login.jsx` (`TASK-24`).
* **Integrante 3** (`feature/pagina-inicio`) — Página principal `Inicio.jsx` completa: Hero, 6 Accesos Rápidos, 4 Beneficios y sección "Conoce más del banco" (`TASK-14` a `TASK-20`).
* **Integrante 4** (`feature/vistas-institucionales`) — Vistas `Servicios.jsx` (`TASK-21`), `Nosotros.jsx` (`TASK-22`), `Contacto.jsx` (`TASK-23`) y auditoría responsive/CSS (`TASK-26`).

*(Equipo: Ana Caldera, Deannys Perez, Michelle Mendoza, Manuel Fuentes — Docente: Prof. Jorge Chiquin.)*

---

## Tecnologías Utilizadas

* **React + Vite:** Entorno de desarrollo rápido y arquitectura modular basada en componentes.
* **React Bootstrap & Bootstrap 5:** Sistema de grillas y componentes responsivos adaptados a escritorio, tableta y móvil.
* **React Router DOM:** Gestión de rutas públicas (`/`, `/servicios`, `/nosotros`, `/contacto`, `/login`, `/registro`) con `ScrollToTop`.
* **Identidad Oficial:** Paleta `#085f63` / `#49beb7` / `#FFFFFF` y tipografía `Montserrat Alternates`.

---

## Requisitos Previos

* [Node.js](https://nodejs.org/) (versión LTS recomendada, incluye `npm`)
* [Git](https://git-scm.com/)

---

## Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd banco-universitario
   ```

2. **Cambiar a `develop` e instalar las dependencias:**
   ```bash
   git switch develop
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre en el navegador la dirección local indicada por Vite (por defecto `http://localhost:5173`).

4. **Verificar compilación antes de subir cambios:**
   ```bash
   npm run build
   ```

---

## Estructura de Carpetas (Parcial II)

```text
public/
└── favicon.png                    # Ícono oficial del banco
src/
├── App.jsx                        # Rutas /, /servicios, /nosotros, /contacto, /login, /registro + ScrollToTop
├── main.jsx                       # Importa bootstrap.min.css y estilosGlobales.css
├── assets/
│   ├── fonts/
│   │   └── Montserrat_Alternates_Regular.ttf
│   ├── iconoBanco.png
│   ├── logoBanco.png
│   ├── logoBancoCuadrado.png
│   └── estilosGlobales.css        # Variables y clases prefijadas con .portal-*
├── components/
│   └── LayoutInstitucional.jsx    # Contenedor .portal-institucional (NavbarPublica + Outlet + Footer)
└── pages/
    └── institucional/
        ├── Inicio.jsx             # Hero, 6 accesos rápidos, 4 beneficios y resumen institucional
        ├── Servicios.jsx          # Catálogo completo de los 5 servicios oficiales
        ├── Nosotros.jsx           # Reseña de 5 años, Misión, Visión y 5 Objetivos
        ├── Contacto.jsx           # Dirección, teléfonos, fax, correo y redes sociales
        ├── Login.jsx              # Solo interfaz visual (sin Axios/JWT)
        └── Registro.jsx           # Solo interfaz visual (sin Axios/JWT)
```

---

## Estructura de Ramas (Git Flow — Parcial II)

* **`main`:** Código estable y probado listo para la defensa presencial.
* **`develop`:** Rama de integración del equipo.
* **`feature/configuracion-base`:** Estructura inicial, dependencias, estilos base, `LayoutInstitucional.jsx` y `App.jsx`.
* **`feature/componentes-ui`:** `BotonInteractivo.jsx`, `NavbarPublica.jsx` y `Footer.jsx` (desktop y móvil).
* **`feature/pagina-inicio`:** `Inicio.jsx` completo (Hero, Accesos Rápidos, Beneficios y Conoce más del banco).
* **`feature/vistas-institucionales`:** `Servicios.jsx`, `Nosotros.jsx` y `Contacto.jsx`.
* **`feature/vistas-acceso`:** Maquetación visual estática de `Login.jsx` y `Registro.jsx` (sin consumo de API).
