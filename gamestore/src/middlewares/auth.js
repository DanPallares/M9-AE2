const jwt = require('jsonwebtoken');

// Middleware para extraer usuario del JWT (no bloquea)
const currentUser = (req, res, next) => {
    const token = req.cookies.auth;
    
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.auth = decoded;
        } catch (error) {
            req.auth = null;
        }
    } else {
        req.auth = null;
    }
    
    next();
};

// Middleware para rutas protegidas (bloquea si no hay auth)
const requireAuth = (req, res, next) => {
    if (!req.auth) {
        return res.status(401).redirect('/auth/login');
    }
    next();
};

// Middleware para verificar rol de admin
const requireAdmin = (req, res, next) => {
    if (!req.auth || req.auth.rol !== 'admin') {
        return res.status(403).send('Acceso denegado. Se requiere rol de administrador.');
    }
    next();
};

module.exports = {
    currentUser,
    requireAuth,
    requireAdmin
};
