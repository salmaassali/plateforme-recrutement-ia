# 🎨 Guide d'Intégration Frontend

Ce guide explique comment intégrer le frontend (React/Vue/Angular) avec le backend Node.js.

---

## 📦 Architecture

```
Backend (Node.js)     ←→ API REST ←→ Frontend (React/Vue)
- Port 3000                          - Port 3000 (dev)
- Endpoints API                      - Pages candidat/RH/Admin
- Auth JWT                           - Gestion état locale
- Upload fichiers                    - UI/UX
```

---

## 🚀 Setup Frontend

### 1. Installation

```bash
# React
npx create-react-app frontend
cd frontend
npm install axios react-router-dom zustand

# Vue
npm create vite@latest frontend -- --template vue
cd frontend
npm install axios vue-router pinia
```

### 2. Variables d'Environnement

```env
# .env.development
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_API_TIMEOUT=30000

# .env.production
REACT_APP_API_URL=https://api.recrutement.com/api
```

### 3. Configuration Axios

```javascript
// services/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: parseInt(process.env.REACT_APP_API_TIMEOUT || 30000),
});

// Intercepteur pour ajouter le token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur pour les erreurs
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;
```

---

## 👤 Authentification

### Login Flow

```javascript
// pages/Login.js
import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { email, password });
      
      // Sauvegarder le token
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      // Rediriger selon le rôle
      const role = res.data.user.role;
      navigate(role === 'CANDIDAT' ? '/candidat/dashboard' : '/rh/dashboard');
    } catch (error) {
      alert('Email ou mot de passe incorrect');
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input 
        type="email" 
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input 
        type="password" 
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Se connecter</button>
    </form>
  );
}
```

### Protected Route

```javascript
// components/ProtectedRoute.js
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, requiredRole }) {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  if (!user.id) {
    return <Navigate to="/login" />;
  }
  
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" />;
  }
  
  return children;
}

// App.js
import ProtectedRoute from './components/ProtectedRoute';

<Routes>
  <Route path="/login" element={<Login />} />
  <Route 
    path="/candidat/dashboard" 
    element={
      <ProtectedRoute requiredRole="CANDIDAT">
        <CandidatDashboard />
      </ProtectedRoute>
    } 
  />
</Routes>
```

---

## 📋 Candidat - Modules

### 1. Voir les Offres

```javascript
// pages/Candidat/OffresList.js
import { useEffect, useState } from 'react';
import API from '../../services/api';

export default function OffresList() {
  const [offres, setOffres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffres();
  }, []);

  const fetchOffres = async () => {
    try {
      const res = await API.get('/offres');
      setOffres(res.data.offres);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Chargement...</div>;

  return (
    <div>
      <h1>Offres d'emploi disponibles</h1>
      {offres.map((offre) => (
        <div key={offre.id} className="offre-card">
          <h2>{offre.titre}</h2>
          <p>{offre.description}</p>
          <p>Expérience: {offre.experience_requise} ans</p>
          <button onClick={() => handlePostuler(offre.id)}>
            Postuler →
          </button>
        </div>
      ))}
    </div>
  );
}
```

### 2. Postuler avec CV + Diplôme

```javascript
// pages/Candidat/PostulerForm.js
import { useState } from 'react';
import API from '../../services/api';
import { useParams, useNavigate } from 'react-router-dom';

export default function PostulerForm() {
  const { offreId } = useParams();
  const [cv, setCv] = useState(null);
  const [diplome, setDiplome] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!cv || !diplome) {
      alert('Veuillez sélectionner les deux fichiers');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('offre_id', offreId);
    formData.append('cv', cv);
    formData.append('diplome', diplome);

    try {
      const res = await API.post('/candidatures', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      alert('✅ Candidature envoyée avec succès !');
      navigate('/candidat/mes-candidatures');
    } catch (error) {
      alert('❌ ' + error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Postuler à une offre</h2>
      
      <label>
        CV (PDF/JPG/PNG)
        <input 
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => setCv(e.target.files[0])}
          required
        />
      </label>

      <label>
        Diplôme (PDF/JPG/PNG)
        <input 
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => setDiplome(e.target.files[0])}
          required
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? 'Envoi en cours...' : 'Postuler'}
      </button>
    </form>
  );
}
```

### 3. Voir Mes Candidatures

