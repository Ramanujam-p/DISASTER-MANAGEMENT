import HelpRequest from "../models/HelpRequest.js";
import { classifySeverity } from "../services/aiService.js";

export const createHelpRequest = async (req, res) => {
  try {
    const { description, disaster, location } = req.body;

    const severity = await classifySeverity(description);

    const helpRequest = await HelpRequest.create({
      user: req.user._id,
      disaster,
      description,
      severity,
      location,
    });

    res.status(201).json(helpRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHelpRequests = async (req, res) => {
  const requests = await HelpRequest.find()
    .populate("user", "name email")
    .populate("disaster", "title type");

  res.json(requests);
};