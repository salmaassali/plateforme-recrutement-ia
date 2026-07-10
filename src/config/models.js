const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

// ─────────────────────────────────────────────────────────────
// MODÈLE : User
// ─────────────────────────────────────────────────────────────
const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('ADMIN', 'RH', 'CANDIDAT'), defaultValue: 'CANDIDAT' },
  nom: { type: DataTypes.STRING, allowNull: false },
  prenom: { type: DataTypes.STRING, allowNull: false },
}, { tableName: 'users', timestamps: true });

// ─────────────────────────────────────────────────────────────
// MODÈLE : CandidatProfile
// ─────────────────────────────────────────────────────────────
const CandidatProfile = sequelize.define('CandidatProfile', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  adresse: DataTypes.STRING,
  ville: DataTypes.STRING,
  code_postal: DataTypes.STRING(10),
  latitude: DataTypes.FLOAT,
  longitude: DataTypes.FLOAT,
  handicap: { type: DataTypes.BOOLEAN, defaultValue: false },
  besoins_accessibilite: DataTypes.TEXT,
}, { tableName: 'candidat_profiles', timestamps: true });

// ─────────────────────────────────────────────────────────────
// MODÈLE : Offre
// ─────────────────────────────────────────────────────────────
const Offre = sequelize.define('Offre', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titre: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  competences_requises: { type: DataTypes.JSON, allowNull: false },  // [{nom, poids}]
  diplome_requis: DataTypes.STRING,
  experience_requise: DataTypes.STRING,
  statut: { type: DataTypes.ENUM('OUVERTE', 'FERMEE'), defaultValue: 'OUVERTE' },
  rh_id: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'offres', timestamps: true });

// ─────────────────────────────────────────────────────────────
// MODÈLE : Candidature
// ─────────────────────────────────────────────────────────────
const Candidature = sequelize.define('Candidature', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  candidat_id: { type: DataTypes.INTEGER, allowNull: false },
  offre_id: { type: DataTypes.INTEGER, allowNull: false },
  cv_path: DataTypes.STRING,
  diplome_path: DataTypes.STRING,
  statut: {
    type: DataTypes.ENUM('RECUE', 'EN_ANALYSE', 'ANALYSEE', 'RETENUE', 'REFUSEE'),
    defaultValue: 'RECUE',
  },
  score_compatibilite: { type: DataTypes.FLOAT, defaultValue: null },
  alerte_incoherence: { type: DataTypes.BOOLEAN, defaultValue: false },
  details_score: DataTypes.JSON,
}, { tableName: 'candidatures', timestamps: true });

// ─────────────────────────────────────────────────────────────
// MODÈLE : CentreExamen
// ─────────────────────────────────────────────────────────────
const CentreExamen = sequelize.define('CentreExamen', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING, allowNull: false },
  adresse: DataTypes.STRING,
  ville: DataTypes.STRING,
  code_postal: DataTypes.STRING(10),
  latitude: { type: DataTypes.FLOAT, allowNull: false },
  longitude: { type: DataTypes.FLOAT, allowNull: false },
  accessible_pmr: { type: DataTypes.BOOLEAN, defaultValue: false },
  capacite_max: { type: DataTypes.INTEGER, defaultValue: 30 },
}, { tableName: 'centres_examen', timestamps: true });

// ─────────────────────────────────────────────────────────────
// MODÈLE : Convocation
// ─────────────────────────────────────────────────────────────
const Convocation = sequelize.define('Convocation', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  candidature_id: { type: DataTypes.INTEGER, allowNull: false },
  centre_id: { type: DataTypes.INTEGER, allowNull: false },
  date_epreuve: { type: DataTypes.DATEONLY, allowNull: false },
  heure_debut: DataTypes.TIME,
  statut: { type: DataTypes.ENUM('ENVOYEE', 'CONFIRMEE'), defaultValue: 'ENVOYEE' },
}, { tableName: 'convocations', timestamps: true });

// ─────────────────────────────────────────────────────────────
// MODÈLE : ResultatEpreuve
// ─────────────────────────────────────────────────────────────
const ResultatEpreuve = sequelize.define('ResultatEpreuve', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  convocation_id: { type: DataTypes.INTEGER, allowNull: false },
  note_oral: DataTypes.FLOAT,
  note_ecrit: DataTypes.FLOAT,
  commentaire: DataTypes.TEXT,
  saisi_par: DataTypes.INTEGER,
}, { tableName: 'resultats_epreuves', timestamps: true });

// ─────────────────────────────────────────────────────────────
// ASSOCIATIONS
// ─────────────────────────────────────────────────────────────
User.hasOne(CandidatProfile, { foreignKey: 'user_id', as: 'profil' });
CandidatProfile.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Offre, { foreignKey: 'rh_id', as: 'offres' });
Offre.belongsTo(User, { foreignKey: 'rh_id', as: 'rh' });

User.hasMany(Candidature, { foreignKey: 'candidat_id', as: 'candidatures' });
Candidature.belongsTo(User, { foreignKey: 'candidat_id', as: 'candidat' });

Offre.hasMany(Candidature, { foreignKey: 'offre_id', as: 'candidatures' });
Candidature.belongsTo(Offre, { foreignKey: 'offre_id', as: 'offre' });

Candidature.hasOne(Convocation, { foreignKey: 'candidature_id', as: 'convocation' });
Convocation.belongsTo(Candidature, { foreignKey: 'candidature_id' });

CentreExamen.hasMany(Convocation, { foreignKey: 'centre_id', as: 'convocations' });
Convocation.belongsTo(CentreExamen, { foreignKey: 'centre_id', as: 'centre' });

Convocation.hasOne(ResultatEpreuve, { foreignKey: 'convocation_id', as: 'resultat' });
ResultatEpreuve.belongsTo(Convocation, { foreignKey: 'convocation_id' });

module.exports = { User, CandidatProfile, Offre, Candidature, CentreExamen, Convocation, ResultatEpreuve };
