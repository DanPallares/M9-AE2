const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// GET /auth/register - Formulario de registro
router.get('/register', (req, res) => {
    res.render('auth/register', { title: 'Registro' });
});

// POST /auth/register - Crear usuario
router.post('/register', async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        
        const usuario = await Usuario.create({
            nombre,
            email,
            password,
            rol: 'cliente'
        });
        
        res.redirect('/auth/login');
    } catch (error) {
        console.error('Error en registro:', error);
        res.status(400).render('auth/register', {
            title: 'Registro',
            error: 'Error al crear usuario. El email puede estar en uso.'
        });
    }
});

// GET /auth/login - Formulario de login
router.get('/login', (req, res) => {
    res.render('auth/login', { title: 'Iniciar Sesión' });
});

// POST /auth/login - Autenticar usuario
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const usuario = await Usuario.findOne({ where: { email } });
        
        if (!usuario) {
            return res.status(401).render('auth/login', {
                title: 'Iniciar Sesión',
                error: 'Email o contraseña incorrectos'
            });
        }
        
        const passwordValido = await usuario.compararPassword(password);
        
        if (!passwordValido) {
            return res.status(401).render('auth/login', {
                title: 'Iniciar Sesión',
                error: 'Email o contraseña incorrectos'
            });
        }
        
        // Crear JWT
        const token = jwt.sign(
            { 
                id: usuario.id, 
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol 
            },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        
        // Guardar en cookie
        res.cookie('auth', token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 dias
        });
        
        res.redirect('/videojuegos');
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).render('auth/login', {
            title: 'Iniciar Sesión',
            error: 'Error al iniciar sesión'
        });
    }
});

// GET /auth/logout - Cerrar sesion
router.get('/logout', (req, res) => {
    // Borrar cookie principal y cualquier cookie legacy llamada 'token'
    res.clearCookie('auth', { path: '/' });
    res.clearCookie('token', { path: '/' });
    res.redirect('/videojuegos');
});

module.exports = router;