const express = require('express');
const router = express.Router();
const centresController = require('./centres.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');

/**
 * @swagger
 * tags:
 *   name: Centres
 *   description: Gestion des centres d'examen
 */

/**
 * @swagger
 * /api/centres:
 *   get:
 *     summary: Liste des centres d'examen
 *     tags: [Centres]
 *     responses:
 *       200:
 *         description: Succès
 */
router.get('/', centresController.getAllCentres);

/**
 * @swagger
 * /api/centres/{id}:
 *   get:
 *     summary: Détail d'un centre
 *     tags: [Centres]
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
router.get('/:id', centresController.getCentreById);

/**
 * @swagger
 * /api/centres:
 *   post:
 *     summary: Ajouter un centre (ADMIN)
 *     tags: [Centres]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *               adresse:
 *                 type: string
 *               ville:
 *                 type: string
 *               code_postal:
 *                 type: string
 *               latitude:
 *                 type: number
 *               longitude:
 *                 type: number
 *               accessible_pmr:
 *                 type: boolean
 *               capacite_max:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Centre créé
 */
router.post('/', authMiddleware, roleMiddleware('ADMIN'), centresController.createCentre);

/**
 * @swagger
 * /api/centres/{id}:
 *   put:
 *     summary: Modifier un centre (ADMIN)
 *     tags: [Centres]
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
 *         description: Centre modifié
 */
router.put('/:id', authMiddleware, roleMiddleware('ADMIN'), centresController.updateCentre);

module.exports = router;
