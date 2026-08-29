# AulaBot — Sistema de Gestión

Aplicación web de gestión académica de AulaBot construida con React 19, Vite y Tailwind CSS 4.

## Módulos

- **Dashboard** — resumen con las cifras de estudiantes, cursos y matrículas.
- **Estudiantes** — listado con crear, editar y eliminar.
- **Cursos** — listado con crear, editar y eliminar.
- **Matrículas** — listado con crear, editar y eliminar.

Los datos son de ejemplo y viven en `src/data/datos.js`. El estado se maneja en
`src/App.jsx`, por lo que los cambios se reflejan también en el Dashboard.
Al recargar la página los datos vuelven a su valor inicial (todavía no hay backend).

## Estructura

```
src/
├── App.jsx                     Estado de la aplicación y navegación
├── data/datos.js               Datos de ejemplo (5 filas por módulo)
├── layout/MainLayout.jsx       Sidebar + header
├── components/
│   ├── NavMenu.jsx             Menú lateral
│   ├── StatCard.jsx            Tarjeta de estadística del Dashboard
│   ├── Badge.jsx               Etiqueta de color para los estados
│   ├── DataTable.jsx           Tabla reutilizable con botón Nuevo y acciones por fila
│   ├── FormularioModal.jsx     Formulario modal de creación y edición
│   └── ModuloCrud.jsx          Página genérica que arma tabla + formulario
└── pages/
    ├── Dashboard.jsx
    ├── Estudiantes.jsx
    ├── Cursos.jsx
    └── Matriculas.jsx
```

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Otros comandos:

```bash
npm run build     # compila para producción
npm run lint      # revisa el código con ESLint
npm run preview   # sirve la versión compilada
```
