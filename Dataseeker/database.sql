CREATE DATABASE cadastros_DS; -- A tabela ja ta dropada
USE cadastros_DS;

CREATE TABLE Equipe (
  id_equipe INT AUTO_INCREMENT PRIMARY KEY,
  nome_equipe VARCHAR(100)
);

-- Definir as colunas antes de criar a tabela Projeto.
-- CREATE TABLE Projeto (...);

CREATE TABLE Pessoal (
  id_pessoal INT AUTO_INCREMENT PRIMARY KEY,
  nome_pessoal VARCHAR(50),
  email_pessoal VARCHAR(100),
  senha_pessoal VARCHAR(100),
  `ROLE` VARCHAR(20) DEFAULT 'user'
);

CREATE TABLE Corporativo (
  id_corp INT AUTO_INCREMENT PRIMARY KEY,
  nome_corp VARCHAR(50),
  email_corp VARCHAR(100),
  senha_corp VARCHAR(100),
  cargo VARCHAR(20),
  empresa VARCHAR(200) UNIQUE,
  `ROLE` VARCHAR(20) DEFAULT 'user'
);

CREATE TABLE Contato (
  id_chamado INT AUTO_INCREMENT PRIMARY KEY,
  motivo_cont VARCHAR(30),
  detalhamento TEXT,
  data_chamado DATETIME,
  id_pessoal INT,
  id_corp INT,
  FOREIGN KEY (id_pessoal) REFERENCES Pessoal(id_pessoal),
  FOREIGN KEY (id_corp) REFERENCES Corporativo(id_corp)
);

CREATE TABLE Metas (
  id_meta INT AUTO_INCREMENT PRIMARY KEY,
  `ROLE` VARCHAR(20) DEFAULT 'Não Alcançado',
  data_meta DATETIME,
  mes_meta VARCHAR(30),
  id_projeto INT NOT NULL
);

ALTER TABLE Metas
  ADD COLUMN nome_meta VARCHAR(100) NULL,
  ADD COLUMN id_dashboard INT NULL,
  ADD INDEX idx_metas_dashboard_nome (id_dashboard, nome_meta);