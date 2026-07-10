const express = require('express');
const router = express.Router();
const convocationsController = require('./convocations.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');

/**
 * @swagger
 * tags:
 *   name: Convocations
 *   description: Gestion des convocations et résultats
 */

/**
 * @swagger
 * /api/convocations:
 *   post:
 *     summary: Générer une convocation (RH/ADMIN)
 *     tags: [Convocations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               candidature_id:
 *                 type: integer
 *               date_epreuve:
 *                 type: string
 *                 format: date
 *               heure_debut:
 *                 type: string
 *     responses:
 *       201:
 *         description: Convocation générée
 */
router.post('/', authMiddleware, roleMiddleware('RH', 'ADMIN'), convocationsController.genererConvocation);

/**
 * @swagger
 * /api/convocations/moi:
 *   get:
 *     summary: Mes convocations (Candidat)
 *     tags: [Convocations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Succès
 */
router.get('/moi', authMiddleware, roleMiddleware('CANDIDAT'), convocationsController.mesConvocations);

/**
 * @swagger
 * /api/convocations/{id}:
 *   get:
 *     summary: Détail d'une convocation
 *     tags: [Convocations]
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
router.get('/:id', authMiddleware, convocationsController.getConvocationById);

/**
 * @swagger
 * /api/convocations/{id}/resultats:
 *   post:
 *     summary: Saisir les résultats des épreuves (RH/ADMIN)
 *     tags: [Convocations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               note_oral:
 *                 type: number
 *               note_ecrit:
 *                 type: number
 *               commentaire:
 *                 type: string
 *     responses:
 *       200:
 *         description: Résultats enregistrés
 */
router.post('/:id/resultats', authMiddleware, roleMiddleware('RH', 'ADMIN'), convocationsController.saisirResultats);

module.exports = router;
