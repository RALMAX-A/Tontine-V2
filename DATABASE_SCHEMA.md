# Schéma de Base de Données MySQL pour l'Application Tontine

Ce document contient les instructions SQL nécessaires pour créer toutes les tables requises pour le projet Tontine V2. 
Exécutez ces instructions sur votre serveur MySQL pour configurer la base de données.

## Création de la Base de Données

```sql
CREATE DATABASE IF NOT EXISTS tontine_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tontine_db;
```

## Tables

### 1. utilisateurs (users)
Stocke les informations sur tous les membres/administrateurs de la plateforme tontine.

```sql
CREATE TABLE utilisateurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(50) NOT NULL,
    prenom VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telephone VARCHAR(20),
    mot_de_passe VARCHAR(255) NOT NULL,
    role ENUM('admin', 'membre') NOT NULL DEFAULT 'membre',
    statut ENUM('actif', 'inactif', 'suspendu') NOT NULL DEFAULT 'actif',
    date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
    date_modification DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Relations :**
- Un utilisateur peut appartenir à plusieurs groupes (à travers la table `groupes_membres`)
- Un utilisateur peut recevoir plusieurs paiements (à travers la table `paiements` en tant que bénéficiaire)
- Un utilisateur peut effectuer plusieurs cotisations (à travers la table `cotisations`)

### 2. groupes
Représente un groupe tontine (ou "tontine") avec ses paramètres.

```sql
CREATE TABLE groupes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    description TEXT,
    montant_cotisation DECIMAL(15,2) NOT NULL,
    devise VARCHAR(10) NOT NULL DEFAULT 'XAF',
    date_debut DATE NOT NULL,
    date_fin DATE NULL,
    statut ENUM('actif', 'termine', 'annule') NOT NULL DEFAULT 'actif',
    date_creation DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Relations :**
- Un groupe contient plusieurs utilisateurs (à travers la table `groupes_membres`)
- Un groupe a plusieurs cycles (à travers la table `cycles`)
- Un groupe reçoit plusieurs cotisations (à travers la table `cotisations`)
- Un groupe effectue plusieurs paiements (à travers la table `paiements`)

### 3. groupes_membres
Relation plusieurs-à-plusieurs entre utilisateurs et groupes, avec des métadonnées supplémentaires.

```sql
CREATE TABLE groupes_membres (
    id INT PRIMARY KEY AUTO_INCREMENT,
    groupe_id INT NOT NULL,
    utilisateur_id INT NOT NULL,
    date_adhesion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    est_actif BOOLEAN NOT NULL DEFAULT TRUE,
    position INT NULL COMMENT 'Position dans la rotation de paiement (cycle)',
    UNIQUE KEY uk_groupe_utilisateur (groupe_id, utilisateur_id),
    FOREIGN KEY (groupe_id) REFERENCES groupes(id) ON DELETE CASCADE,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Relations :**
- Lie un groupe à un utilisateur (relation plusieurs-à-plusieurs)
- Chaque enregistrement représente l'appartenance d'un utilisateur à un groupe
- Stocke la position de l'utilisateur dans le cycle de paiement

### 4. cycles
Représente un cycle de paiement au sein d'un groupe. Chaque cycle distribue le total de la cagnotte à un membre.

```sql
CREATE TABLE cycles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    groupe_id INT NOT NULL,
    numero_cycle INT NOT NULL,
    date_debut DATE NOT NULL,
    date_fin DATE NULL,
    statut ENUM('en_cours', 'termine') NOT NULL DEFAULT 'en_cours',
    date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_groupe_cycle (groupe_id, numero_cycle),
    FOREIGN KEY (groupe_id) REFERENCES groupes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Relations :**
- Un cycle appartient à un groupe (clé étrangère groupe_id)
- Un groupe possède plusieurs cycles (un groupe → plusieurs cycles)
- Un cycle a plusieurs cotisations (à travers la table `cotisations`)
- Un cycle a un seul paiement (à travers la table `paiements`)

### 5. cotisations
Enregistre chaque cotisation d'un membre pour un cycle spécifique.

