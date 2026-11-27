const express = require('express');
const router = express.Router();
const db = require('../config/db');

// POST /itens - Cadastrar novo produto
router.post('/', async function(req, res, next) {
    try {
        const { nome, descricao, preco, quantidade } = req.body;

        if (
            !nome || !descricao ||
            preco === '' || preco === undefined ||
            quantidade === '' || quantidade === undefined
        ) {
            return res.status(400).send(
                'Todos os campos são obrigatórios.'
            );
        }

        const valor = Number(preco);
        const estoque = Number(quantidade);

        if (
            !Number.isFinite(valor) || valor <= 0 ||
            !Number.isInteger(estoque) || estoque < 0
        ) {
            return res.status(400).send(
                'Informe um preço positivo e uma quantidade inteira não negativa.'
            );
        }

        await db.execute(
            `INSERT INTO produtos
            (nome, descricao, preco, quantidade)
            VALUES (?, ?, ?, ?)`,
            [nome.trim(), descricao.trim(), valor, estoque]
        );

        res.redirect('/');

    } catch (erro) {
        next(erro);
    }
});

module.exports = router;