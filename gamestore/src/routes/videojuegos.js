const express = require('express');
const router = express.Router();
const Videojuego = require('../models/Videojuego');

// Listar todos los videojuegos
router.get('/', async (req, res) => {
    try {
        const videojuegos = await Videojuego.findAll({
            order: [['createdAt', 'DESC']]
        });
        
        // Convertir a JSON plano para Handlebars
        const videojuegosData = videojuegos.map(v => v.toJSON());
        
        res.render('videojuegos/index', { 
            videojuegos: videojuegosData,
            title: 'Catálogo de Videojuegos'
        });
    } catch (error) {
        console.error('Error al obtener videojuegos:', error);
        res.status(500).send('Error al cargar los videojuegos');
    }
});

// Formulario para crear nuevo videojuego
router.get('/nuevo', (req, res) => {
    res.render('videojuegos/form', { 
        videojuego: {},
        title: 'Agregar Nuevo Videojuego',
        action: '/videojuegos',
        method: 'POST'
    });
});

// Ver detalle de un videojuego
router.get('/:id', async (req, res) => {
    try {
        const videojuego = await Videojuego.findByPk(req.params.id);
        
        if (!videojuego) {
            return res.status(404).send('Videojuego no encontrado');
        }
        
        res.render('videojuegos/detalle', { 
            videojuego: videojuego.toJSON(),
            title: videojuego.titulo,
            error: req.query.error || null
        });
    } catch (error) {
        console.error('Error al obtener videojuego:', error);
        res.status(500).send('Error al cargar el videojuego');
    }
});

// Crear videojuego
router.post('/', async (req, res) => {
    try {
        const videojuego = await Videojuego.create(req.body);
        res.redirect(`/videojuegos/${videojuego.id}`);
    } catch (error) {
        console.error('Error al crear videojuego:', error);
        res.status(400).render('videojuegos/form', {
            videojuego: req.body,
            title: 'Agregar Nuevo Videojuego',
            action: '/videojuegos',
            method: 'POST',
            error: error.message
        });
    }
});

// Formulario de edición
router.get('/:id/editar', async (req, res) => {
    try {
        const videojuego = await Videojuego.findByPk(req.params.id);
        
        if (!videojuego) {
            return res.status(404).send('Videojuego no encontrado');
        }
        
        res.render('videojuegos/form', {
            videojuego: videojuego.toJSON(),
            title: `Editar ${videojuego.titulo}`,
            action: `/videojuegos/${videojuego.id}?_method=PUT`,
            method: 'POST'
        });
    } catch (error) {
        console.error('Error al cargar formulario de edición:', error);
        res.status(500).send('Error al cargar el formulario');
    }
});

// Actualizar videojuego
router.put('/:id', async (req, res) => {
    try {
        const videojuego = await Videojuego.findByPk(req.params.id);
        
        if (!videojuego) {
            return res.status(404).send('Videojuego no encontrado');
        }
        
        await videojuego.update(req.body);
        res.redirect(`/videojuegos/${videojuego.id}`);
    } catch (error) {
        console.error('Error al actualizar videojuego:', error);
        res.status(400).render('videojuegos/form', {
            videojuego: req.body,
            title: 'Editar Videojuego',
            action: `/videojuegos/${req.params.id}?_method=PUT`,
            method: 'POST',
            error: error.message
        });
    }
});

// Eliminar videojuego
router.delete('/:id', async (req, res) => {
    try {
        const videojuego = await Videojuego.findByPk(req.params.id);
        
        if (!videojuego) {
            return res.status(404).json({ error: 'Videojuego no encontrado' });
        }
        
        await videojuego.destroy();
        res.redirect('/videojuegos');
    } catch (error) {
        console.error('Error al eliminar videojuego:', error);
        res.status(500).json({ error: 'Error al eliminar el videojuego' });
    }
});

module.exports = router;