```javascript
// pages/Candidat/MesCandidatures.js
import { useEffect, useState } from 'react';
import API from '../../services/api';

export default function MesCandidatures() {
  const [candidatures, setCandidatures] = useState([]);

  useEffect(() => {
    fetchCandidatures();
  }, []);

  const fetchCandidatures = async () => {
    try {
      const res = await API.get('/candidatures/moi');
      setCandidatures(res.data.candidatures);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  return (
    <div>
      <h1>Mes candidatures</h1>
      <table>
        <thead>
          <tr>
            <th>Offre</th>
            <th>Statut</th>
            <th>Score</th>
            <th>CV</th>
            <th>Diplôme</th>
          </tr>
        </thead>
        <tbody>
          {candidatures.map((c) => (
            <tr key={c.id}>
              <td>{c.offre?.titre}</td>
              <td>
                <span className={`badge status-${c.statut.toLowerCase()}`}>
                  {c.statut}
                </span>
              </td>
              <td>{c.score_compatibilite}%</td>
              <td>
                <a href={c.cv_path} target="_blank" rel="noopener noreferrer">
                  📄 Voir
                </a>
              </td>
              <td>
                <a href={c.diplome_path} target="_blank" rel="noopener noreferrer">
                  📄 Voir
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## 👔 RH - Modules

### 1. Créer une Offre

```javascript
// pages/RH/CreateOffre.js
import { useState } from 'react';
import API from '../../services/api';

export default function CreateOffre() {
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    diplome_requis: 'Bac+2',
    experience_requise: 1,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/offres', {
        ...formData,
        competences_requises: JSON.stringify([
          { nom: 'Python', poids: 30 }
        ])
      });
      alert('✅ Offre créée');
    } catch (error) {
      alert('❌ ' + error.response?.data?.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="titre"
        placeholder="Titre du poste"
        value={formData.titre}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
      />
      <select
        name="diplome_requis"
        value={formData.diplome_requis}
        onChange={handleChange}
      >
        <option>Bac</option>
        <option>Bac+2</option>
        <option>Bac+3</option>
        <option>Bac+5</option>
      </select>
      <button type="submit">Créer l'offre</button>
    </form>
  );
}
```

### 2. Voir les Candidatures

```javascript
// pages/RH/CandidaturesList.js
import { useEffect, useState } from 'react';
import API from '../../services/api';

export default function CandidaturesList() {
  const [candidatures, setCandidatures] = useState([]);
  const [offreId, setOffreId] = useState(1);

  useEffect(() => {
    fetchCandidatures();
  }, [offreId]);

  const fetchCandidatures = async () => {
    try {
      const res = await API.get(`/offres/${offreId}/candidatures`);
      setCandidatures(res.data.candidatures);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const accepter = async (candidatureId) => {
    try {
      await API.patch(`/candidatures/${candidatureId}/accepter`);
      fetchCandidatures();
    } catch (error) {
      alert('Erreur: ' + error.response?.data?.message);
    }
  };

  const refuser = async (candidatureId) => {
    try {
      await API.patch(`/candidatures/${candidatureId}/refuser`);
      fetchCandidatures();
    } catch (error) {
      alert('Erreur: ' + error.response?.data?.message);
    }
  };

  return (
    <div>
      <h1>Candidatures reçues</h1>
      <table>
        <thead>
          <tr>
            <th>Candidat</th>
            <th>Email</th>
            <th>Score</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {candidatures.map((c) => (
            <tr key={c.id}>
              <td>{c.candidat?.prenom} {c.candidat?.nom}</td>
              <td>{c.candidat?.email}</td>
              <td>{c.score_compatibilite || 'En cours'}%</td>
              <td>{c.statut}</td>
              <td>
                <button onClick={() => accepter(c.id)}>✅ Accepter</button>
                <button onClick={() => refuser(c.id)}>❌ Refuser</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## 🌍 Déploiement

### Heroku / Vercel

```bash
# Backend (Heroku)
heroku create ma-plateforme-recrutement
heroku config:set NODE_ENV=production
git push heroku main

# Frontend (Vercel)
vercel --prod
```

### Variables d'Environnement Production

```env
# Backend
NODE_ENV=production
DB_HOST=db.mysql.service
DB_USER=root
DB_PASSWORD=xxx
DB_NAME=recruitment_db_prod

# Frontend
REACT_APP_API_URL=https://api.recrutement.com/api
```

---

## ✅ Checklist d'Intégration

### Backend (Avant Frontend)
- ✅ API teste (Swagger accessible)
- ✅ Authentification JWT fonctionnelle
- ✅ Upload fichiers (Cloudinary)
- ✅ Base de données synchronisée

### Frontend Candidat
- ✅ Page Login
- ✅ Page Voir les offres
- ✅ Page Postuler avec upload CV/Diplôme
- ✅ Page Mes candidatures
- ✅ Affichage des scores IA

### Frontend RH
- ✅ Page Créer une offre
- ✅ Page Voir les candidatures
- ✅ Actions Accepter/Refuser
- ✅ Page Créer convocations

### Frontend Admin
- ✅ Dashboard statistiques
- ✅ Gestion des utilisateurs
- ✅ Gestion des centres d'examen

---

## 🔗 Contact & Support

Pour les questions d'intégration, vérifiez :
1. **Swagger UI** : `http://localhost:3000/api-docs`
2. **Documentation API** : `API_DOCUMENTATION.md`
3. **Collection Postman** : `POSTMAN_COLLECTION.json`
