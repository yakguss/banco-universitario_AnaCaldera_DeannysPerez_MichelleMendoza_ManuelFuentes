---
name: flujo-git-commits
description: Gestiona el control de versiones en Git, verificación de usuario/correo, estructura de ramas para el Parcial II (main, develop y ramas feature/* por integrante), formato Conventional Commits, regla pull-antes-de-push e integración por Pull Requests para el Banco Universitario.
---

# Planificador de Commits y Flujo Git (Parcial II)

## Objetivo

Mantener un historial de Git limpio, auditable y sin conflictos de fusión entre las ramas del equipo del **Banco Universitario**, evitando colisiones sobre un mismo archivo y bloqueos durante la integración en `develop` y `main`.

## Cuándo Usar Esta Guía

- Antes de iniciar trabajo en una rama `feature/*` (verificar rama activa e identidad de Git).
- Al preparar y confirmar cambios (*staging* y *commit*).
- Antes de hacer `push` (regla `pull` antes de `push`) o abrir un Pull Request hacia `develop` / `main`.

---

## Estrategia Oficial de Ramas (Parcial II — Alineada con Jira `L2`)

- **`main`:** Código estable y probado listo para la defensa presencial. Nunca programar directamente aquí (solo recibe `develop` mediante Pull Request al aprobar `TASK-27`).
- **`develop`:** Rama de integración donde se unen las ramas `feature/*` aprobadas mediante Pull Request.
- **Ramas `feature/*` y reparto sin colisiones de archivos:**
  - `feature/configuracion-base` *(Integrante 1)*: `TASK-01` a `TASK-08` (setup Vite, librerías, árbol `src/`, paleta/CSS base, `LayoutInstitucional.jsx`, `ScrollToTop` y rutas; subir primero `TASK-01`–`TASK-05`, `TASK-07`, `TASK-08` para desbloquear al equipo y luego `TASK-06`).
  - `feature/componentes-ui` *(Integrante 2)*: `TASK-09` a `TASK-13` (`BotonInteractivo.jsx`, `NavbarPublica.jsx` y `Footer.jsx` desktop y móvil).
  - `feature/pagina-inicio` *(Integrante 3)*: `TASK-14` a `TASK-20` (toda la página `Inicio.jsx` completa para evitar conflictos de merge).
  - `feature/vistas-institucionales` *(Integrante 4)*: `TASK-21` a `TASK-23` (`Servicios.jsx`, `Nosotros.jsx`, `Contacto.jsx`) + `TASK-26` (auditoría responsive y CSS).
  - `feature/vistas-acceso` *(Integrante 2 e Integrante 1, un archivo por tarea)*: `TASK-24` (`Login.jsx` — Integrante 2) y `TASK-25` (`Registro.jsx` — Integrante 1).

*(Las ramas de Banca en Línea privada `feature/autenticacion`, `feature/dashboard-transferencias` y `feature/contactos-perfil` quedan postergadas para el Parcial III.)*

---

## Instrucciones Operativas

### 1. Verificar Identidad y Rama Activa

```bash
git branch                 # La rama activa aparece marcada con *
git config user.name       # Verificar nombre del autor
git config user.email      # Verificar correo del autor
```

Para configurar autor y correo localmente en este repositorio:

```bash
git config user.name "Tu Nombre"
git config user.email "tu.correo@dominio.com"
```

### 2. Formato Estándar de Commits (Conventional Commits en Español)

Estructura: `<tipo>(<alcance>): <descripción breve en imperativo>`

- **Tipos permitidos:** `feat`, `fix`, `style`, `refactor`, `docs`, `chore`.
- **Alcances recomendados (Parcial II):** `config`, `ui`, `layout`, `styles`, `institucional`, `docs`.

Ejemplos:

```bash
feat(config): inicializar vite con LayoutInstitucional, ScrollToTop y rutas base
feat(ui): crear NavbarPublica responsive con cierre automatico en movil
feat(institucional): maquetar Inicio completo con accesos, beneficios y pilares
feat(institucional): implementar Servicios, Nosotros y Contacto con textos oficiales
feat(institucional): crear maqueta estatica de Login y Registro sin API
style(styles): aislar clases .portal-* bajo contenedor .portal-institucional
fix(ui): corregir mayusculas en importacion de TarjetaBeneficio para Linux
```

### 3. Flujo Diario de Sincronización (Regla de Oro: `pull` antes de `push`)

```bash
# 1. Revisar archivos modificados y commits pendientes
git status -sb

# 2. Preparar y confirmar cambios (divididos por tarea/archivo)
git add <archivos>
git commit -m "feat(ui): agregar cuadricula responsive de 6 accesos rapidos"

# 3. OBLIGATORIO: Descargar cambios remotos antes de subir
git pull origin <tu-rama-feature>

# 4. Subir a tu rama remota en GitHub
git push origin <tu-rama-feature>
```

### 4. Integración por Pull Request (PR)

1. Desde tu rama `feature/*`, sube los commits a GitHub y abre un **Pull Request hacia `develop`** (nunca directo a `main`).
2. Otro integrante o el encargado de QA revisa que no haya errores de mayúsculas/minúsculas en imports ni scroll horizontal en `360px`–`768px`–`1366px` antes de aprobar el merge.
3. Al completar `TASK-26` y `TASK-27` en `develop`, se abre el **Pull Request final de `develop` hacia `main`**.

---

## Restricciones Estrictas

- **NUNCA** hacer `git push` sin haber ejecutado `git pull` en la rama correspondiente.
- **NUNCA** programar ni hacer commits directos en `main` o `develop` (salvo la subida inicial de arranque en `main` al crear el repositorio).
- **NUNCA** subir `node_modules/`, `dist/` ni crear archivos `.env` durante el Parcial II.
