# Catálogo TechLab

Panel de administración en React, Vite y Tailwind CSS para la práctica final de Node.js.

## Arrancar el frontend

Desde la raíz de `Proyecto_Final`, con Node.js 20.19+ dentro de la rama 20 o Node.js 22.12+:

```powershell
cd frontend
npm ci
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173). El modo demo trae seis productos de muestra y guarda tus cambios en el navegador. Puedes probar el listado, los filtros, el detalle, la creación, la edición y la eliminación antes de levantar la API.

Para compilar el frontend, ejecuta `npm run build` dentro de `frontend`.

## Conectar tu API

Copia `.env.example` como `.env.local` dentro de `frontend`, configura estas variables y reinicia Vite:

```dotenv
VITE_DATA_MODE=api
VITE_API_URL=http://localhost:3000
```

Cambia el puerto si tu servidor usa otro. Tu API debe permitir el origen real del frontend, por ejemplo `http://localhost:5173`, mediante CORS.

## Contrato HTTP que espera el frontend

| Método y ruta | Cuerpo | Respuesta esperada |
| --- | --- | --- |
| `POST /auth/login` | `{ "email": "demo@example.com", "password": "..." }` | `200` y `{ "token": "..." }`. También acepta `{ "data": { "token": "..." } }` o un token como cadena JSON. |
| `GET /api/products` | — | `200` y un arreglo de productos, directo o bajo `data`. Usa `[]` si el catálogo está vacío. |
| `GET /api/products/:id` | — | `200` y un producto, directo o bajo `data`. |
| `POST /api/products/create` | Producto sin `id` | `201`. El frontend vuelve a consultar el listado. |
| `PATCH /api/products/:id` | Producto sin `id` | `200` o `204`. El frontend vuelve a consultar el listado. |
| `DELETE /api/products/:id` | — | `200` o `204`. El frontend vuelve a consultar el listado. |

El frontend envía `Authorization: Bearer <token>` con todas las solicitudes de productos. Un `401` al gestionar el catálogo cierra la sesión y muestra el login. Para los demás errores, muestra el texto de `message` o `error` si viene en JSON y usa un mensaje propio si falta.

Ejemplo de producto devuelto por el backend:

```json
{
  "id": "abc123",
  "nombre": "Teclado mecánico K68",
  "categoria": "Periféricos",
  "precio": 69900,
  "stock": 24,
  "descripcion": "Teclado compacto con conexión USB-C."
}
```

El `id` admite texto (por ejemplo, un ID de Firestore) o número. El formulario envía precio y stock como números, la descripción como texto opcional y muestra precios en ARS. La premisa pide actualizar productos y la tabla de rutas del PDF omite ese endpoint. El frontend propone `PATCH /api/products/:id`. Si tu curso indica `PUT` o tu backend usa otros nombres de campos, ajusta las llamadas en `src/catalog.js` y, si cambia el esquema de los formularios, revisa `src/App.jsx`.
