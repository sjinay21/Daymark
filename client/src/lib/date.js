export function toDateInputValue(dateValue) {
  if (!dateValue) {
    return "";
  }

  if (typeof dateValue === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return dateValue;
  }

  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  return parsed.toISOString().split("T")[0];
}

export function formatDueDate(dateValue) {
  if (!dateValue) {
    return "No due date";
  }

  /*
  const parsed = new Date(`${dateValue}T00:00:00`);
  */
  const dateOnly = toDateInputValue(dateValue);
  const parsed = dateOnly ? new Date(`${dateOnly}T00:00:00`) : new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) {
    return String(dateValue);
  }

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
