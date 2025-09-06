import express from "express";
import { createReview, getReviewsByMovie } from "../controllers/reviewController.js";
import { authenticateUser } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/review/:movieId", getReviewsByMovie);
router.post("/review", authenticateUser, createReview);

export default router;
