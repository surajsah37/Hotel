import Hotel from "../models/Hotel.js";
import fs from "fs";

// =======================
// CREATE HOTEL
// =======================
export const createHotel = async (req, res) => {
  try {
    const { name, city, address, description, rating } = req.body;

    const hotel = await Hotel.create({
      name,
      city,
      address,
      description,
      rating,
      image: req.file ? req.file.path : null
    });

    res.status(201).json({
      success: true,
      hotel
    });
  } catch (error) {
    console.error("CREATE HOTEL ERROR:", error);
    res.status(500).json({ message: "Failed to create hotel" });
  }
};

// =======================
// GET ALL HOTELS
// =======================
export const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.json({
      success: true,
      hotels
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch hotels" });
  }
};

// =======================
// DELETE HOTEL (ADMIN)
// =======================
export const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    // SAFE IMAGE DELETE
    if (hotel.image && fs.existsSync(hotel.image)) {
      fs.unlinkSync(hotel.image);
    }

    await hotel.deleteOne();

    res.json({
      success: true,
      message: "Hotel deleted successfully"
    });
  } catch (error) {
    console.error("DELETE HOTEL ERROR:", error);
    res.status(500).json({ message: "Failed to delete hotel" });
  }
};
