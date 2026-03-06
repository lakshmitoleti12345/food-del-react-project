import express from "express";
import multer from "multer";
import { addFood } from "../controllers/foodController.js";

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

// Route: POST /api/food/add
router.post("/add", upload.single("image"), addFood);

export default router;