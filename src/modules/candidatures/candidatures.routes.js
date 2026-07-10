const express = require('express');
const router = express.Router();
const candidaturesController = require('./candidatures.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');
const { upload } = require('../../middlewares/upload.middleware');

/**
 * @swagger
 * tags:
 *   name: Candidatures
 *   description: Gestion des candidatures
 */

/**
 * @swagger
 * /api/candidatures:
 *   post:
 *     summary: Postuler à une offre (Candidat)
 *     tags: [Candidatures]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               offre_id:
 *                 type: integer
 *               cv:
 *                 type: string
 *                 format: binary
 *               diplome:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Candidature déposée avec succès
 */
router.post(
  '/',
  authMiddleware,
  roleMiddleware('CANDIDAT'),
  upload.fields([{ name: 'cv', maxCount: 1 }, { name: 'diplome', maxCount: 1 }]),
  candidaturesController.postuler
);

/**
 * @swagger
 * /api/candidatures/moi:
 *   get:
 *     summary: Liste des candidatures du candidat connecté
 *     tags: [Candidatures]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Succès
 */
router.get('/moi', authMiddleware, roleMiddleware('CANDIDAT'), candidaturesController.mesCandidatures);

/**
 * @swagger
 * /api/candidatures/{id}:
 *   get:
 *     summary: Détail d'une candidature
 *     tags: [Candidatures]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Succès
 */
router.get('/:id', authMiddleware, candidaturesController.getCandidatureById);

/**
 * @swagger
 * /api/candidatures/{id}/retenir:
 *   patch:
 *     summary: Retenir un candidat (RH/ADMIN)
 *     tags: [Candidatures]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Candidat retenu
 */
router.patch('/:id/retenir', authMiddleware, roleMiddleware('RH', 'ADMIN'), candidaturesController.retenirCandidat);

/**
 * @swagger
 * /api/candidatures/{id}/refuser:
 *   patch:
 *     summary: Refuser un candidat (RH/ADMIN)
 *     tags: [Candidatures]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Candidat refusé
 */
router.patch('/:id/refuser', authMiddleware, roleMiddleware('RH', 'ADMIN'), candidaturesController.refuserCandidat);

module.exports = router;
