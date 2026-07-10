const { Convocation, Candidature, CentreExamen, ResultatEpreuve, User } = require('../../config/models');
const affectationService = require('../../services/affectation.service');
const emailService = require('../../services/email.service');

// ─────────────────────────────────────────────────────────────
// POST /api/convocations — Générer une convocation [RH]
// ─────────────────────────────────────────────────────────────
exports.genererConvocation = async (req, res) => {
  try {
    const { candidature_id, date_epreuve, heure_debut } = req.body;

    const candidature = await Candidature.findByPk(candidature_id, {
      include: [
        { model: User, as: 'candidat', include: [{ association: 'profil' }] },
        { association: 'offre' },
      ],
    });

    if (!candidature) return res.status(404).json({ message: 'Candidature introuvable.' });
    if (candidature.statut !== 'RETENUE') {
      return res.status(400).json({ message: 'Le candidat doit être retenu avant la convocation.' });
    }

    // Affecter automatiquement le centre le plus proche
    const centre = await affectationService.trouverMeilleurCentre(
      candidature.candidat.profil,
      date_epreuve
    );

    if (!centre) return res.status(400).json({ message: 'Aucun centre disponible à cette date.' });

    const convocation = await Convocation.create({
      candidature_id,
      centre_id: centre.id,
      date_epreuve,
      heure_debut: heure_debut || '09:00:00',
      statut: 'ENVOYEE',
    });

    // Envoyer la convocation par email
    await emailService.envoyerConvocation(
      candidature.candidat,
      centre,
      convocation
    );

    return res.status(201).json({
      message: 'Convocation générée et envoyée.',
      convocation,
      centre: { nom: centre.nom, adresse: centre.adresse, ville: centre.ville },
    });
  } catch (error) {
    console.error('Erreur genererConvocation:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/convocations/moi — Mes convocations [CANDIDAT]
// ─────────────────────────────────────────────────────────────
exports.mesConvocations = async (req, res) => {
  try {
    const convocations = await Convocation.findAll({
      include: [
        {
          model: Candidature, as: 'candidature',
          where: { candidat_id: req.user.id },
          include: [{ association: 'offre', attributes: ['titre'] }],
        },
        { model: CentreExamen, as: 'centre' },
      ],
    });
    return res.status(200).json({ convocations });
  } catch (error) {
    console.error('Erreur mesConvocations:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/convocations/:id — Détail d'une convocation
// ─────────────────────────────────────────────────────────────
exports.getConvocationById = async (req, res) => {
  try {
    const convocation = await Convocation.findByPk(req.params.id, {
      include: [
        { model: CentreExamen, as: 'centre' },
        { model: ResultatEpreuve, as: 'resultat' },
      ],
    });
    if (!convocation) return res.status(404).json({ message: 'Convocation introuvable.' });
    return res.status(200).json({ convocation });
  } catch (error) {
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ─────────────────────────────────────────────────────────────
// POST /api/convocations/:id/resultats — Saisir les notes [RH]
// ─────────────────────────────────────────────────────────────
exports.saisirResultats = async (req, res) => {
  try {
    const { note_oral, note_ecrit, commentaire } = req.body;
    const convocation = await Convocation.findByPk(req.params.id);
    if (!convocation) return res.status(404).json({ message: 'Convocation introuvable.' });

    const [resultat, created] = await ResultatEpreuve.findOrCreate({
      where: { convocation_id: convocation.id },
      defaults: { note_oral, note_ecrit, commentaire, saisi_par: req.user.id },
    });

    if (!created) await resultat.update({ note_oral, note_ecrit, commentaire, saisi_par: req.user.id });

    await convocation.update({ statut: 'CONFIRMEE' });

    return res.status(200).json({ message: 'Résultats enregistrés.', resultat });
  } catch (error) {
    console.error('Erreur saisirResultats:', error);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};
