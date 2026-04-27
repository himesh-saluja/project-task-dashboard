export const STATUSES = ["pending", "in_progress", "completed", "blocked"];
export const PRIORITIES = ["low", "medium", "high", "critical"];
export const MODULES = ["Authentication", "Dashboard", "Reporting", "Billing", "Notification", "User Management"];

export const prettyLabel = (value) =>
  value
    ? value
        .replaceAll("_", " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    : "";
