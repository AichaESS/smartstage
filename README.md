# SmartStage — TP n°2 (NestJS, Prisma & React)

* **Étudiant(e) :** Aicha ESSRITI
* **Filière :** Bachelor 2IADS — EST Béni Mellal
* **Module :** M117 - Architecture Web pour IA

## Structure du projet
* `database/smartstage.sql` : Script SQL de création de la base de données `smartstage` et de la table `stages`.
* `smartstage-api/` : API REST développée avec NestJS et Prisma (port `3000`).
* `smartstage/` : Interface Front-end développée avec React et Tailwind CSS (port `5173`).

## Étapes de lancement

### 1. Base de données (MySQL / XAMPP)
1. Démarrer **Apache** et **MySQL** dans XAMPP.
2. Ouvrir `http://localhost/phpmyadmin` et importer ou exécuter le fichier `database/smartstage.sql`.

### 2. Back-end (NestJS + Prisma)
```bash
cd smartstage-api
pnpm install
# Créer un fichier .env à partir de .env.example en renseignant DATABASE_URL
pnpm exec prisma generate
pnpm run start:dev