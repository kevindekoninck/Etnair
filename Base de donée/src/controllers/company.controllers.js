import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const prisma = new PrismaClient();

// GET /users
export const getCompanyById = async (req, res) => {
  const { id } = req.params;
  try {
    const company = await prisma.company.findUnique({
      where: {
        id: Number(id),
      },
    });
    if (!company) {
      return res.status(404).json({ error: "company introuvable" });
    } else {
      res.json(company);
    }
  } catch (error) {
    console.error("Erreur getCompanyById:", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const getCompany = async (req, res) => {
  try {
    const company = await prisma.company.findMany();
    res.json(company);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// POST /company
export const createCompany = async (req, res) => {
  const {
    CompanyName,
    SiretNumber,
    CompanyPhone,
    CompanyEmail,
    LeaderName,
    userId,
  } = req.body;

  if (!SiretNumber) {
    return res.status(400).json({ error: "Le CompanyName est obligatoire" });
  }

  try {
    // Vérifier si le nom existe déjà
    const SiretExists = await prisma.company.findUnique({
      where: { SiretNumber },
    });

    if (SiretExists) {
      return res.status(400).json({ error: "Le Siret est déjà utilisé." });
    }

    // Création de la catégorie
    const newCompany = await prisma.company.create({
      data: {
        CompanyName,
        SiretNumber,
        CompanyPhone,
        CompanyEmail,
        LeaderName,
        userId,
      },
    });

    return res.json(newCompany);
  } catch (e) {
    console.error("Prisma Error:", e);
    return res.status(500).json({ error: "Impossible de créer la company" });
  }
};
/* --- MODIFY --- */
export const modifyCompany = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  if (!id || isNaN(Number(id))) {
    return res.status(400).json({ error: "ID invalide" });
  }
  try {
    // Vérifier que la company existe
    const existingCompany = await prisma.company.findUnique({
      where: { id: Number(id) },
    });
    if (!existingCompany) {
      return res.status(404).json({ error: "Entreprise introuvable" });
    }
    // Si userId est modifié, vérifier qu'il existe
    if (data.userId !== undefined) {
      const userExists = await prisma.users.findUnique({
        where: { id: Number(data.userId) },
      });
      if (!userExists) {
        return res.status(404).json({ error: "Utilisateur introuvable" });
      }
      data.userId = Number(data.userId);
    }
    const updatedCompany = await prisma.company.update({
      where: { id: Number(id) },
      data,
      include: {
        user: true,
      },
    });
    res.status(200).json(updatedCompany);
  } catch (error) {
    console.error("Erreur modifyCompany:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Entreprise introuvable" });
    }
    if (error.code === "P2002") {
      return res.status(400).json({ error: "SIRET ou email déjà utilisé" });
    }
    res.status(500).json({ error: "Erreur lors de la modification" });
  }
};
/* --- DELETE --- */
export const deleteCompany = async (req, res) => {
  const { id } = req.params;
  if (!id || isNaN(Number(id))) {
    return res.status(400).json({ error: "ID invalide" });
  }
  try {
    await prisma.company.delete({
      where: { id: Number(id) },
    });
    res.status(200).json({ message: "Entreprise supprimée avec succès" });
  } catch (error) {
    console.error("Erreur deleteCompany:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Entreprise introuvable" });
    }
    res.status(500).json({ error: "Erreur lors de la suppression" });
  }
};

export default {
  getCompanyById,
  createCompany,
  getCompany,
  deleteCompany,
  modifyCompany,
};
