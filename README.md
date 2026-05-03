# Firebase inventario

1. `npm install`
2. Copia `.env` y rellena las variables `FIREBASE_*` (Consola Firebase → Config del proyecto).
3. Prueba consola: `node firebaseService.js` (opciones: `--codigo=... --nombre=... --precio=... --proveedor=... --unidades=...`).
4. Desde código: `import { agregarProducto } from "./firebaseService.js"`.
