# Aplicacion movil para publicar y contratar servicios

Aplicación móvil tipo marketplace para publicar y contratar servicios (gigs). Trabajo práctico individual de Ingeniería en Sistemas (UTN).

## Funcionalidades
- Explorar, publicar y editar gigs por categoría
- Crear pedidos y seguir su estado (pendiente, confirmado, en revisión, entregado o cancelado)
- Mensajes dentro de cada pedido
- Opiniones sobre los gigs

## Tecnologías
- **App móvil:** React Native, Expo, React Navigation
- **API REST:** Node.js, Express
- **Datos:** en memoria, con datos de ejemplo (se reinician al apagar el servidor)

## Cómo ejecutarlo
Backend:

    cd backend
    npm install
    node server.js

App (en otra terminal):

    cd frontend
    npm install
    npx expo start --android

La app está configurada para el emulador de Android (`10.0.2.2:3000`). En un celular físico hay que cambiar `BASE_URL` en `frontend/src/api/client.js` por la IP de tu PC.
