require('dotenv').config();
const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const methodOverride = require('method-override');
const cookieParser = require('cookie-parser');
const sequelize = require('./src/config/db');
const { currentUser } = require('./src/middlewares/auth');

// Importar rutas
const videojuegosRouter = require('./src/routes/videojuegos');
const authRouter = require('./src/routes/auth');
const reviewsRouter = require('./src/routes/reviews');
const comprasRouter = require('./src/routes/compras');

// Importar modelos para establecer relaciones
const Videojuego = require('./src/models/Videojuego');
const Usuario = require('./src/models/Usuario');
const Review = require('./src/models/Review');
const Compra = require('./src/models/Compra');

// Establecer relaciones
Videojuego.hasMany(Review, { foreignKey: 'videojuegoId', as: 'reviews' });
Review.belongsTo(Videojuego, { foreignKey: 'videojuegoId' });
Review.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

Videojuego.hasMany(Compra, { foreignKey: 'videojuegoId' });
Compra.belongsTo(Videojuego, { foreignKey: 'videojuegoId' });
Compra.belongsTo(Usuario, { foreignKey: 'usuarioId' });

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));
app.use(cookieParser());
app.use(currentUser);

// Hacer usuario disponible en todas las vistas
app.use((req, res, next) => {
    res.locals.usuario = req.auth || null;
    next();
});

// Configurar Handlebars
app.engine('handlebars', exphbs.engine({
    defaultLayout: 'main',
    partialsDir: path.join(__dirname, 'src', 'views', 'partials'),
    runtimeOptions: {
        allowProtoPropertiesByDefault: true,
        allowProtoMethodsByDefault: true
    },
    helpers: {
        eq: (a, b) => a === b,
        gt: (a, b) => a > b,
        lt: (a, b) => a < b,
        gte: (a, b) => a >= b,
        lte: (a, b) => a <= b
    }
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'src', 'views'));

// Rutas
app.use('/videojuegos', videojuegosRouter);
app.use('/auth', authRouter);
app.use('/reviews', reviewsRouter);
app.use('/compras', comprasRouter);

// Ruta principal
app.get('/', (req, res) => res.redirect('/videojuegos'));

// Manejo de errores
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Algo salió mal...');
});

// Sincronizar DB e iniciar servidor
sequelize.sync({ alter: process.env.NODE_ENV !== 'production' })
    .then(() => {
        console.log('✅ Base de datos sincronizada');
        app.listen(PORT, () => {
            console.log(`🎮 Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ Error al conectar con la base de datos:', err);
    });