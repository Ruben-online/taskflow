# TaskFlow

Aplicación web móvil para la gestión de tareas personales. Permite organizar actividades de trabajo, casa y negocios mediante una interfaz sencilla, intuitiva y adaptable a diferentes dispositivos.

## Funcionalidades

- Resumen de tareas pendientes y completadas.
- Registro de tareas con nombre, descripción y categoría.
- Listado de tareas con filtros por estado y categoría.
- Consulta de detalles de cada tarea.
- Marcar tareas como completadas o pendientes.
- Eliminación de tareas con confirmación.
- Barra de progreso de actividades.
- Almacenamiento local de información.
- Diseño responsive para móviles y computadoras.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- CSS
- React Router
- Lucide React
- LocalStorage

## Estructura del proyecto

```text
taskflow/
├── public/          # Recursos gráficos
├── src/
│   ├── components/  # Componentes reutilizables
│   ├── hooks/       # Lógica y almacenamiento
│   ├── pages/       # Pantallas de la aplicación
│   ├── styles/      # Estilos CSS
│   ├── App.jsx      # Configuración de rutas
│   ├── index.css    # Estilos globales
│   └── main.jsx     # Punto de entrada
├── index.html
├── package.json
└── README.md
```

## Instalación y ejecución

### Requisitos

- Node.js compatible con Vite.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/Ruben-online/taskflow.git
cd taskflow
```

### Instalar dependencias

```bash
npm ci
```

### Ejecutar en desarrollo

```bash
npm run dev
```

Abrir en el navegador:

http://localhost:5173

### Compilar para producción

```bash
npm run build
```

Los archivos compilados se generarán en la carpeta `dist`.

### Probar la compilación

```bash
npm run preview
```

### Verificar el código

```bash
npm run lint
```

## Almacenamiento

La aplicación utiliza LocalStorage para conservar las tareas en el navegador, incluso después de recargar o cerrar la página. No requiere un servidor backend ni una base de datos externa.

Los datos se almacenan de manera independiente en cada navegador y dispositivo.

## Repositorio

https://github.com/Ruben-online/taskflow

## Autor

Estudiante: Rubén Fernando Espinoza Fernández - 25008248

Proyecto académico de introducción al desarrollo de aplicaciones móviles