import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel"
    },
    roomType: String,
    price: Number,
    capacity: Number
  },
  { timestamps: true }
);

export default mongoose.model("Room", roomSchema);