```sql
CREATE TABLE cotisations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    groupe_id INT NOT NULL,
    utilisateur_id INT NOT NULL,
    numero_cycle INT NOT NULL,
    montant DECIMAL(15,2) NOT NULL,
    date_paiement DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    methode_paiement ENUM('espece', 'virement_bancaire', 'argent_mobile') NOT NULL DEFAULT 'espece',
    statut ENUM('en_attente', 'payee', 'en_retard') NOT NULL DEFAULT 'payee',
    date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (groupe_id) REFERENCES groupes(id) ON DELETE CASCADE,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (groupe_id, utilisateur_id) REFERENCES groupes_membres(groupe_id, utilisateur_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Relations :**
- Une cotisation appartient à un groupe (clé étrangère groupe_id)
- Une cotisation est effectuée par un utilisateur (clé étrangère utilisateur_id)
- Une cotisation appartient à un cycle spécifique (numero_cycle + groupe_id)
- Une cotisation doit correspondre à un enregistrement valide dans `groupes_membres` (clé étrangère composée)

### 6. paiements (distributions)
Enregistre le paiement donné au membre bénéficiaire pour chaque cycle.

```sql
CREATE TABLE paiements (
    id INT PRIMARY KEY AUTO_INCREMENT,
    groupe_id INT NOT NULL,
    numero_cycle INT NOT NULL,
    beneficiaire_utilisateur_id INT NOT NULL,
    montant DECIMAL(15,2) NOT NULL,
    date_paiement DATETIME NOT NULL,
    statut ENUM('en_attente', 'payee') NOT NULL DEFAULT 'payee',
    date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (groupe_id) REFERENCES groupes(id) ON DELETE CASCADE,
    FOREIGN KEY (beneficiaire_utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Relations :**
- Un paiement appartient à un groupe (clé étrangère groupe_id)
- Un paiement est attribué à un utilisateur bénéficiaire (clé étrangère beneficiaire_utilisateur_id)
- Un paiement appartient à un cycle spécifique (numero_cycle + groupe_id)
- Un cycle a exactement un paiement (un cycle → un paiement)

### 7. parametres_application (Optionnel)
Stocke les paramètres configurables comme le nom de la plateforme, les informations de contact, etc.

```sql
CREATE TABLE parametres_application (
    id INT PRIMARY KEY AUTO_INCREMENT,
    `cle` VARCHAR(100) NOT NULL UNIQUE,
    `valeur` TEXT,
    date_modification DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**Relations :**
- Table indépendante utilisée pour stocker la configuration de l'application

## Indexes pour les Performances

```sql
-- Déjà couverts par les contraintes UNIQUE/PRIMARY KEY, mais index explicites :
CREATE INDEX idx_utilisateurs_email ON utilisateurs(email);
CREATE INDEX idx_groupes_statut ON groupes(statut);
CREATE INDEX idx_groupes_membres_groupe ON groupes_membres(groupe_id);
CREATE INDEX idx_groupes_membres_utilisateur ON groupes_membres(utilisateur_id);
CREATE INDEX idx_cotisations_groupe_cycle ON cotisations(groupe_id, numero_cycle);
CREATE INDEX idx_cotisations_utilisateur ON cotisations(utilisateur_id);
CREATE INDEX idx_paiements_groupe_cycle ON paiements(groupe_id, numero_cycle);
```

## Exemple de Données (Optionnel)

```sql
-- Insertion d'un utilisateur administrateur (mot de passe: admin123 -> hash avec bcrypt ou similaire)
INSERT INTO utilisateurs (nom, prenom, email, mot_de_passe, role) VALUES
('Ouattara', 'Ariel', 'angearielouattara@gmail.com', '123', 'admin');

-- Insertion d'un groupe exemple
INSERT INTO groupes (nom, description, montant_cotisation, date_debut) VALUES
('Tontine Famille OUATTARA', 'Tontine familiale traditionnelle', 50000, '2026-01-01');

-- Ajout de membres au groupe (exemple)
INSERT INTO groupes_membres (groupe_id, utilisateur_id, position) VALUES
(1, 4, 1),
(1, 5, 2),
(1, 6, 3);
-- (En supposant que les ids utilisateurs 2,3,4 existent)

-- Premier cycle
INSERT INTO cycles (groupe_id, numero_cycle, date_debut, statut) VALUES
(1, 1, '2026-01-01', 'en_cours');

-- Cotisations pour le cycle 1
INSERT INTO cotisations (groupe_id, utilisateur_id, numero_cycle, montant, statut) VALUES
(1, 4, 1, 50000, 'payee'),
(1, 5, 1, 50000, 'payee'),
(1, 6, 1, 50000, 'payee');

-- Paiement pour le cycle 1 (bénéficiaire utilisateur_id = 2)
INSERT INTO paiements (groupe_id, numero_cycle, beneficiaire_utilisateur_id, montant, date_paiement, statut) VALUES
(1, 1, 4, 150000, NOW(), 'payee');
```

-- 3 lignes d'exemple pour la table utilisateurs avec mot de passe en clair '123'
INSERT INTO utilisateurs (nom, prenom, email, telephone, mot_de_passe, role, statut) VALUES
('Dupont', 'Jean', 'jean.dupont@example.com', '0123456789', '123', 'membre', 'actif'),
('Martin', 'Sophie', 'sophie.martin@example.com', '0987654321', '123', 'membre', 'actif'),
('Bernard', 'Pierre', 'pierre.bernard@example.com', '0555555555', '123', 'admin', 'actif');

## Notes Importantes

- Les relations entre les tables sont établies grâce aux clés étrangères (FOREIGN KEY)
- La table `groupes_membres` représente la relation plusieurs-à-plusieurs entre `utilisateurs` et `groupes`
- La table `cotisations` lie un `utilisateur`, un `groupe` et un `numero_cycle` spécifique
- La table `paiements` lie un `groupe`, un `numero_cycle` et un `utilisateur` bénéficiaire
- Chaque cycle d'un groupe a exactement un paiement mais peut avoir plusieurs cotisations (une par membre)
- Ajustez les types de données et les tailles selon vos besoins spécifiques
- Les mots de passe doivent être hachés avec un algorithme puissant (bcrypt, argon2) avant stockage
- Assurez-vous d'avoir des procédures de sauvegarde et de maintenance appropriées

--
Schéma généré pour le projet Tontine V2.