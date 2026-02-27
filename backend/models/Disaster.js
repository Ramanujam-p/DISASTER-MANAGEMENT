import mongoose from "mongoose";

const disasterSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, required: true },
    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "CRITICAL"],
      default: "LOW",
    },
    description: { type: String },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

disasterSchema.index({ location: "2dsphere" });

const Disaster = mongoose.model("Disaster", disasterSchema);
export default Disaster;