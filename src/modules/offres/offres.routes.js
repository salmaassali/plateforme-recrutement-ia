const express = require('express');
const router = express.Router();
const offresController = require('./offres.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');

/**
 * @swagger
 * tags:
 *   name: Offres
 *   description: Gestion des offres d'emploi
 */

/**
 * @swagger
 * /api/offres:
 *   get:
 *     summary: Liste des offres ouvertes
 *     tags: [Offres]
 *     responses:
 *       200:
 *         description: Succès
 */
router.get('/', offresController.getAllOffres);

/**
 * @swagger
 * /api/offres/{id}:
 *   get:
 *     summary: Détail d'une offre
 *     tags: [Offres]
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
router.get('/:id', offresController.getOffreById);

/**
 * @swagger
 * /api/offres:
 *   post:
 *     summary: Créer une offre (RH/ADMIN)
 *     tags: [Offres]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titre:
 *                 type: string
 *               description:
 *                 type: string
 *               competences_requises:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     nom: 
 *                       type: string
 *                     poids:
 *                       type: integer
 *     responses:
 *       201:
 *         description: Offre créée
 */
router.post('/', authMiddleware, roleMiddleware('RH', 'ADMIN'), offresController.createOffre);

/**
 * @swagger
 * /api/offres/{id}:
 *   put:
 *     summary: Modifier une offre (RH/ADMIN)
 *     tags: [Offres]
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
 *         description: Offre modifiée
 */
router.put('/:id', authMiddleware, roleMiddleware('RH', 'ADMIN'), offresController.updateOffre);

/**
 * @swagger
 * /api/offres/{id}:
 *   delete:
 *     summary: Supprimer une offre (RH/ADMIN)
 *     tags: [Offres]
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
 *         description: Offre supprimée
 */
router.delete('/:id', authMiddleware, roleMiddleware('RH', 'ADMIN'), offresController.deleteOffre);

/**
 * @swagger
 * /api/offres/{id}/fermer:
 *   patch:
 *     summary: Fermer une offre (RH/ADMIN)
 *     tags: [Offres]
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
 *         description: Offre fermée
 */
router.patch('/:id/fermer', authMiddleware, roleMiddleware('RH', 'ADMIN'), offresController.fermerOffre);

module.exports = router;
