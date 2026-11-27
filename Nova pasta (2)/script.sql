CREATE DATABASE IF NOT EXISTS sistema_produtos;

USE sistema_produtos;

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT NOT NULL
);

INSERT INTO produtos (nome, descricao, preco, quantidade)
VALUES
('Notebook Dell', 'Notebook para uso profissional', 3500.00, 10),
('Mouse Logitech', 'Mouse sem fio USB', 120.00, 25),
('Teclado Mecânico', 'Teclado mecânico RGB', 250.00, 15);