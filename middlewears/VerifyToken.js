const jwt = require('jsonwebtoken');

const SECRET = '24091985';

/* MIDDLEWARE JWT */
function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            error: 'Token nao enviado'
        });
    }
    /* REMOVE "Bearer " */
    const token = authHeader.split(' ')[1];
    try {
        /* VALIDA TOKEN */
        const decoded = jwt.verify(token, SECRET);
        console.log(decoded);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({
            error: 'Token inválido'
        });
    }
}

module.exports = verifyToken;