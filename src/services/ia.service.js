const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
require('dotenv').config();

const IA_URL = process.env.IA_SERVICE_URL || 'http://localhost:8000';

/**
 * Envoie le CV et le diplôme au microservice IA pour analyse.
 * Retourne le score de compatibilité et les alertes.
 *
 * @param {Object} candidature - La candidature avec cv_path, diplome_path
 * @param {Object} offre       - L'offre avec competences_requises, diplome_requis, experience_requise
 * @returns {Object} { score, alerte_incoherence, details }
 */
const analyser = async (candidature, offre) => {
  try {
    const form = new FormData();

    // Joindre les fichiers
    form.append('cv', fs.createReadStream(candidature.cv_path));
    form.append('diplome', fs.createReadStream(candidature.diplome_path));

    // Joindre les critères de l'offre
    form.append('competences_requises', JSON.stringify(offre.competences_requises));
    form.append('diplome_requis', offre.diplome_requis || '');
    form.append('experience_requise', offre.experience_requise || '');

    const response = await axios.post(`${IA_URL}/analyser`, form, {
      headers: form.getHeaders(),
      timeout: 60000, // 60 secondes max
    });

    return {
      score: response.data.score,
      alerte_incoherence: response.data.alerte_incoherence || false,
      details: response.data.details || {},
    };
  } catch (error) {
    console.error('Erreur appel microservice IA:', error.message);
    // Retourner un score par défaut en cas d'erreur du microservice
    return {
      score: null,
      alerte_incoherence: false,
      details: { erreur: 'Microservice IA indisponible' },
    };
  }
};

module.exports = { analyser };
