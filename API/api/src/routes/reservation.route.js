import { Router } from "express";
import {
  getReservationById,
  createReservation,
  deleteReservation,
  getReservationsByUser,
} from "../controllers/reservation.controllers.js";
import { auth } from "../Middleware/auth.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Reservations
 *   description: Gestion des réservations
 */

/**
 * @swagger
 * /reservations/me:
 *   get:
 *     summary: Récupérer toutes les réservations de l'utilisateur connecté
 *     tags: [Reservations]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Liste des réservations de l'utilisateur
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reservation'
 *       401:
 *         description: Non authentifié
 */
router.get("/me", auth, getReservationsByUser);

/**
 * @swagger
 * /reservations:
 *   post:
 *     summary: Créer une réservation
 *     tags: [Reservations]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - GuestNb
 *               - annoncesId
 *               - dates
 *             properties:
 *               GuestNb:
 *                 type: integer
 *                 example: 2
 *               annoncesId:
 *                 type: integer
 *                 example: 5
 *               dates:
 *                 type: array
 *                 items:
 *                   type: string
 *                   example: "2026-01-10"
 *     responses:
 *       201:
 *         description: Réservation créée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reservation'
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non authentifié
 */
router.post("/", auth, createReservation);

/**
 * @swagger
 * /reservations/{id}:
 *   get:
 *     summary: Récupérer une réservation par ID
 *     tags: [Reservations]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la réservation
 *     responses:
 *       200:
 *         description: Réservation trouvée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reservation'
 *       404:
 *         description: Réservation introuvable
 *       403:
 *         description: Accès interdit
 */
router.get("/:id", auth, getReservationById);

/**
 * @swagger
 * /reservations/{id}:
 *   delete:
 *     summary: Supprimer une réservation
 *     tags: [Reservations]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la réservation
 *     responses:
 *       200:
 *         description: Réservation supprimée avec succès
 *       404:
 *         description: Réservation introuvable
 *       403:
 *         description: Accès interdit
 */
router.delete("/:id", auth, deleteReservation);

export default router;
