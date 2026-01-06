import express from "express";
import { bookRoom, myBookings } from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, bookRoom);
router.get("/my", protect, myBookings);

export default router;
