const { Offre, User } = require('../../config/models');

// ─────────────────────────────────────────────────────────────
// GET /api/offres  — Toutes les offres ouvertes (public)
// ─────────────────────────────────────────────────────────────
exports.getAllOffres = async (req, res) => {
  try {
    const offres = await Offre.findAll({
      where: { statut: 'OUVERTE' },
      include: [{ model: User, as: 'rh', attributes: ['nom', 'prenom'] }],
      order: [['createdAt', 'DESC']],
    });
    return res.status(200).json({ offres });
  } catch (error) {
    console.error('Erreur getAllOffres:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/offres/:id — Détail d'une offre (public)
// ─────────────────────────────────────────────────────────────
exports.getOffreById = async (req, res) => {
  try {
    const offre = await Offre.findByPk(req.params.id, {
      include: [{ model: User, as: 'rh', attributes: ['nom', 'prenom'] }],
    });
    if (!offre) return res.status(404).json({ message: 'Offre introuvable.' });
    return res.status(200).json({ offre });
  } catch (error) {
    console.error('Erreur getOffreById:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// POST /api/offres — Créer une offre [RH]
// ─────────────────────────────────────────────────────────────
exports.createOffre = async (req, res) => {
  try {
    const { titre, description, competences_requises, diplome_requis, experience_requise } = req.body;

    const offre = await Offre.create({
      titre,
      description,
      competences_requises,   // ex: [{"nom":"Python","poids":30},{"nom":"SQL","poids":20}]
      diplome_requis,
      experience_requise,
      rh_id: req.user.id,
    });

    return res.status(201).json({ message: 'Offre créée avec succès.', offre });
  } catch (error) {
    console.error('Erreur createOffre:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// PUT /api/offres/:id — Modifier une offre [RH]
// ─────────────────────────────────────────────────────────────
exports.updateOffre = async (req, res) => {
  try {
    const offre = await Offre.findByPk(req.params.id);
    if (!offre) return res.status(404).json({ message: 'Offre introuvable.' });

    if (offre.rh_id !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Non autorisé à modifier cette offre.' });
    }

    await offre.update(req.body);
    return res.status(200).json({ message: 'Offre mise à jour.', offre });
  } catch (error) {
    console.error('Erreur updateOffre:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// DELETE /api/offres/:id — Supprimer une offre [RH]
// ─────────────────────────────────────────────────────────────
exports.deleteOffre = async (req, res) => {
  try {
    const offre = await Offre.findByPk(req.params.id);
    if (!offre) return res.status(404).json({ message: 'Offre introuvable.' });

    if (offre.rh_id !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Non autorisé.' });
    }

    await offre.destroy();
    return res.status(200).json({ message: 'Offre supprimée.' });
  } catch (error) {
    console.error('Erreur deleteOffre:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// PATCH /api/offres/:id/fermer — Fermer une offre [RH]
// ─────────────────────────────────────────────────────────────
exports.fermerOffre = async (req, res) => {
  try {
    const offre = await Offre.findByPk(req.params.id);
    if (!offre) return res.status(404).json({ message: 'Offre introuvable.' });

    await offre.update({ statut: 'FERMEE' });
    return res.status(200).json({ message: 'Offre fermée.', offre });
  } catch (error) {
    console.error('Erreur fermerOffre:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};
