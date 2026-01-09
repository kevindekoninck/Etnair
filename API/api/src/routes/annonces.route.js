import { Router } from "express";
import { auth } from "../Middleware/auth.js";
import {
  getAllAnnonces,
  getAnnonceById,
  createAnnonce,
  modifyAnnonce,
  deleteAnnonce,
  getMyAnnonces,
  getValidatedAnnonces,
  uploadFiles, // ← bien importé maintenant
  updateAnnonceStatus,
  getMyValidatedAnnonces,
} from "../controllers/annonces.controllers.js";

const router = Router();
/**
 * @swagger
 * components:
 *   schemas:
 *     Annonce:
 *       type: object
 *       properties:
 *         id:
 *           type: number
 *         Title:
 *           type: string
 *         Description:
 *           type: string
 *         Price:
 *           type: number
 *         Statut:
 *           type: string
 */
/**
 * @swagger
 * /annonces/validated:
 *   get:
 *     summary: Récupérer toutes les annonces validées
 *     tags: [Annonces]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *     responses:
 *       200:
 *         description: Liste paginée des annonces validées
 *       401:
 *         description: Non autorisé
 */
router.get("/validated", auth, getValidatedAnnonces);
/**
 * @swagger
 * /annonces/me:
 *   get:
 *     summary: Récupérer les annonces de l'utilisateur connecté
 *     tags: [Annonces]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Annonces de l'utilisateur
 *       401:
 *         description: Non autorisé
 */
router.get("/me", auth, getMyAnnonces);
router.get("/validated/me", auth, getMyValidatedAnnonces);
/**
 * @swagger
 * /annonces/{id}:
 *   get:
 *     summary: Récupérer une annonce par ID
 *     tags: [Annonces]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Annonce trouvée
 *       404:
 *         description: Annonce non trouvée
 */
router.get("/:id", auth, getAnnonceById);
router.get("/", getAllAnnonces);
/**
 * @swagger
 * /annonces/{id}/status:
 *   patch:
 *     summary: Modifier le statut d'une annonce (admin)
 *     tags: [Annonces]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Statut mis à jour
 */
router.patch("/:id/status", auth, updateAnnonceStatus); // Création avec upload
/**
 * @swagger
 * /annonces:
 *   post:
 *     summary: Créer une annonce
 *     tags: [Annonces]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               Title:
 *                 type: string
 *               Description:
 *                 type: string
 *               Price:
 *                 type: number
 *               Covers:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Annonce créée
 */
router.post("/", auth, uploadFiles, createAnnonce);
/**
 * @swagger
 * /annonces/{id}:
 *   patch:
 *     summary: Modifier une annonce
 *     tags: [Annonces]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Annonce modifiée
 */
router.patch("/:id", auth, modifyAnnonce);
router.delete("/:id", auth, deleteAnnonce);

export default router;
