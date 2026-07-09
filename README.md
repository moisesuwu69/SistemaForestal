# Sistema de Alerta contra Incendios Forestales — Prototipo

Prototipo mínimo para recibir datos vía Wi‑Fi (MQTT), reenviarlos por WebSocket al frontend y simular sensores.

Componentes:
- `infra/docker-compose.yml`: broker MQTT (Mosquitto)
- `backend/`: gateway que subscribe a MQTT y emite WebSocket
- `simulator/`: publica datos de sensores vía MQTT
- `frontend/`: dashboard React minimal usando CDN (sin build)

Comandos rápidos:

1. Levantar broker MQTT (requiere Docker)

```bash
docker-compose -f infra/docker-compose.yml up -d
```

2. Iniciar backend

```bash
cd backend
npm install
node index.js
```

3. Iniciar simulador (publica datos cada 2s)

```bash
cd simulator
npm install
node publisher.js
```

4. Abrir `frontend/index.html` en tu navegador.

Notas:
- El gateway escucha MQTT en `mqtt://localhost:1883` y expone WebSocket en `ws://localhost:3000`.
- Control remoto: POST `http://localhost:3000/api/control` con JSON `{ device, action, params }` publica en MQTT `commands/{device}`.
- Eventos WebSocket emitidos por el backend: `sensor:update`, `alert` y `command:ack`.
- Ajusta puertos según tu entorno.
- El mapa de monitoreo está centrado en la Universidad Estatal de Milagro (UNEMI) por defecto.
- El simulador ahora se suscribe a `commands/#` y publicará un `devices/{id}/status` con un `ack` cuando reciba un comando.
