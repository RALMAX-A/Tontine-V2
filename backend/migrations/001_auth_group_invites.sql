USE db_tontine;

ALTER TABLE utilisateurs
    ADD COLUMN username VARCHAR(30) NULL AFTER id;

UPDATE utilisateurs
SET username = CONCAT('membre_', id)
WHERE username IS NULL OR username = '';

ALTER TABLE utilisateurs
    MODIFY COLUMN username VARCHAR(30) NOT NULL,
    ADD UNIQUE INDEX uq_utilisateurs_username (username);

ALTER TABLE groupes
    ADD COLUMN frequence ENUM('hebdomadaire', 'mensuel') NOT NULL DEFAULT 'mensuel',
    ADD COLUMN code_invitation CHAR(12) NULL;

UPDATE groupes
SET code_invitation = UPPER(SUBSTRING(SHA2(CONCAT(UUID(), RAND()), 256), 1, 12))
WHERE code_invitation IS NULL;

ALTER TABLE groupes
    MODIFY COLUMN code_invitation CHAR(12) NOT NULL,
    ADD UNIQUE INDEX uq_groupes_code_invitation (code_invitation);
