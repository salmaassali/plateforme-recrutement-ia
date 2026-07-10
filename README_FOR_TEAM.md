# 🎯 README - Plateforme de Recrutement IA

**État du projet** : ✅ Backend 100% - Prêt pour intégration Frontend

---

## 📊 Vue d'ensemble

**Plateforme de Recrutement IA** est une solution complète pour :
- 👨‍💼 **Candidats** : Postuler à des offres avec CV + Diplôme
- 👔 **RH** : Gérer les offres, candidatures et convocations
- 🤖 **IA** : Analyser automatiquement les candidatures et calculer des scores
- 📍 **Centres d'examen** : Affecter automatiquement le centre le plus proche

---

## 🏗️ Architecture

```
┌─────────────────┐
│  Frontend React │ (À développer)
│  - Candidats    │
│  - RH           │
│  - Admin        │
└────────┬────────┘
         │ HTTP/REST
         │
┌────────▼────────────────┐
│  Backend Node.js/Express│ ✅ Prêt
│  - API REST             │
│  - Auth JWT             │
│  - Upload Files         │
│  - IA Integration       │
└────────┬────────────────┘
         │
    ┌────┴─────┬──────────┬──────────┐
    │           │          │          │
┌───▼──┐  ┌────▼──┐ ┌────▼────┐ ┌──▼────┐
│MySQL │  │Cloudy │ │Microserv│ │MailSvc│
│      │  │inary  │ │  IA (py)│ │       │
└──────┘  └───────┘ └────────┘ └───────┘
```

---

## 🚀 Démarrage Rapide

### 1. Installation Backend

```bash
# Cloner le repo
git clone <repo-url>
cd platforme-recrutement-ia

# Installer les dépendances
npm install

# Configuration (créer .env)
cp .env.example .env
# Éditer .env avec vos paramètres

# Démarrer le serveur
npm run dev
# API disponible à: http://localhost:3000
```

### 2. Vérifier la Connexion

```bash
# Health check
curl http://localhost:3000/api/health

# Documentation interactive
http://localhost:3000/api-docs  # Ouvrir dans le navigateur
```

---

## 📚 Documentation Complète

