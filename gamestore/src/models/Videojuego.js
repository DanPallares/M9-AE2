const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Videojuego = sequelize.define('Videojuego', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo: {
        type: DataTypes.STRING(200),
        allowNull: false,
        validate: {
            notEmpty: { msg: 'El título es obligatorio' }
        }
    },
    genero: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: { msg: 'El género es obligatorio' }
        }
    },
    plataforma: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: { msg: 'La plataforma es obligatoria' }
        }
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
            min: { args: [0], msg: 'El precio debe ser mayor o igual a 0' }
        }
    },
    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: {
            min: { args: [0], msg: 'El stock no puede ser negativo' }
        }
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    imagen: {
        type: DataTypes.STRING(500),
        allowNull: true,
        defaultValue: 'https://via.placeholder.com/300x400?text=Sin+Imagen'
    }
}, {
    tableName: 'videojuegos',
    timestamps: true
});

module.exports = Videojuego;