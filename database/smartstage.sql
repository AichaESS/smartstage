CREATE DATABASE IF NOT EXISTS smartstage CHARACTER SET utf8mb4;
USE smartstage;

CREATE TABLE IF NOT EXISTS stages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(150) NOT NULL,
  entreprise VARCHAR(100) NOT NULL,
  ville VARCHAR(100) NOT NULL,
  domaine VARCHAR(100) NOT NULL,
  duree VARCHAR(50) NOT NULL,
  description TEXT NOT NULL
);

INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
('Stage React', 'WebTech', 'Casablanca', 'Développement Web', '3 mois', 'Frontend React'),
('Stage Data Science', 'DataLab', 'Rabat', 'Intelligence Artificielle', '4 mois', 'Analyse de données');