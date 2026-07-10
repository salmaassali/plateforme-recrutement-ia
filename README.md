# 🚀 Backend — Plateforme de Recrutement Intelligente

API REST Node.js + Express + MySQL pour la plateforme de recrutement assistée par IA.

## Stack Technique
- **Runtime** : Node.js + Express.js
- **Base de données** : MySQL via Sequelize ORM
- **Auth** : JWT + bcryptjs
- **Upload** : Multer (PDF, JPEG, PNG)
- **Email** : Nodemailer
- **IA** : Appel HTTP vers microservice Python/FastAPI

## Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer les variables d'environnement
cp .env.example .env
# Modifier .env avec vos paramètres MySQL et email

# 3. Créer la base de données MySQL
mysql -u root -p -e "CREATE DATABASE recruitment_db;"

# 4. Démarrer le serveur
npm start
# Ou en mode développement avec rechargement automatique :
npm run dev
```

## Endpoints API

| Méthode | Route | Description | Rôle |
|---------|-------|-------------|------|
| POST | `/api/auth/register` | Inscription | Public |
| POST | `/api/auth/login` | Connexion | Public |
| GET | `/api/auth/me` | Mon profil | Tous |
| GET | `/api/offres` | Liste des offres | Public |
| POST | `/api/offres` | Créer une offre | RH |
| PUT | `/api/offres/:id` | Modifier une offre | RH |
| DELETE | `/api/offres/:id` | Supprimer une offre | RH |
| PATCH | `/api/offres/:id/fermer` | Fermer une offre | RH |
| POST | `/api/candidatures` | Postuler (+ upload) | CANDIDAT |
| GET | `/api/candidatures/moi` | Mes candidatures | CANDIDAT |
| GET | `/api/offres/:id/candidatures` | Tableau de bord RH | RH |
| PATCH | `/api/candidatures/:id/retenir` | Retenir candidat | RH |
| PATCH | `/api/candidatures/:id/refuser` | Refuser candidat | RH |
| GET | `/api/centres` | Liste des centres | Public |
| POST | `/api/centres` | Ajouter un centre | ADMIN |
| POST | `/api/convocations` | Générer convocation | RH |
| GET | `/api/convocations/moi` | Mes convocations | CANDIDAT |
| POST | `/api/convocations/:id/resultats` | Saisir notes | RH |
| GET | `/api/health` | Santé de l'API | Public |

## Structure du projet

```
src/
├── config/
│   ├── database.js          # Connexion MySQL (Sequelize)
│   └── models.js            # Tous les modèles et associations
├── middlewares/
│   ├── auth.middleware.js   # Vérification JWT
│   ├── role.middleware.js   # Contrôle des rôles
│   └── upload.middleware.js # Upload fichiers (Multer)
├── modules/
│   ├── auth/                # Register, login, me
│   ├── offres/              # CRUD offres d'emploi
│   ├── candidatures/        # Dépôt + tableau de bord
│   ├── centres/             # Gestion centres d'examen
│   └── convocations/        # Génération + résultats
├── services/
│   ├── ia.service.js        # Appel microservice IA
│   ├── affectation.service.js # Algorithme centre (Haversine)
│   └── email.service.js     # Envoi convocations
└── app.js                   # Point d'entrée Express
```

## Authentification

Toutes les routes protégées nécessitent un header :
```
Authorization: Bearer <votre_token_jwt>
```

## Upload de fichiers

Pour postuler à une offre, envoyer une requête `multipart/form-data` :
- `cv` : fichier PDF ou image (max 10 MB)
- `diplome` : fichier PDF ou image (max 10 MB)
- `offre_id` : identifiant de l'offre

## Flux de traitement IA

1. Candidat dépose son CV + diplôme → `POST /api/candidatures`
2. Le backend sauvegarde les fichiers et crée la candidature
3. L'analyse IA est déclenchée **en arrière-plan** (asynchrone)
4. Le microservice IA (Python/FastAPI sur port 8000) :
   - Extrait le texte (OCR ou parsing PDF)
   - Vérifie la cohérence nom/prénom entre CV et diplôme
   - Calcule le score de compatibilité avec les critères de l'offre
5. Le score est mis à jour en base de données
6. Le RH consulte le tableau de bord avec les candidats triés par score
