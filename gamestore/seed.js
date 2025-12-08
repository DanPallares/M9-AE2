require('dotenv').config();
const sequelize = require('./src/config/db');
const Videojuego = require('./src/models/Videojuego');
const Usuario = require('./src/models/Usuario');

const videojuegosData = [
    {
        titulo: 'The Legend of Zelda: Tears of the Kingdom',
        genero: 'Aventura',
        plataforma: 'Nintendo Switch',
        precio: 59.99,
        stock: 25,
        descripcion: 'Explora los cielos y las profundidades de Hyrule en esta épica aventura.',
        imagen: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_800/b_white,f_auto,q_auto/ncom/software/switch/70010000063713/7c5bb7e1b26c1d1f6265e1ff86a4857e4f4cb5ad07c80d03b91cf9dc87f27e4b'
    },
    {
        titulo: 'Elden Ring',
        genero: 'RPG',
        plataforma: 'Multi-plataforma',
        precio: 49.99,
        stock: 30,
        descripcion: 'Un RPG de acción y fantasía oscura en un vasto mundo abierto.',
        imagen: 'https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/aGhopp3MHppi7kooGE2Dtt8C.png'
    },
    {
        titulo: 'God of War Ragnarök',
        genero: 'Acción',
        plataforma: 'PlayStation 5',
        precio: 69.99,
        stock: 20,
        descripcion: 'Kratos y Atreus se embarcan en una mítica aventura por los Nueve Reinos.',
        imagen: 'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bi888QTLZYdl7Oi0s.png'
    },
    {
        titulo: 'Minecraft',
        genero: 'Sandbox',
        plataforma: 'Multi-plataforma',
        precio: 26.99,
        stock: 100,
        descripcion: 'Construye, explora y sobrevive en un mundo de bloques infinito.',
        imagen: 'https://www.minecraft.net/content/dam/games/minecraft/key-art/Games_Subnav_Minecraft-300x465.jpg'
    },
    {
        titulo: 'Hollow Knight',
        genero: 'Metroidvania',
        plataforma: 'Nintendo Switch',
        precio: 14.99,
        stock: 50,
        descripcion: 'Aventura en 2D épica ambientada en Hallownest.',
        imagen: 'https://images.gog-statics.com/0c6f52990a07e64a27d89eaf923c1d4dbd444b649b4a13bd8e04e059c0e97ff0.jpg'
    }
];

const usuariosData = [
    {
        nombre: 'Admin',
        email: 'admin@gamestore.com',
        password: 'admin123',
        rol: 'admin'
    },
    {
        nombre: 'Cliente Demo',
        email: 'cliente@gamestore.com',
        password: 'cliente123',
        rol: 'cliente'
    }
];

const seedDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('[OK] Conectado a la base de datos');

        await sequelize.sync({ force: true });
        console.log('[OK] Tablas creadas\n');

        console.log('[INFO] Creando usuarios...');
        for (const data of usuariosData) {
            await Usuario.create(data);
            console.log(`[OK] ${data.nombre} (${data.email})`);
        }

        console.log('\n[INFO] Creando videojuegos...');
        for (const data of videojuegosData) {
            await Videojuego.create(data);
            console.log(`[OK] ${data.titulo}`);
        }

        console.log(`\n[SUCCESS] Base de datos poblada exitosamente`);
        console.log(`[INFO] ${usuariosData.length} usuarios creados`);
        console.log(`[INFO] ${videojuegosData.length} videojuegos creados`);
        console.log('\n[CREDENTIALS] Credenciales de prueba:');
        console.log('   Admin: admin@gamestore.com / admin123');
        console.log('   Cliente: cliente@gamestore.com / cliente123');
        
        process.exit(0);
    } catch (error) {
        console.error('[ERROR] Error:', error);
        process.exit(1);
    }
};

seedDatabase();