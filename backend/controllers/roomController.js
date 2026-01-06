import Room from "../models/Room.js";
import Hotel from "../models/Hotel.js";

// =======================
// ADMIN: ADD ROOM
// =======================
export const createRoom = async (req, res) => {
  try {
    const { hotelId, roomType, price, capacity } = req.body;

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    const room = await Room.create({
      hotel: hotelId,
      roomType,
      price,
      capacity
    });

    res.status(201).json({
      success: true,
      room
    });
  } catch (error) {
    console.error("CREATE ROOM ERROR:", error);
    res.status(500).json({ message: "Failed to create room" });
  }
};

// =======================
// USER: GET ROOMS BY HOTEL
// =======================
export const getRoomsByHotel = async (req, res) => {
  try {
    const rooms = await Room.find({ hotel: req.params.hotelId });

    res.json({
      success: true,
      rooms
    });
  } catch (error) {
    console.error("GET ROOMS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch rooms" });
  }
};

// =======================
// ADMIN: DELETE ROOM
// =======================
export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    await room.deleteOne();

    res.json({
      success: true,
      message: "Room deleted successfully"
    });
  } catch (error) {
    console.error("DELETE ROOM ERROR:", error);
    res.status(500).json({ message: "Failed to delete room" });
  }
};
