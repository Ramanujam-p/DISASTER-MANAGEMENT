import Disaster from "../models/Disaster.js";

export const createDisaster = async (req, res) => {
  const disaster = await Disaster.create(req.body);
  res.status(201).json(disaster);
};

export const getDisasters = async (req, res) => {
  const disasters = await Disaster.find();
  res.json(disasters);
};