### Pour les Développeurs Frontend
- **Guide d'Intégration** : [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)
- **Documentation API** : [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Collection Postman** : [POSTMAN_COLLECTION.json](POSTMAN_COLLECTION.json)

### Pour les RH/Product
- **Rapport Backend** : [Rapport_Backend.md](Rapport_Backend.md)
- **Swagger UI** : `http://localhost:3000/api-docs`

---

## 🔐 Authentification

### Tokens JWT

Tous les endpoints protégés nécessitent :
```
Authorization: Bearer <token_jwt>
```

### Test d'Authentification

```bash
# Inscription
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"pass123",
    "nom":"Dupont",
    "prenom":"Jean",
    "role":"CANDIDAT"
  }'

# Connexion
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"pass123"
  }'
```

---

## 📋 Endpoints Disponibles

### 🔑 Auth
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion

### 💼 Offres
- `GET /api/offres` - Lister les offres
- `POST /api/offres` - Créer une offre (RH)
- `GET /api/offres/:id` - Détail d'une offre
- `PUT /api/offres/:id` - Modifier (RH)
- `PATCH /api/offres/:id/fermer` - Fermer (RH)

### 📄 Candidatures
- `POST /api/candidatures` - Postuler (avec CV+Diplôme)
- `GET /api/candidatures/moi` - Mes candidatures
- `GET /api/offres/:id/candidatures` - Candidatures d'une offre (RH)
- `PATCH /api/candidatures/:id/accepter` - Accepter (RH)
- `PATCH /api/candidatures/:id/refuser` - Refuser (RH)

### 🏫 Centres & Convocations
- `GET /api/centres` - Lister les centres
- `POST /api/convocations` - Créer une convocation (RH)
- `GET /api/convocations/moi` - Mes convocations

### ✅ Health
- `GET /api/health` - État du serveur

**Documentation détaillée** : Voir [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

---

## 🛠️ Configuration

### Variables d'Environnement

```env
# .env
NODE_ENV=development
PORT=3000

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=recruitment_db

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRY=7d

# Cloudinary (Upload fichiers)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_app_password

# IA Microservice
IA_SERVICE_URL=http://localhost:5000
```

---

## 🧪 Tests

```bash
# Lancer tous les tests
npm test

# Tests avec couverture
npm run test:coverage

# Tests en mode watch
npm run test:watch
```

---

## 📁 Structure du Projet

```
src/
├── app.js                 # Configuration Express
├── config/
│   ├── database.js       # Connexion MySQL
│   ├── models.js         # Modèles Sequelize
│   ├── cloudinary.js     # Configuration upload
│   └── swagger.js        # Documentation API
├── middlewares/
│   ├── auth.middleware.js
│   ├── role.middleware.js
│   └── upload.middleware.js
├── modules/              # Modules métier
│   ├── auth/
│   ├── offres/
│   ├── candidatures/
│   ├── centres/
│   └── convocations/
├── services/
│   ├── ia.service.js     # Intégration IA
│   ├── email.service.js  # Envoi emails
│   └── affectation.service.js
└── public/               # Frontend de démo
    └── index.html

tests/
├── auth.test.js
└── ...
```

---

## 🔧 Commandes Utiles

```bash
# Démarrage
npm start               # Production
npm run dev            # Développement (nodemon)

# Tests
npm test               # Lancer les tests
npm run test:watch    # Mode watch

# Base de données
npm run db:seed       # Générer des données de test
npm run db:reset      # Réinitialiser DB

# Linting
npm run lint          # Vérifier le code
npm run lint:fix      # Corriger automatiquement
```

---

## 🚨 Dépannage

### Erreur : "Cannot find module"
```bash
npm install
```

### Erreur : "Port 3000 already in use"
```bash
# Changer le port
PORT=3001 npm run dev
```

### Erreur : "Connection refused (MySQL)"
```bash
# Vérifier que WAMP/MySQL fonctionne
# Vérifier les paramètres .env
```

### Erreur : "Invalid token"
```bash
# Vérifier que JWT_SECRET est défini
# Vérifier le token JWT dans Authorization header
```

---

## 🎯 Roadmap Frontend

### Phase 1 : Interface de test (✅ Prête)
- [x] Formulaire inscription/login
- [x] Upload CV + Diplôme
- [x] Affichage candidatures

### Phase 2 : Frontend Candidat
- [ ] Interface responsive
- [ ] Tableau de bord candidat
- [ ] Historique candidatures
- [ ] Notifications

### Phase 3 : Frontend RH
- [ ] Dashboard offres
- [ ] Tableau candidatures
- [ ] Scoring/Filtrage
- [ ] Export données

### Phase 4 : Frontend Admin
- [ ] Dashboard admin
- [ ] Gestion utilisateurs
- [ ] Rapports/Analytics
- [ ] Gestion centres

---

## 📊 Statuts des Candidatures

| Statut | Signification | Qui peut changer |
|--------|---------------|-----------------|
| `RECUE` | Reçue mais non analysée | Système |
| `EN_ANALYSE` | Analyse IA en cours | Système |
| `ANALYSEE` | Analyse IA terminée | RH |
| `RETENUE` | Candidature acceptée | RH |
| `REFUSEE` | Candidature refusée | RH |

---

## 🔒 Rôles & Permissions

### CANDIDAT
- ✅ Voir les offres
- ✅ Postuler à une offre
- ✅ Voir ses candidatures
- ✅ Voir ses convocations

### RH
- ✅ Créer/modifier/fermer les offres
- ✅ Voir les candidatures de ses offres
- ✅ Accepter/refuser les candidatures
- ✅ Créer les convocations

### ADMIN
- ✅ Tous les droits
- ✅ Gérer les utilisateurs
- ✅ Gérer les centres d'examen

---

## 🤝 Contribution

1. Créer une branche : `git checkout -b feature/ma-feature`
2. Committer : `git commit -m "Ajout ma-feature"`
3. Pousser : `git push origin feature/ma-feature`
4. Créer une Pull Request

---

## 📞 Support

- **Questions API** : Consulter [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Problèmes intégration** : Voir [INTEGRATION_GUIDE.md](INTEGRATION_GUIDE.md)
- **Swagger interactif** : `http://localhost:3000/api-docs`
- **Tests Postman** : Importer [POSTMAN_COLLECTION.json](POSTMAN_COLLECTION.json)

---

## 📄 Licence

MIT

---

## 👥 Équipe

- **Backend** : Développé avec Node.js/Express
- **Frontend** : À intégrer (React/Vue/Angular)
- **IA** : Microservice Python (Intégration en cours)

---

## ✅ Checklist Déploiement

- [ ] `.env` configuré avec les bonnes valeurs
- [ ] Base de données MySQL active
- [ ] WAMP/MySQL service démarré
- [ ] Cloudinary API configurée
- [ ] Tests passent (`npm test`)
- [ ] `npm run dev` sans erreurs
- [ ] Swagger accessible (`/api-docs`)
- [ ] Health check OK (`/health`)

---

**Dernière mise à jour** : 10 Juillet 2026  
**Version API** : 1.0.0  
**État** : ✅ Prêt pour intégration Frontend
