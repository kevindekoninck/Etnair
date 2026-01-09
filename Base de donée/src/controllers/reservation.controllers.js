import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const prisma = new PrismaClient();

// GET /users
export const getReservationById = async (req, res) => {
  const { id } = req.params;
  try {
    const reservation = await prisma.reservation.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        annonces: true,
      },
    });
    if (!reservation) {
      return res.status(404).json({ error: "Reservation introuvable" });
    } else {
      res.json(reservation);
    }
  } catch (error) {
    console.error("Erreur getrReservationById:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const getReservation = async (req, res) => {
  try {
    const reservation = await prisma.reservation.findMany();
    res.json(reservation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// POST /company
export const createReservation = async (req, res) => {
  const {
    arrivalDate,
    departureDate,
    GuestNb,
    TotalCost,
    Status,
    annoncesId,
    UserId,
  } = req.body;

  // Validation des dates
  const arrival = new Date(arrivalDate);
  const departure = new Date(departureDate);
  if (isNaN(arrival.getTime()) || isNaN(departure.getTime())) {
    return res.status(400).json({ error: "Format de date invalide" });
  }

  // Validation du nombre de guests
  if (GuestNb < 1) {
    return res
      .status(400)
      .json({ error: "Le nombre d'invités doit être au moins 1" });
  }
  // Validation du coût total
  if (TotalCost <= 0) {
    return res
      .status(400)
      .json({ error: "Le coût total doit être supérieur à 0" });
  }

  try {
    // Création de la catégorie
    const newreservation = await prisma.reservations.create({
      data: {
        arrivalDate: arrival,
        departureDate: departure,
        GuestNb,
        TotalCost,
        Status,
        annoncesId,
        UserId,
      },
    });

    return res.json(newreservation);
  } catch (e) {
    console.error("Prisma Error:", e);
    return res
      .status(500)
      .json({ error: "Impossible de créer la newreservation" });
  }
};
/* --- DELETE --- */
export const deleteReservation = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.reservation.delete({
      where: { id: Number(id) },
    });

    res.status(200).json({ message: "reservation supprimée avec succès" });
  } catch (error) {
    console.error("Erreur deleterreservation:", error);
    res
      .status(500)
      .json({ error: "Erreur lors de la suppression de la reservation" });
  }
};
/* --- GET BY USER ID --- */
export const getReservationsByUser = async (req, res) => {
  const { userId } = req.params;
  if (!userId || isNaN(Number(userId))) {
    return res.status(400).json({ error: "userId invalide" });
  }
  // Vérifier que l'utilisateur peut voir ses propres réservations ou qu'il est admin
  if (!req.user?.isadmin && Number(userId) !== (req.user?.id || req.userId)) {
    return res.status(403).json({ error: "Accès interdit" });
  }
  try {
    const reservations = await prisma.reservations.findMany({
      where: { UserId: Number(userId) },
      include: {
        anonces: {
          include: {
            user: true,
            category: true,
          },
        },
        user: true,
        review: true,
      },
      orderBy: {
        arrivalDate: "desc",
      },
    });
    res.status(200).json(reservations);
  } catch (error) {
    console.error("Erreur getReservationsByUser:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

/* --- UPDATE --- */
export const updateReservation = async (req, res) => {
  const { id } = req.params;
  const { arrivalDate, departureDate, GuestNb, TotalCost, Status } = req.body;
  if (!id || isNaN(Number(id))) {
    return res.status(400).json({ error: "ID invalide" });
  }
  try {
    // Vérifier que la réservation existe
    const existingReservation = await prisma.reservations.findUnique({
      where: { id: Number(id) },
    });
    if (!existingReservation) {
      return res.status(404).json({ error: "Réservation introuvable" });
    }
    // Vérifier les permissions
    if (
      !req.user?.isadmin &&
      existingReservation.UserId !== (req.user?.id || req.userId)
    ) {
      return res.status(403).json({ error: "Accès interdit" });
    }
    const updateData = {};
    if (arrivalDate !== undefined) {
      const arrival = new Date(arrivalDate);
      if (isNaN(arrival.getTime())) {
        return res
          .status(400)
          .json({ error: "Format de date d'arrivée invalide" });
      }
      updateData.arrivalDate = arrival;
    }
    if (departureDate !== undefined) {
      const departure = new Date(departureDate);
      if (isNaN(departure.getTime())) {
        return res
          .status(400)
          .json({ error: "Format de date de départ invalide" });
      }
      updateData.departureDate = departure;
    }
    if (GuestNb !== undefined) {
      if (GuestNb < 1) {
        return res
          .status(400)
          .json({ error: "Le nombre d'invités doit être au moins 1" });
      }
      updateData.GuestNb = Number(GuestNb);
    }
    if (TotalCost !== undefined) {
      if (TotalCost <= 0) {
        return res
          .status(400)
          .json({ error: "Le coût total doit être supérieur à 0" });
      }
      updateData.TotalCost = Number(TotalCost);
    }
    if (Status !== undefined) {
      updateData.Status = Status;
    }
    const updatedReservation = await prisma.reservations.update({
      where: { id: Number(id) },
      data: updateData,
      include: {
        anonces: {
          include: {
            user: true,
            category: true,
          },
        },
        user: true,
        review: true,
      },
    });
    res.status(200).json(updatedReservation);
  } catch (error) {
    console.error("Erreur updateReservation:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Réservation introuvable" });
    }
    res.status(500).json({ error: "Erreur lors de la modification" });
  }
};
export default {
  getReservationById,
  createReservation,
  getReservation,
  deleteReservation,
  getReservationsByUser,
  updateReservation,
};
