import express from "express";
import { createHotel, getHotels,deleteHotel } from "../controllers/hotelController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js"; // ✅ ADD THIS LINE

const router = express.Router();

// ADMIN: ADD HOTEL WITH IMAGE
router.post(
  "/",
  protect,
  adminOnly,
  upload.single("image"),
  createHotel
);
// ADMIN: DELETE HOTEL
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteHotel
);

// USER: GET HOTELS
router.get("/", getHotels);

export default router;
