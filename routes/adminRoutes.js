import express from "express";
import { registerAdmin, authAdmin } from "../controllers/adminController.js"; // ✅ note the .js

const adminRoutes = express.Router();

adminRoutes.post("/register", registerAdmin);
adminRoutes.post("/login", authAdmin);

export default adminRoutes;
