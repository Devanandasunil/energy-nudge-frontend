export const getRoomColor = (risk) => {
  if (risk < 0.6) return "#28a745"; // green
  if (risk < 0.8) return "#ffc107"; // yellow
  return "#dc3545"; // red
};
