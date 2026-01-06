import express from "express";
import {
  createRoom,
  getRoomsByHotel,
  deleteRoom
} from "../controllers/roomController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// =======================
// ADMIN: ADD ROOM
// =======================
router.post("/", protect, adminOnly, createRoom);

// =======================
// USER: GET ROOMS BY HOTEL
// =======================
router.get("/:hotelId", getRoomsByHotel);

// =======================
// ADMIN: DELETE ROOM
// =======================
router.delete("/:id", protect, adminOnly, deleteRoom);

export default router;
