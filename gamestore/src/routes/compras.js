const express = require('express');
const router = express.Router();
const Compra = require('../models/Compra');
const Videojuego = require('../models/Videojuego');
const { requireAuth } = require('../middlewares/auth');

// POST /compras - Crear compra (requiere auth)
router.post('/', requireAuth, async (req, res) => {
    try {
        const videojuegoId = parseInt(req.body.videojuegoId, 10);
        const cantidad = parseInt(req.body.cantidad, 10) || 1;

        if (isNaN(videojuegoId) || isNaN(cantidad) || cantidad < 1) {
            const back = req.get('Referer') || `/videojuegos/${videojuegoId || ''}`;
            return res.status(400).redirect(back + (back.includes('?') ? '&' : '?') + 'error=Cantidad%20inv%C3%A1lida');
        }

        const videojuego = await Videojuego.findByPk(videojuegoId);

        if (!videojuego) {
            return res.status(404).send('Videojuego no encontrado');
        }

        if (videojuego.stock < cantidad) {
            const back = req.get('Referer') || `/videojuegos/${videojuegoId}`;
            return res.status(400).redirect(back + (back.includes('?') ? '&' : '?') + 'error=Stock%20insuficiente');
        }

        const total = videojuego.precio * cantidad;

        await Compra.create({
            usuarioId: req.auth.id,
            videojuegoId,
            cantidad,
            total
        });

        await videojuego.update({
            stock: videojuego.stock - cantidad
        });

        res.redirect('/compras/mis-compras');
    } catch (error) {
        console.error('Error al crear compra:', error);
        const back = req.get('Referer') || '/videojuegos';
        return res.status(500).redirect(back + (back.includes('?') ? '&' : '?') + 'error=Error%20al%20procesar%20compra');
    }
});

// GET /compras/mis-compras - Ver compras del usuario (agrupadas por videojuego)
router.get('/mis-compras', requireAuth, async (req, res) => {
    try {
        const compras = await Compra.findAll({
            where: { usuarioId: req.auth.id },
            include: [Videojuego],
            order: [['createdAt', 'DESC']]
        });

        // Convertir a JSON plano y agrupar por videojuego
        const comprasData = compras.map(c => {
            const compraJSON = c.toJSON();
            return {
                ...compraJSON,
                Videojuego: c.Videojuego ? c.Videojuego.toJSON() : null
            };
        });

        // Agrupar por videojuegoId
        const grouped = {};
        comprasData.forEach(c => {
            const vid = c.videojuegoId;
            if (!grouped[vid]) {
                grouped[vid] = {
                    videojuego: c.Videojuego,
                    videojuegoId: vid,
                    cantidad: 0,
                    total: 0
                };
            }
            grouped[vid].cantidad += Number(c.cantidad || 0);
            grouped[vid].total += Number(c.total || 0);
        });

        const groupedCompras = Object.values(grouped).map(g => ({
            ...g,
            total: Number(g.total).toFixed(2)
        }));

        const totalSpent = Object.values(grouped).reduce((acc, g) => acc + (g.total || 0), 0);
        const formattedTotal = `$${Number(totalSpent).toFixed(2)}`;

        res.render('compras/index', {
            compras: groupedCompras,
            title: 'Mis Compras',
            formattedTotal
        });
    } catch (error) {
        console.error('Error al cargar compras:', error);
        res.status(500).render('compras/index', {
            compras: [],
            title: 'Mis Compras',
            error: 'Error al cargar tus compras. Por favor intenta de nuevo más tarde.'
        });
    }
});

// POST /compras/:videojuegoId/decrement - Quitar una unidad
router.post('/:videojuegoId/decrement', requireAuth, async (req, res) => {
    const videojuegoId = parseInt(req.params.videojuegoId, 10);
    try {
        const videojuego = await Videojuego.findByPk(videojuegoId);
        if (!videojuego) return res.status(404).redirect('/compras/mis-compras');

        const compras = await Compra.findAll({
            where: { usuarioId: req.auth.id, videojuegoId },
            order: [['createdAt', 'DESC']]
        });

        if (!compras || compras.length === 0) {
            return res.redirect('/compras/mis-compras');
        }

        let adjusted = false;
        for (const c of compras) {
            if (c.cantidad > 1) {
                c.cantidad = c.cantidad - 1;
                c.total = c.cantidad * videojuego.precio;
                await c.save();
                adjusted = true;
                break;
            } else if (c.cantidad === 1) {
                await c.destroy();
                adjusted = true;
                break;
            }
        }

        if (adjusted) {
            await videojuego.update({ stock: videojuego.stock + 1 });
        }

        return res.redirect('/compras/mis-compras');
    } catch (error) {
        console.error('Error decrementando compra:', error);
        return res.status(500).redirect('/compras/mis-compras');
    }
});

// POST /compras/:videojuegoId/increment - Agregar una unidad
router.post('/:videojuegoId/increment', requireAuth, async (req, res) => {
    const videojuegoId = parseInt(req.params.videojuegoId, 10);
    try {
        const videojuego = await Videojuego.findByPk(videojuegoId);
        if (!videojuego) return res.status(404).redirect('/compras/mis-compras');

        // Verificar que hay stock disponible
        if (videojuego.stock < 1) {
            return res.redirect('/compras/mis-compras');
        }

        // Buscar la compra más reciente para este videojuego y usuario
        const compra = await Compra.findOne({
            where: { usuarioId: req.auth.id, videojuegoId },
            order: [['createdAt', 'DESC']]
        });

        if (!compra) {
            return res.redirect('/compras/mis-compras');
        }

        // Incrementar cantidad
        compra.cantidad = compra.cantidad + 1;
        compra.total = compra.cantidad * videojuego.precio;
        await compra.save();

        // Reducir stock
        await videojuego.update({ stock: videojuego.stock - 1 });

        return res.redirect('/compras/mis-compras');
    } catch (error) {
        console.error('Error incrementando compra:', error);
        return res.status(500).redirect('/compras/mis-compras');
    }
});

// POST /compras/:videojuegoId/remove - Eliminar todas las unidades de ese videojuego
router.post('/:videojuegoId/remove', requireAuth, async (req, res) => {
    const videojuegoId = parseInt(req.params.videojuegoId, 10);
    try {
        const videojuego = await Videojuego.findByPk(videojuegoId);
        if (!videojuego) return res.status(404).redirect('/compras/mis-compras');

        const compras = await Compra.findAll({ 
            where: { usuarioId: req.auth.id, videojuegoId } 
        });
        
        if (!compras || compras.length === 0) {
            return res.redirect('/compras/mis-compras');
        }

        const totalToRestore = compras.reduce((acc, c) => acc + (c.cantidad || 0), 0);

        await Compra.destroy({ 
            where: { usuarioId: req.auth.id, videojuegoId } 
        });

        await videojuego.update({ stock: videojuego.stock + totalToRestore });

        return res.redirect('/compras/mis-compras');
    } catch (error) {
        console.error('Error eliminando compras:', error);
        return res.status(500).redirect('/compras/mis-compras');
    }
});

module.exports = router;