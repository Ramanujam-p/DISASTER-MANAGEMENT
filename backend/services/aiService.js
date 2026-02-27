import OpenAI from "openai";

export const classifySeverity = async (description) => {
  const text = description.toLowerCase();

  if (
    text.includes("trapped") ||
    text.includes("critical") ||
    text.includes("dying") ||
    text.includes("roof") ||
    text.includes("rising rapidly")
  ) {
    return "CRITICAL";
  }

  if (
    text.includes("flood") ||
    text.includes("injured") ||
    text.includes("urgent")
  ) {
    return "MEDIUM";
  }

  return "LOW";
};