import Booking from "../models/Booking.js";
import Room from "../models/Room.js";

// =======================
// USER: BOOK ROOM
// =======================
export const bookRoom = async (req, res) => {
  try {
    const { roomId, checkIn, checkOut, paymentMethod } = req.body;

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    const booking = await Booking.create({
      user: req.user._id,
      room: roomId,
      checkIn,
      checkOut,
      paymentMethod,
      paymentStatus: paymentMethod === "ONLINE" ? "PAID" : "PENDING"
    });

    res.status(201).json({
      success: true,
      booking
    });
  } catch (error) {
    console.error("BOOK ROOM ERROR:", error);
    res.status(500).json({ message: "Booking failed" });
  }
};

// =======================
// USER: GET MY BOOKINGS
// =======================
export const myBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("room")
      .populate("user", "name email");

    res.json({
      success: true,
      bookings
    });
  } catch (error) {
    console.error("MY BOOKINGS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};
