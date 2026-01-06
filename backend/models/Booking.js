import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room"
    },
    checkIn: Date,
    checkOut: Date,

    // ✅ PAYMENT FIELDS
    paymentMethod: {
      type: String,
      enum: ["CASH", "ONLINE"],
      required: true
    },
    paymentStatus: {
      type: String,
      enum: ["PENDING", "PAID"],
      default: "PENDING"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
