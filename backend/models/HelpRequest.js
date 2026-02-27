import mongoose from "mongoose";

const helpRequestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    disaster: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Disaster",
    },
    description: {
      type: String,
      required: true,
    },
    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "CRITICAL"],
      default: "LOW",
    },
    status: {
      type: String,
      enum: ["PENDING", "VERIFIED", "ASSIGNED", "COMPLETED"],
      default: "PENDING",
    },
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
  },
  { timestamps: true }
);

helpRequestSchema.index({ location: "2dsphere" });

const HelpRequest = mongoose.model("HelpRequest", helpRequestSchema);

export default HelpRequest;