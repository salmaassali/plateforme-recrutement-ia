# 📚 Documentation API - Plateforme de Recrutement IA

**Serveur API** : `http://localhost:3000` (Développement)  
**Documentation interactive** : `http://localhost:3000/api-docs` (Swagger)

---

## 🔐 Authentification

Tous les endpoints protégés nécessitent un token JWT dans l'en-tête :

```
Authorization: Bearer <token>
```

### 1. Inscription
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "motdepasse123",
  "nom": "Dupont",
  "prenom": "Jean",
  "role": "CANDIDAT"  // ou "RH" ou "ADMIN"
}

Response (201):
{
  "message": "Compte créé avec succès.",
  "user": { "id": 1, "email": "user@example.com", "role": "CANDIDAT" },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Connexion
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "motdepasse123"
}

Response (200):
{
  "message": "Connecté avec succès.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 🏢 Endpoints - Offres d'Emploi

### GET /api/offres
Récupère toutes les offres ouvertes (public)

```
GET /api/offres

Response (200):
{
  "offres": [
    {
      "id": 1,
      "titre": "Développeur Python",
      "description": "...",
      "competences_requises": [{"nom":"Python","poids":30}],
      "diplome_requis": "Bac+2",
      "experience_requise": 2,
      "statut": "OUVERTE",
      "createdAt": "2026-07-10T10:00:00Z"
    }
  ]
}
```

### POST /api/offres
Crée une offre (RH/ADMIN)

```
POST /api/offres
Authorization: Bearer <token>
Content-Type: application/json

{
  "titre": "Développeur Python",
  "description": "Rejoignez notre équipe...",
  "competences_requises": [
    {"nom":"Python","poids":30},
    {"nom":"SQL","poids":20}
  ],
  "diplome_requis": "Bac+2",
  "experience_requise": 2
}

Response (201):
{
  "message": "Offre créée avec succès.",
  "offre": { "id": 1, "titre": "...", ... }
}
```

### GET /api/offres/:id
Récupère les détails d'une offre

```
GET /api/offres/1

Response (200):
{
  "offre": { "id": 1, "titre": "...", ... }
}
```

### PUT /api/offres/:id
Modifie une offre (RH/ADMIN - propriétaire)

```
PUT /api/offres/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "titre": "Nouveau titre",
  "description": "..."
}

Response (200):
{
  "message": "Offre mise à jour.",
  "offre": { ... }
}
```

### PATCH /api/offres/:id/fermer
Ferme une offre (RH/ADMIN - propriétaire)

```
PATCH /api/offres/1/fermer
Authorization: Bearer <token>

Response (200):
{
  "message": "Offre fermée.",
  "offre": { "statut": "FERMEE", ... }
}
```

---

## 📋 Endpoints - Candidatures

### POST /api/candidatures
Postuler à une offre (avec CV + Diplôme)

```
POST /api/candidatures
Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
- offre_id: 1
- cv: <fichier PDF/JPG/PNG>
- diplome: <fichier PDF/JPG/PNG>

Response (201):
{
  "message": "Candidature déposée. Fichiers uploadés sur Cloudinary.",
  "candidature": {
    "id": 5,
    "candidat_id": 10,
    "offre_id": 1,
    "statut": "EN_ANALYSE",
    "cv_url": "https://res.cloudinary.com/...",
    "diplome_url": "https://res.cloudinary.com/..."
  }
}
```

### GET /api/candidatures/moi
Voir mes candidatures (CANDIDAT)

```
GET /api/candidatures/moi
Authorization: Bearer <token>

Response (200):
{
  "candidatures": [
    {
      "id": 5,
      "statut": "ANALYSEE",
      "score_compatibilite": 85.5,
      "cv_path": "https://res.cloudinary.com/...",
      "diplome_path": "https://res.cloudinary.com/...",
      "offre": {
        "titre": "Développeur Python",
        "description": "..."
      }
    }
  ]
}
```

### GET /api/offres/:offre_id/candidatures
Voir les candidatures pour une offre (RH/ADMIN)

```
GET /api/offres/1/candidatures
Authorization: Bearer <token>

Response (200):
{
  "candidatures": [
    {
      "id": 5,
      "candidat": { "nom": "Dupont", "prenom": "Jean", "email": "..." },
      "statut": "ANALYSEE",
      "score_compatibilite": 85.5,
      "cv_path": "...",
      "diplome_path": "..."
    }
  ]
}
```

### GET /api/candidatures/:id
Détails d'une candidature

```
GET /api/candidatures/5
Authorization: Bearer <token>

Response (200):
{
  "candidature": {
    "id": 5,
    "candidat": { ... },
    "offre": { ... },
    "statut": "ANALYSEE",
    "score_compatibilite": 85.5,
    "details_score": {
      "competences_match": 80,
      "experience": 90,
      "diplome": 85
    }
  }
}
```

### PATCH /api/candidatures/:id/accepter
Accepter une candidature (RH/ADMIN)

```
PATCH /api/candidatures/5/accepter
Authorization: Bearer <token>

Response (200):
{
  "message": "Candidature acceptée.",
  "candidature": { "statut": "RETENUE", ... }
}
```

### PATCH /api/candidatures/:id/refuser
Refuser une candidature (RH/ADMIN)

```
PATCH /api/candidatures/5/refuser
Authorization: Bearer <token>

Response (200):
{
  "message": "Candidature refusée.",
  "candidature": { "statut": "REFUSEE", ... }
}
```

---

## 🏫 Endpoints - Centres d'Examen

### GET /api/centres
Récupère tous les centres d'examen (public)

```
GET /api/centres

Response (200):
{
  "centres": [
    {
      "id": 1,
      "nom": "Centre Paris 1",
      "adresse": "123 Rue de la Paix",
      "ville": "Paris",
      "latitude": 48.8566,
      "longitude": 2.3522,
      "accessible_pmr": true,
      "capacite_max": 30
    }
  ]
}
```

### POST /api/centres
Créer un centre d'examen (ADMIN)

```
POST /api/centres
Authorization: Bearer <token>
Content-Type: application/json

{
  "nom": "Centre Lyon",
  "adresse": "456 Avenue de la Liberté",
  "ville": "Lyon",
  "code_postal": "69000",
  "latitude": 45.7640,
  "longitude": 4.8357,
  "accessible_pmr": true,
  "capacite_max": 40
}

Response (201):
{
  "message": "Centre créé.",
  "centre": { ... }
}
```

---

## 📧 Endpoints - Convocations

### POST /api/convocations
Créer une convocation (RH/ADMIN)

```
POST /api/convocations
Authorization: Bearer <token>
Content-Type: application/json

{
  "candidature_id": 5,
  "centre_id": 1,
  "date_epreuve": "2026-08-15",
  "heure_debut": "09:00"
}

Response (201):
{
  "message": "Convocation créée.",
  "convocation": { ... }
}
```

### GET /api/convocations/moi
Voir mes convocations (CANDIDAT)

```
GET /api/convocations/moi
Authorization: Bearer <token>

Response (200):
{
  "convocations": [
    {
      "id": 1,
      "candidature_id": 5,
      "date_epreuve": "2026-08-15",
      "heure_debut": "09:00",
      "centre": {
        "nom": "Centre Paris 1",
        "adresse": "...",
        "accessible_pmr": true
      }
    }
  ]
}
```

---

## ✅ Endpoint - Santé du Serveur

### GET /api/health
Vérifie que le serveur fonctionne (public)

```
GET /api/health

Response (200):
{
  "status": "OK",
  "message": "🚀 API Recrutement opérationnelle",
  "timestamp": "2026-07-10T10:00:00.000Z"
}
```

---

## 🔍 Codes de Statut HTTP

| Code | Signification |
|------|---------------|
| 200 | OK - Succès |
| 201 | Created - Ressource créée |
| 400 | Bad Request - Données invalides |
| 401 | Unauthorized - Token manquant/invalide |
| 403 | Forbidden - Accès refusé |
| 404 | Not Found - Ressource non trouvée |
| 409 | Conflict - Conflit (ex: email déjà utilisé) |
| 500 | Server Error - Erreur serveur |

---

## 🛡️ Rôles et Permissions

### CANDIDAT
- ✅ S'inscrire / Se connecter
- ✅ Consulter les offres
- ✅ Postuler (upload CV/Diplôme)
- ✅ Voir ses candidatures
- ✅ Voir ses convocations
- ❌ Créer/modifier des offres

### RH
- ✅ Créer / Modifier / Fermer des offres
- ✅ Voir les candidatures pour ses offres
- ✅ Accepter / Refuser les candidatures
- ✅ Créer des convocations
- ✅ Voir tous les centres d'examen
- ❌ Modifier les droits des utilisateurs

### ADMIN
- ✅ **Tous les droits**
- ✅ Gérer les utilisateurs
- ✅ Gérer les centres d'examen
- ✅ Voir tous les rapports

---

## 🌐 Intégration Frontend

### Variables d'Environnement à Configurer

```javascript
// .env (côté frontend)
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_API_TIMEOUT=30000
```

### Exemple d'appel API (React)

```javascript
// Inscription
const response = await fetch('http://localhost:3000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'motdepasse123',
    nom: 'Dupont',
    prenom: 'Jean',
    role: 'CANDIDAT'
  })
});

const data = await response.json();
localStorage.setItem('token', data.token);

// Requête protégée
const headers = {
  'Authorization': `Bearer ${localStorage.getItem('token')}`,
  'Content-Type': 'application/json'
};

const candidatures = await fetch('http://localhost:3000/api/candidatures/moi', {
  headers
});
```

---

## 📦 Upload de Fichiers (CV/Diplôme)

Les fichiers sont uploadés directement sur **Cloudinary** :

```javascript
// JavaScript/React
const formData = new FormData();
formData.append('offre_id', 1);
formData.append('cv', cvFile); // type: File
formData.append('diplome', diplomeFile); // type: File

const response = await fetch('http://localhost:3000/api/candidatures', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: formData
});
```

Les URL des fichiers sont retournées immédiatement dans la réponse.

---

## 🚀 Démarrage du Serveur

```bash
# Installation des dépendances
npm install

# Développement (avec nodemon)
npm run dev

# Production
npm start

# Tests
npm test
```

---

## 📊 Base de Données

**Tables Principales** :
- `users` - Utilisateurs (CANDIDAT, RH, ADMIN)
- `candidat_profiles` - Profils étendus des candidats
- `offres` - Offres d'emploi
- `candidatures` - Candidatures aux offres
- `centres_examen` - Centres d'examen
- `convocations` - Convocations aux épreuves

Gérée via **Sequelize** avec MySQL.

---

## 💡 Support et Questions

Pour toute question sur l'API, consultez :
1. **Swagger UI** : `http://localhost:3000/api-docs`
2. **Ce fichier de documentation**
3. **Les routes source** : `src/modules/*/routes.js`
