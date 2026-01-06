import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema(
  {
    name: String,
    city: String,
    address: String,
    description: String,
    rating: Number,
    image: String
  },
  { timestamps: true }
);

export default mongoose.model("Hotel", hotelSchema);
