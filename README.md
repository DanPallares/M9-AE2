# GameStore - Tienda de Videojuegos en Linea

Una aplicacion web de comercio electronico para la venta de videojuegos con funcionalidades de autenticacion, administracion de productos y carrito de compras.

## Caracteristicas Principales

### Para Clientes
- Registro e inicio de sesion
- Explorar catalogo de videojuegos
- Ver detalles de cada producto
- Agregar productos al carrito
- Realizar compras
- Ver historial de compras
- Ver stock disponible en tiempo real

### Para Administradores
- Crear nuevos videojuegos
- Editar informacion de productos
- Eliminar productos del catalogo
- Gestionar stock

## Tecnologias Utilizadas

- **Backend**: Node.js + Express
- **Base de Datos**: PostgreSQL con Sequelize ORM
- **Frontend**: Handlebars (plantillas)
- **Autenticacion**: JWT (JSON Web Tokens)
- **Encriptacion**: bcryptjs
- **Estilos**: CSS personalizado con tema oscuro

## Requisitos Previos

- Node.js (v14 o superior)
- PostgreSQL instalado y corriendo
- npm o yarn

## Instalacion

### 1. Clonar o descargar el proyecto

```bash
cd gamestore
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear un archivo `.env` en la raiz del proyecto con la siguiente configuracion:

```env
NODE_ENV=development
PORT=8080
JWT_SECRET=mi_secreto_superseguro_videojuegos_2024

# Base de Datos
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_NAME=gamestore_db
DB_DIALECT=postgres

# JWT
JWT_SECRET=tu_secreto_super_seguro_aqui

# Entorno
NODE_ENV=development
PORT=8080
```

### 4. Crear la base de datos

```bash
# En PostgreSQL
CREATE DATABASE gamestore_db;
```

### 5. Poblar la base de datos

```bash
npm run seed
```

Este comando creara las tablas y insertara datos de prueba incluyendo:
- 2 usuarios de prueba (1 admin, 1 cliente)
- 5 videojuegos de ejemplo

## Como Usar la Aplicacion

### Iniciar el servidor

```bash
npm start
```

El servidor estara disponible en: `http://localhost:8080`

### Credenciales de Prueba

**Usuario Administrador:**
- Email: `admin@gamestore.com`
- Contraseña: `admin123`
- Rol: Admin (puede crear, editar y eliminar productos)

**Usuario Cliente:**
- Email: `cliente@gamestore.com`
- Contraseña: `cliente123`
- Rol: Cliente (puede ver catalogo y comprar)

### Flujo de Uso para Clientes

1. **Registrarse**
   - Ir a `/auth/register`
   - Completar formulario con nombre, email y contraseña
   - El nuevo usuario se creara con rol 'cliente'

2. **Iniciar Sesion**
   - Ir a `/auth/login`
   - Ingresar email y contraseña
   - Se creara una cookie JWT valida por 7 dias

3. **Explorar Catalogo**
   - Pagina principal (`/`) redirige a `/videojuegos`
   - Se muestran todos los productos disponibles en una grilla
   - Cada tarjeta muestra:
     - Imagen del juego
     - Titulo
     - Genero y plataforma
     - Precio
     - Stock disponible

4. **Ver Detalles y Comprar**
   - Hacer clic en "Ver Detalles" en cualquier tarjeta
   - Se abre la pagina del producto con informacion completa
   - Seleccionar cantidad (no puede exceder el stock)
   - Hacer clic en "Agregar al carrito y comprar"
   - Se realiza la compra de inmediato
   - Se redirige a "Mis Compras"

5. **Ver Historial de Compras**
   - Ir a `/compras/mis-compras` o hacer clic en "Mis Compras" en la navegacion
   - Se muestran todas las compras realizadas en formato tabla
   - Se puede ver detalles de cada compra
   - Se muestra el total gastado

6. **Cerrar Sesion**
   - Hacer clic en "Cerrar Sesion" en la navegacion
   - La cookie se elimina y se regresa al catalogo

### Flujo de Uso para Administradores

1. **Iniciar Sesion como Admin**
   - Usar credenciales: `admin@gamestore.com` / `admin123`

2. **Agregar Nuevo Producto**
   - Ir a `/videojuegos/nuevo` o hacer clic en "Agregar Juego" en la navegacion
   - Completar formulario con:
     - Titulo
     - Genero
     - Plataforma
     - Precio
     - Stock inicial
     - Descripcion
     - URL de imagen
   - Guardar

3. **Editar Producto**
   - Ir a detalles del producto (`/videojuegos/:id`)
   - Hacer clic en "Editar"
   - Modificar los datos necesarios
   - Guardar cambios

4. **Eliminar Producto**
   - Ir a detalles del producto (`/videojuegos/:id`)
   - Hacer clic en "Eliminar"
   - Confirmar la accion

## Estructura del Proyecto

