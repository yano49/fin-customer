import mongoose from "mongoose";

const CustomerSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    dateOfBirth: { type: Date, required: [true, "Date of Birth is required"] },
    memberNumber: { type: Number, required: [true, "Member Number is required"], min: 1 },
    interests: { type: String, required: [true, "Interests are required"], trim: true }, // comma-separated string
  },
  { timestamps: true }
);

// Avoid recompiling model during hot reload in dev
export default mongoose.models.Customer || mongoose.model("Customer", CustomerSchema);
