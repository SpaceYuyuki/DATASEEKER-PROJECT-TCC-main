USE cadastros_DS;

CREATE TABLE Dashboard (
  id_dashboard INT AUTO_INCREMENT PRIMARY KEY,
  nome_dashboard VARCHAR(100) NOT NULL,
  id_pessoal INT NULL,
  id_corp INT NULL,
  id_equipe INT NULL,

  CONSTRAINT chk_dashboard_criador CHECK (
    (id_pessoal IS NOT NULL AND id_corp IS NULL)
    OR (id_pessoal IS NULL AND id_corp IS NOT NULL)
  ),

  CONSTRAINT fk_dashboard_pessoal
    FOREIGN KEY (id_pessoal) REFERENCES Pessoal(id_pessoal),

  CONSTRAINT fk_dashboard_corp
    FOREIGN KEY (id_corp) REFERENCES Corporativo(id_corp),

  CONSTRAINT fk_dashboard_equipe
    FOREIGN KEY (id_equipe) REFERENCES Equipe(id_equipe)
) ENGINE=InnoDB;

CREATE TABLE Equipe_Membros (
  id_membro INT AUTO_INCREMENT PRIMARY KEY,
  id_equipe INT NOT NULL,
  id_pessoal INT NULL,
  id_corp INT NULL,

  CONSTRAINT chk_equipe_membro_conta CHECK (
    (id_pessoal IS NOT NULL AND id_corp IS NULL)
    OR (id_pessoal IS NULL AND id_corp IS NOT NULL)
  ),

  CONSTRAINT uq_equipe_membro_pessoal
    UNIQUE (id_equipe, id_pessoal),

  CONSTRAINT uq_equipe_membro_corp
    UNIQUE (id_equipe, id_corp),

  CONSTRAINT fk_equipe_membro_equipe
    FOREIGN KEY (id_equipe) REFERENCES Equipe(id_equipe),

  CONSTRAINT fk_equipe_membro_pessoal
    FOREIGN KEY (id_pessoal) REFERENCES Pessoal(id_pessoal),

  CONSTRAINT fk_equipe_membro_corp
    FOREIGN KEY (id_corp) REFERENCES Corporativo(id_corp)
) ENGINE=InnoDB;

ALTER TABLE Metas
  ADD CONSTRAINT fk_metas_dashboard
  FOREIGN KEY (id_dashboard) REFERENCES Dashboard(id_dashboard);