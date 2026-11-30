# Catálogo TechLab

Proyecto final de Node.js para administrar un catálogo de productos. Incluye una API REST con Express y Cloud Firestore, y un panel en React, Vite y Tailwind CSS.

## Requisitos

- Node.js 22.12 o superior y npm.
- Un proyecto de Firebase con Cloud Firestore habilitado. Crea una colección `products` con al menos un documento de prueba para verificar el listado.

## Ejecutar en local

Desde la raíz del repositorio, prepara el backend en una terminal de PowerShell:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Si ya tienes un `.env`, conserva ese archivo y omite `Copy-Item`. Completa los valores de Firebase y `JWT_SECRET_KEY` en `backend/.env`. La configuración actual fija `projectId` y `messagingSenderId` en [backend/src/data/data.js](backend/src/data/data.js). Si usas otro proyecto de Firebase, ajusta también esos dos valores. Luego ejecuta `npm start` en esa terminal. La API escucha en `http://localhost:3000`.

En otra terminal, desde la raíz del repositorio:

```powershell
cd frontend
npm ci
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173). En desarrollo, React usa la API local por defecto. Si ya tienes un `frontend/.env.local`, verifica que tenga `VITE_DATA_MODE=api` para cargar el catálogo de Firestore. Puedes usar `VITE_DATA_MODE=demo` para probar la interfaz con datos de muestra. La compilación usa el modo demo por defecto y se puede configurar con `VITE_DATA_MODE=api` y `VITE_API_URL` antes de ejecutar `npm run build`.

La cuenta de prueba local es `admin@gmail.com` con la contraseña `123456`. Está definida en el controlador de login para esta práctica.

## API REST

URL base de desarrollo: `http://localhost:3000`.

| Método y ruta | JWT requerido | Respuesta exitosa |
| --- | --- | --- |
| `POST /auth/login` | No | `200` con `{ "token": "..." }` |
| `GET /api/products` | No | `200` con el listado |
| `GET /api/products?nombre=cuaderno` | No | `200` con los nombres que contienen el texto |
| `GET /api/products/:id` | No | `200` con el producto |
| `GET /api/products/categoria/:categoria` | No | `200` con las coincidencias por categoría |
| `POST /api/products/create` | Sí | `201` con el mensaje y `nuevo_producto` |
| `PATCH /api/products/update/:id` | Sí | `200` con un mensaje de confirmación |
| `DELETE /api/products/:id` | No | `200` con un mensaje de confirmación |

Para iniciar sesión, envía un JSON con `email` y `password`. El JWT vence en una hora. En Postman, selecciona **Authorization → Bearer Token** y pega el valor de `token` para crear o actualizar productos. Con credenciales incorrectas o sin token en una ruta protegida, el backend responde `401`. Con un token inválido o expirado, el middleware actual responde `403`.

Para crear un producto, envía `nombre`, `categoria`, `precio`, `stock` y `descripcion`:

```json
{
  "nombre": "Cuaderno punteado A5",
  "categoria": "Cuadernos",
  "precio": 7200,
  "stock": 12,
  "descripcion": "Cuaderno de 96 hojas."
}
```

Firestore genera el ID al crear el producto. Para actualizarlo, usa ese ID en la ruta y envía solo los campos que quieras cambiar, por ejemplo `{ "stock": 0 }`. Consulta el producto por ID después del PATCH para confirmar el valor guardado.

## Consigna y estado de la entrega

- **Servidor y configuración.** Express con módulos ES, script `start`, CORS para el frontend local, `body-parser` para JSON y `dotenv` para las variables de entorno.
- **Capas y datos.** Las rutas de productos pasan por controladores, servicios y modelos. El modelo usa la colección `products` de Firestore para leer, crear, actualizar y eliminar productos.
- **Autenticación.** El login emite un JWT y el middleware protege la creación y la actualización. El borrado todavía está expuesto sin ese middleware.
- **Errores.** Hay respuestas `400` para varias validaciones de creación, `401` y `403` en autenticación, y `404` para rutas desconocidas y búsquedas sin coincidencias. El manejo de errores inesperados queda a cargo del manejador predeterminado de Express. Falta una respuesta JSON propia para esos errores. El campo `producto` del PATCH todavía contiene los datos leídos antes de la escritura.

Consulta la [consigna original](consignas-PFI.pdf) y el [README del frontend](frontend/README.md).
