const { Candidature, User, Offre, CandidatProfile } = require('../../config/models');
const iaService = require('../../services/ia.service');
const { uploadToCloudinary } = require('../../middlewares/upload.middleware');

// ─────────────────────────────────────────────────────────────
// POST /api/candidatures — Postuler à une offre [CANDIDAT]
// ─────────────────────────────────────────────────────────────
exports.postuler = async (req, res) => {
  try {
    const { offre_id } = req.body;
    const candidat_id = req.user.id;

    // Vérifier l'offre
    const offre = await Offre.findByPk(offre_id);
    if (!offre || offre.statut !== 'OUVERTE') {
      return res.status(404).json({ message: 'Offre introuvable ou fermée.' });
    }

    // Vérifier qu'il n'a pas déjà postulé
    const existe = await Candidature.findOne({ where: { candidat_id, offre_id } });
    if (existe) {
      return res.status(409).json({ message: 'Vous avez déjà postulé à cette offre.' });
    }

    // Vérifier les fichiers uploadés
    if (!req.files || !req.files.cv || !req.files.diplome) {
      return res.status(400).json({ message: 'CV et diplôme requis.' });
    }

    // ✅ Upload vers Cloudinary
    const [cv_url, diplome_url] = await Promise.all([
      uploadToCloudinary(req.files.cv[0], 'cvs'),
      uploadToCloudinary(req.files.diplome[0], 'diplomes'),
    ]);

    // Créer la candidature avec les URLs Firebase
    const candidature = await Candidature.create({
      candidat_id,
      offre_id,
      cv_path: cv_url,
      diplome_path: diplome_url,
      statut: 'EN_ANALYSE',
    });

    // Déclencher l'analyse IA en arrière-plan (asynchrone)
    iaService.analyser(candidature, offre).then(async (resultat) => {
      await candidature.update({
        score_compatibilite: resultat.score,
        alerte_incoherence: resultat.alerte_incoherence,
        details_score: resultat.details,
        statut: 'ANALYSEE',
      });
      console.log(`✅ IA terminée pour candidature ${candidature.id} — Score: ${resultat.score}%`);
    }).catch(async (err) => {
      console.error(`❌ Erreur IA pour candidature ${candidature.id}:`, err.message);
      await candidature.update({ statut: 'ANALYSEE' });
    });

    return res.status(201).json({
      message: 'Candidature déposée. Fichiers uploadés sur Cloudinary. Analyse IA en cours...',
      candidature: {
        id: candidature.id,
        statut: candidature.statut,
        cv_url,
        diplome_url,
      },
    });
  } catch (error) {
    console.error('Erreur postuler:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/candidatures/moi — Mes candidatures [CANDIDAT]
// ─────────────────────────────────────────────────────────────
exports.mesCandidatures = async (req, res) => {
  try {
    const candidatures = await Candidature.findAll({
      where: { candidat_id: req.user.id },
      include: [{ model: Offre, as: 'offre', attributes: ['titre', 'description'] }],
      order: [['createdAt', 'DESC']],
    });
    return res.status(200).json({ candidatures });
  } catch (error) {
    console.error('Erreur mesCandidatures:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/candidatures/:id — Détail d'une candidature
// ─────────────────────────────────────────────────────────────
exports.getCandidatureById = async (req, res) => {
  try {
    const candidature = await Candidature.findByPk(req.params.id, {
      include: [
        { model: User, as: 'candidat', attributes: { exclude: ['password'] } },
        { model: Offre, as: 'offre' },
      ],
    });
    if (!candidature) return res.status(404).json({ message: 'Candidature introuvable.' });

    // Candidat peut seulement voir la sienne
    if (req.user.role === 'CANDIDAT' && candidature.candidat_id !== req.user.id) {
      return res.status(403).json({ message: 'Accès refusé.' });
    }

    return res.status(200).json({ candidature });
  } catch (error) {
    console.error('Erreur getCandidatureById:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/offres/:offre_id/candidatures — Tableau de bord RH
// ─────────────────────────────────────────────────────────────
exports.getCandidaturesParOffre = async (req, res) => {
  try {
    const candidatures = await Candidature.findAll({
      where: { offre_id: req.params.offre_id },
      include: [
        {
          model: User, as: 'candidat',
          attributes: ['id', 'nom', 'prenom', 'email'],
          include: [{ model: CandidatProfile, as: 'profil' }],
        },
      ],
      order: [['score_compatibilite', 'DESC']],  // Tri par score décroissant
    });
    return res.status(200).json({ total: candidatures.length, candidatures });
  } catch (error) {
    console.error('Erreur getCandidaturesParOffre:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// PATCH /api/candidatures/:id/retenir — Retenir un candidat [RH]
// ─────────────────────────────────────────────────────────────
exports.retenirCandidat = async (req, res) => {
  try {
    const candidature = await Candidature.findByPk(req.params.id);
    if (!candidature) return res.status(404).json({ message: 'Candidature introuvable.' });

    await candidature.update({ statut: 'RETENUE' });
    return res.status(200).json({ message: 'Candidat retenu.', candidature });
  } catch (error) {
    console.error('Erreur retenirCandidat:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// PATCH /api/candidatures/:id/refuser — Refuser un candidat [RH]
// ─────────────────────────────────────────────────────────────
exports.refuserCandidat = async (req, res) => {
  try {
    const candidature = await Candidature.findByPk(req.params.id);
    if (!candidature) return res.status(404).json({ message: 'Candidature introuvable.' });

    await candidature.update({ statut: 'REFUSEE' });
    return res.status(200).json({ message: 'Candidat refusé.', candidature });
  } catch (error) {
    console.error('Erreur refuserCandidat:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};
