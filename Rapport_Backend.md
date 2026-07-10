# Rapport de Développement Backend - Plateforme de Recrutement IA

## 1. Technologies Utilisées
Pour assurer un socle robuste, performant et évolutif, les technologies suivantes ont été mises en place :
- **Node.js & Express.js** : Pour la création du serveur et de l'API RESTful (rapide, asynchrone, idéal pour ce type d'architecture).
- **MySQL & Sequelize (ORM)** : Pour la base de données relationnelle. L'ORM Sequelize permet de gérer les modèles et les relations directement depuis le code JavaScript sans écrire de requêtes SQL brutes.
- **JSON Web Token (JWT) & Bcrypt** : Pour la sécurité. Bcrypt hache les mots de passe avant l'insertion en base, et JWT sécurise les routes de l'API (authentification stateless).
- **Multer** : Pour la gestion de l'upload des fichiers (CV en PDF, diplômes) envoyés par l'application mobile.
- **Swagger UI (swagger-jsdoc)** : Pour la génération automatique de la documentation interactive de l'API.
- **Jest & Supertest** : Pour la mise en place de tests unitaires automatisés afin de garantir la fiabilité du code.

## 2. Ce Qui a Été Réalisé (Mon Travail)

### A. Conception et Modélisation de la Base de Données
- Création dynamique des tables via Sequelize : `Users`, `CandidatProfiles`, `Offres`, `Candidatures`, `CentresExamen` et `Convocations`.
- Mise en place des relations (Clés étrangères) et des comportements de suppression en cascade.

### B. Authentification et Gestion des Rôles
- Développement des routes d'inscription (`/api/auth/register`) et de connexion (`/api/auth/login`).
- Création de *Middlewares* pour vérifier les permissions selon 3 rôles distincts : **CANDIDAT**, **RH**, et **ADMIN**.

### C. Développement des Modules Métiers (Endpoints API)
J'ai fourni tous les points d'entrée nécessaires pour le Front-end et le Mobile :
- **Offres** : Routes pour créer (RH), modifier, lister et supprimer des offres d'emploi.
- **Candidatures** : Routes permettant aux candidats de postuler (avec upload de CV/Diplôme) et aux RH d'accepter/refuser ces candidatures.
- **Centres & Convocations** : Routes pour gérer les lieux d'examen, générer des convocations pour les candidats retenus, et saisir les notes finales.

### D. Préparation pour le Microservice IA
- Mise en place du service `ia.service.js` qui utilise *Axios* pour envoyer (de manière asynchrone) les CV au futur microservice Python.
- Intégration de l'algorithme de calcul de distance géographique (Haversine) pour attribuer automatiquement le centre d'examen le plus proche du candidat.

### E. Fiabilisation et Documentation
- **Swagger** : Mise en place d'une interface web accessible sur `/api-docs` listant toutes les routes, leurs paramètres, et permettant aux autres développeurs de les tester directement.
- **Tests** : Écriture de scripts de *Seeding* (génération de fausses données) et de tests unitaires (Jest) pour s'assurer que l'authentification et les routes fonctionnent sans bug.
