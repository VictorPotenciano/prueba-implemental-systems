# Prueba Implemental Systems

## Cómo empezar

Primero instalar las dependencias necesarias con:

```bash
npm install
```

Segundo, ejecuta el servidor de desarrollo:

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
# o
bun dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

---

## Funcionalidades del proyecto

### Crear grupos

Al pulsar el botón **"Crear grupo"**, se genera un nuevo grupo en el tablero. Los grupos sirven como contenedores visuales para organizar las tarjetas.

### Crear tarjetas

Al pulsar el botón **"Crear tarjeta"**, se añade una nueva tarjeta al tablero. Las tarjetas representan elementos individuales que pueden conectarse entre sí.

### Crear conexiones

Para establecer una conexión entre dos tarjetas, primero pulsa sobre una tarjeta del **lado izquierdo** y luego sobre una tarjeta del **lado derecho**. Esto crea una línea visual que representa la relación entre ambas.

### Eliminar conexiones

Para eliminar una conexión existente, simplemente pulsa sobre la **línea** que une las dos tarjetas. La conexión se eliminará de forma inmediata.

### Eliminación en cascada

Cuando se elimina un **grupo** o una **tarjeta**, todas las conexiones asociadas a ese elemento también se eliminan automáticamente.

