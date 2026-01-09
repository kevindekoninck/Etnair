import express from "express";
import {
  getReservationById,
  createReservation,
  getReservation,
  deleteReservation,
  getReservationsByUser,
  updateReservation,
} from "../controllers/reservation.controllers.js";
import { Router } from "express";
import { auth } from "../Middleware/auth.js";

const router = Router();

router.post("/", createReservation);
router.get("/", getReservation);
router.get("/:id", auth, getReservationById);
router.get("/user/:id", auth, getReservationsByUser);
router.delete("/:id", auth, deleteReservation);
router.patch("/:id", auth, updateReservation);

export default router;
