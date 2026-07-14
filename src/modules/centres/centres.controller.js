const { CentreExamen } = require('../../config/models');

// GET /api/centres
exports.getAllCentres = async (req, res) => {
  try {
    const centres = await CentreExamen.findAll({ order: [['ville', 'ASC']] });
    return res.status(200).json({ centres });
  } catch (error) {
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// GET /api/centres/:id
exports.getCentreById = async (req, res) => {
  try {
    const centre = await CentreExamen.findByPk(req.params.id);
    if (!centre) return res.status(404).json({ message: 'Centre introuvable.' });
    return res.status(200).json({ centre });
  } catch (error) {
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// POST /api/centres  [ADMIN]
exports.createCentre = async (req, res) => {
  try {
    const { nom, adresse, ville, code_postal, latitude, longitude, accessible_pmr, capacite_max } = req.body;
    const centre = await CentreExamen.create({ nom, adresse, ville, code_postal, latitude, longitude, accessible_pmr, capacite_max });
    return res.status(201).json({ message: 'Centre créé.', centre });
  } catch (error) {
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// PUT /api/centres/:id  [ADMIN]
exports.updateCentre = async (req, res) => {
  try {
    const centre = await CentreExamen.findByPk(req.params.id);
    if (!centre) return res.status(404).json({ message: 'Centre introuvable.' });
    await centre.update(req.body);
    return res.status(200).json({ message: 'Centre mis à jour.', centre });
  } catch (error) {
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};
