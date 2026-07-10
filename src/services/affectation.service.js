const { CentreExamen } = require('../config/models');

/**
 * Calcule la distance en km entre deux points GPS (formule de Haversine)
 */
const haversine = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Rayon de la Terre en km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

/**
 * Trouve le centre d'examen le plus proche du candidat.
 * Si le candidat a un handicap, filtre d'abord les centres accessibles PMR.
 *
 * @param {Object} profil     - Profil candidat (latitude, longitude, handicap)
 * @param {String} date       - Date de l'épreuve (YYYY-MM-DD)
 * @returns {Object|null}     - Centre sélectionné ou null si aucun disponible
 */
const trouverMeilleurCentre = async (profil, date) => {
  try {
    const whereClause = {};

    // Priorité aux centres PMR si le candidat est en situation de handicap
    if (profil && profil.handicap) {
      whereClause.accessible_pmr = true;
    }

    const centres = await CentreExamen.findAll({ where: whereClause });
    if (!centres.length) return null;

    // Si le candidat n'a pas de coordonnées GPS, retourner le premier centre
    if (!profil || !profil.latitude || !profil.longitude) {
      return centres[0];
    }

    // Trier les centres par distance (le plus proche en premier)
    const centresAvecDistance = centres.map((centre) => ({
      centre,
      distance: haversine(
        profil.latitude,
        profil.longitude,
        centre.latitude,
        centre.longitude
      ),
    }));

    centresAvecDistance.sort((a, b) => a.distance - b.distance);

    const meilleur = centresAvecDistance[0];
    console.log(`📍 Centre sélectionné: ${meilleur.centre.nom} (${meilleur.distance.toFixed(1)} km)`);

    return meilleur.centre;
  } catch (error) {
    console.error('Erreur affectation centre:', error);
    return null;
  }
};

module.exports = { trouverMeilleurCentre, haversine };
