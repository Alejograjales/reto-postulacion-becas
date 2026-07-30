<<<<<<< HEAD
# Postulación a Becas Académicas

Ejercicio independiente —  Proyecto Core Académico de Admisiones.

## Descripción

Formulario en React que permite registrar la postulación de un estudiante a becas académicas. Valida en tiempo real que el promedio acumulado cumpla el mínimo requerido (3.5) antes de permitir el envío.

## Funcionalidades

- Formulario con nombre del estudiante, promedio acumulado y estrato socioeconómico.
- Un único objeto de estado (`useState`) maneja los tres campos.
- Renderizado condicional: si el promedio es menor a 3.5, se muestra un aviso y el botón de envío se bloquea automáticamente.
- Al enviar una postulación válida, se muestra una alerta con los datos consolidados y el formulario se limpia.

## Tecnologías

- React
- Vite
- CSS

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Luego abre `http://localhost:5173` en el navegador.

## Estructura

```
src/
├── components/
│   └── PostulacionBeca.jsx
├── App.jsx
├── App.css
└── main.jsx
```
=======
# reto-postulacion-becas
>>>>>>> 5f080406c5ecd3a5c0a45aee3502f248d0736321
