const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET / - Listar todos os produtos
router.get('/', async function(req, res, next) {
    try {
        const [produtos] = await db.query(
            'SELECT * FROM produtos ORDER BY id DESC'
        );

        res.render('index', {
            titulo: 'Sistema de Cadastro de Produtos',
            produtos: produtos
        });

    } catch (erro) {
        next(erro);
    }
});

module.exports = router;