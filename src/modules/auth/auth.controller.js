const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, CandidatProfile } = require('../../config/models');

/**
 * Génère un token JWT
 */
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// ─────────────────────────────────────────────────────────────
// POST /api/auth/register
// ─────────────────────────────────────────────────────────────
exports.register = async (req, res) => {
  try {
    const { email, password, nom, prenom, role, ville, adresse, code_postal, handicap, besoins_accessibilite } = req.body;

    // Vérification email unique
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'Email déjà utilisé.' });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 12);

    // Création de l'utilisateur
    const user = await User.create({
      email,
      password: hashedPassword,
      nom,
      prenom,
      role: role || 'CANDIDAT',
    });

    // Si candidat → créer son profil
    if (user.role === 'CANDIDAT') {
      await CandidatProfile.create({
        user_id: user.id,
        adresse: adresse || null,
        ville: ville || null,
        code_postal: code_postal || null,
        handicap: handicap || false,
        besoins_accessibilite: besoins_accessibilite || null,
      });
    }

    const token = generateToken(user);

    return res.status(201).json({
      message: 'Inscription réussie.',
      token,
      user: { id: user.id, email: user.email, nom: user.nom, prenom: user.prenom, role: user.role },
    });
  } catch (error) {
    console.error('Erreur register:', error);
    return res.status(500).json({ message: 'Erreur serveur lors de l\'inscription.' });
  }
};

// ─────────────────────────────────────────────────────────────
// POST /api/auth/login
// ─────────────────────────────────────────────────────────────
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    const token = generateToken(user);

    return res.status(200).json({
      message: 'Connexion réussie.',
      token,
      user: { id: user.id, email: user.email, nom: user.nom, prenom: user.prenom, role: user.role },
    });
  } catch (error) {
    console.error('Erreur login:', error);
    return res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/auth/me
// ─────────────────────────────────────────────────────────────
exports.getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] },
      include: [{ model: CandidatProfile, as: 'profil' }],
    });
    return res.status(200).json({ user });
  } catch (error) {
    console.error('Erreur getMe:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// POST /api/auth/logout  (côté client : supprimer le token)
// ─────────────────────────────────────────────────────────────
exports.logout = (req, res) => {
  return res.status(200).json({ message: 'Déconnexion réussie. Supprimez le token côté client.' });
};