```
gamestore/
├── public/
│   ├── css/
│   │   └── style.css           # Estilos de la aplicacion
│   ├── js/
│   │   └── main.js             # JavaScript del cliente
│   └── images/                 # Imagenes estaticas
├── src/
│   ├── config/
│   │   └── db.js               # Configuracion de Sequelize
│   ├── controllers/            # Logica de negocio (no usado en este proyecto)
│   ├── middlewares/
│   │   └── auth.js             # Middlewares de autenticacion
│   ├── models/
│   │   ├── Usuario.js          # Modelo de usuarios
│   │   ├── Videojuego.js       # Modelo de videojuegos
│   │   ├── Compra.js           # Modelo de compras
│   │   └── Review.js           # Modelo de resenas
│   ├── routes/
│   │   ├── auth.js             # Rutas de autenticacion
│   │   ├── videojuegos.js      # Rutas de videojuegos
│   │   ├── compras.js          # Rutas de compras
│   │   └── reviews.js          # Rutas de resenas
│   └── views/
│       ├── layouts/
│       │   └── main.handlebars # Layout principal
│       ├── partials/
│       │   ├── header.handlebars
│       │   └── footer.handlebars
│       ├── auth/
│       │   ├── login.handlebars
│       │   └── register.handlebars
│       ├── videojuegos/
│       │   ├── index.handlebars     # Catalogo
│       │   ├── detalle.handlebars   # Detalle del producto
│       │   └── form.handlebars      # Formulario crear/editar
│       ├── compras/
│       │   └── index.handlebars     # Historial de compras
│       └── reviews/                 # Vistas de resenas
├── server.js                   # Archivo principal de Express
├── seed.js                     # Script para poblar la BD
├── package.json               # Dependencias del proyecto
└── .env                       # Variables de entorno (no incluir en git)
```

## Rutas de la Aplicacion

### Autenticacion
- `GET /auth/register` - Formulario de registro
- `POST /auth/register` - Crear nuevo usuario
- `GET /auth/login` - Formulario de login
- `POST /auth/login` - Autenticar usuario
- `GET /auth/logout` - Cerrar sesion

### Videojuegos
- `GET /videojuegos` - Listar todos los videojuegos
- `GET /videojuegos/nuevo` - Formulario crear (solo admin)
- `POST /videojuegos` - Crear videojuego (solo admin)
- `GET /videojuegos/:id` - Ver detalles
- `GET /videojuegos/:id/editar` - Formulario editar (solo admin)
- `PUT /videojuegos/:id` - Actualizar (solo admin)
- `DELETE /videojuegos/:id` - Eliminar (solo admin)

### Compras
- `POST /compras` - Crear compra (solo cliente autenticado)
- `GET /compras/mis-compras` - Ver historial de compras

### Inicio
- `GET /` - Redirige a `/videojuegos`

## Notas Importantes

### Seguridad
- Las contrasenas se encriptan con bcryptjs antes de guardar en BD
- Se utiliza JWT para autenticacion y sesiones
- Las cookies tienen la bandera `httpOnly` para mayor seguridad
- Algunos endpoints requieren autenticacion
- El rol del usuario determina que acciones puede realizar

### Base de Datos
- El script seed.js recreara las tablas con `force: true`
- Se utilizan migraciones automaticas de Sequelize
- Las relaciones entre modelos estan configuradas en server.js

### Comportamiento del Carrito
- No hay un "carrito" persistente
- Las compras se realizan de forma inmediata al hacer click en comprar
- El stock se actualiza automaticamente cuando se realiza una compra
- No se puede comprar mas de lo disponible en stock

## Solucion de Problemas

### Error: "Database does not exist"
- Asegurate de crear la base de datos en PostgreSQL
- Verifica las credenciales en el archivo .env

### Error: "Cannot find module"
- Ejecuta `npm install` para instalar todas las dependencias

### Las imagenes de los videojuegos no se ven
- Verifica que las URLs de las imagenes en seed.js sean validas
- Las imagenes se cargan desde URLs externas

### No puedo iniciar sesion
- Verifica que hayas ejecutado `npm run seed` para crear los usuarios de prueba
- Comprueba que las credenciales sean correctas

## Mejoras Futuras Posibles

- Carrito persistente (agregar productos antes de comprar)
- Sistema de resenas y calificaciones
- Búsqueda y filtrado de productos
- Paginacion del catalogo
- Validacion de formularios en cliente (JavaScript)
- Sistema de recuperacion de contraseña
- Historial de navegacion
- Favoritos o lista de deseos
- Reportes de ventas para admins
- Integracion con pasarela de pago real

## Contribuciones

Este proyecto fue creado como parte de un modulo educativo. Siéntete libre de hacer cambios y mejoras.

## Licencia

Este proyecto esta disponible bajo la licencia MIT.

## Contacto y Soporte

Para problemas o preguntas sobre la aplicacion, revisa los logs en la consola del servidor.

---

**Última actualización**: Diciembre 2025
**Versión**: 1.0.0
