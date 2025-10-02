import mongoose from "mongoose";

const CustomerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date, required: true },
    memberNumber: { type: Number, required: true, min: 0 },
    interests: { type: String, required: true, trim: true }, // comma separated
  },
  { timestamps: true }
);

// Avoid recompiling model during hot reload
export default mongoose.models.Customer || mongoose.model("Customer", CustomerSchema);
