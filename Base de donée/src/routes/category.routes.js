import express from "express"; // import categoryControllers from '../controllers/annonces.controllers.js';
import { Router } from "express";
const router = Router();
import { auth } from "../Middleware/auth.js";
import {
  getCategoryById,
  createCategory,
  getCategory,
  deleteCategory,
  modifyCategory,
} from "../controllers/category.controllers.js";

router.get("/", getCategory);
router.post("/", createCategory);
router.get("/:id", auth, getCategoryById);
router.delete("/:id", auth, deleteCategory);
router.patch("/:id", auth, modifyCategory);

export default router;
