const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const { requireAuth } = require('../middlewares/auth');

// POST /reviews - Crear review (requiere auth)
router.post('/', requireAuth, async (req, res) => {
    try {
        const { videojuegoId, calificacion, comentario } = req.body;
        
        await Review.create({
            videojuegoId,
            usuarioId: req.auth.id,
            calificacion,
            comentario
        });
        
        res.redirect(`/videojuegos/${videojuegoId}`);
    } catch (error) {
        console.error('Error al crear review:', error);
        res.status(500).send('Error al crear review');
    }
});

module.exports = router;