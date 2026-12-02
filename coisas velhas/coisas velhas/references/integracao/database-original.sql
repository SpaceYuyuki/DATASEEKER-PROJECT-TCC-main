livrariamer2CREATE DATABASE cadastros_DS;
USE cadastros_DS;

CREATE TABLE Equipe(
id_equipe INT AUTO_INCREMENT PRIMARY KEY;
nome_equipe VARCHAR(100);
); -- Essa parte eu preciso do layout da pagina de equipes

CREATE TABLE Projeto(); -- Fica na questão de envio de arquivo, mas eu vou fazer aqui a pesquisa de satisfação que vai ter na apresentação

CREATE TABLE Pessoal(
id_pessoal INT AUTO_INCREMENT PRIMARY KEY;
nome_pessoal VARCHAR(50);
email_pessoal VARCHAR(100);
senha_pessoal VARCHAR(100);
ROLE VARCHAR(20) DEFAULT 'user' -- Niveis de acesso: User, User_Corp (Usuario corporativo), Admin (nosso acesso como programador), Editor (Acesso com alguns privilegios)
);

CREATE TABLE Corporativo(
id_corp INT AUTO_INCREMENT PRIMARY KEY;
nome_corp VARCHAR(50);
email_corp VARCHAR(100);
senha_corp VARCHAR(100);
cargo VARCHAR(20);
empresa UNIQUE VARCHAR(200);
ROLE VARCHAR(20) DEFAULT 'user');

CREATE TABLE Contato(
id_chamado INT AUTO_INCREMENT PRIMARY KEY;
motivo_cont VARCHAR(30); -- Aqui vai ter a área de seleção das situações que podem ser denunciadas no site
detalhamento TEXT;
data_chamado DATETIME;
id_pessoal INT;
id_corp INT;
FOREIGN KEY (id_pessoal) REFERENCE Pessoal(id_pessoal);
FOREIGN KEY (id_corp) REFERENCE Pessoal(id_corp)
);

CREATE TABLE Metas(
id_meta INT AUTO_INCREMENT PRIMARY KEY;
ROLE VARCHAR(20) DEFAULT 'Não Alcançado'; -- Aqui vai ser entre três opções: Não Alcançado, Em Andamento e Alcançado
data_meta DATETIME;
mes_meta VARCHAR(30); -- Categoriza o mês.
id_projeto INT NOT NULL,
);

