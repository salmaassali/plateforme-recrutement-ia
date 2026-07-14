require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDB, sequelize } = require('./config/database');
require('./config/models'); // Charge tous les modèles et associations

// Import des routes
const authRoutes = require('./modules/auth/auth.routes');
const offresRoutes = require('./modules/offres/offres.routes');
const candidaturesRoutes = require('./modules/candidatures/candidatures.routes');
const centresRoutes = require('./modules/centres/centres.routes');
const convocationsRoutes = require('./modules/convocations/convocations.routes');
const { swaggerUi, specs } = require('./config/swagger');

const app = express();

// ─────────────────────────────────────────────────────────────
// MIDDLEWARES GLOBAUX
// ─────────────────────────────────────────────────────────────
app.use(cors({
  origin: '*', // En production, spécifier les domaines autorisés
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les fichiers uploadés (CV, diplômes)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Servir le site de démo (Frontend basique)
app.use(express.static(path.join(__dirname, 'public')));

// ─────────────────────────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/offres', offresRoutes);
app.use('/api/candidatures', candidaturesRoutes);
app.use('/api/centres', centresRoutes);
app.use('/api/convocations', convocationsRoutes);

// Documentation Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Route des candidatures d'une offre spécifique
const candidaturesController = require('./modules/candidatures/candidatures.controller');
const authMiddleware = require('./middlewares/auth.middleware');
const roleMiddleware = require('./middlewares/role.middleware');
app.get(
  '/api/offres/:offre_id/candidatures',
  authMiddleware,
  roleMiddleware('RH', 'ADMIN'),
  candidaturesController.getCandidaturesParOffre
);

// ─────────────────────────────────────────────────────────────
// ROUTE DE SANTÉ
// ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: '🚀 API Recrutement opérationnelle',
    timestamp: new Date().toISOString(),
  });
});

// ─────────────────────────────────────────────────────────────
// GESTION DES ERREURS GLOBALES
// ─────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Erreur non gérée:', err);
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ message: 'Fichier trop volumineux (max 10 MB).' });
  }
  return res.status(500).json({ message: err.message || 'Erreur serveur interne.' });
});

// Démarrage du serveur si exécuté directement (pas pour les tests)
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, async () => {
    try {
      await sequelize.authenticate();
      console.log('✅ Connexion MySQL établie avec succès.');
      
      // Synchronisation des modèles (création tables si inexistantes)
      await sequelize.sync(); 
      console.log('📦 Tables MySQL synchronisées.\n');
      
      console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
      console.log('📚 Endpoints disponibles:');
      console.log('   POST   /api/auth/register');
      console.log('   POST   /api/auth/login');
      console.log('   GET    /api/offres');
      console.log('   POST   /api/candidatures');
      console.log('   GET    /api/offres/:id/candidatures');
      console.log('   POST   /api/convocations');
      console.log('   GET    /api/health');
    } catch (error) {
      console.error('❌ Impossible de se connecter à la base de données:', error);
    }
  });
}

module.exports = app;
