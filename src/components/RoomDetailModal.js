import React from "react";
import { Box, Typography, Button, Chip } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function RoomDetailModal({ room, onClose }) {
  const usageNow = room.usageNow ?? 0;
  const risk = room.risk ?? 0; // <-- use risk instead of usageNow

  // Determine status based on risk
  let status = "Normal";
  let statusColor = "success"; // green
  let predictionText = "Usage is within safe limits";

  if (risk < 0.3) {
    status = "Normal";
    statusColor = "success"; // green
    predictionText = "Usage is within safe limits";
  } else if (risk < 0.6) {
    status = "Warning";
    statusColor = "warning"; // orange / yellow
    predictionText = "⚠ Monitor usage closely";
  } else {
    status = "Critical";
    statusColor = "error"; // red
    predictionText = "⚠ Expected to exceed safe limits";
  }

  const data = room.usage || [
    { time: "00:00", value: 0.2 },
    { time: "04:00", value: 0.3 },
    { time: "08:00", value: 0.5 },
    { time: "12:00", value: 0.4 },
    { time: "16:00", value: 0.3 },
    { time: "20:00", value: 0.6 },
    { time: "24:00", value: 0.1 },
  ];

  const lineColorMap = {
    success: "#4caf50", // green
    warning: "#ffa726", // orange
    error: "#d32f2f",   // red
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
      onClick={onClose}
    >
      <Box
        sx={{
          background: "#fff",
          p: 4,
          borderRadius: 3,
          width: 400,
          boxShadow: 4,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Room header with status */}
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
          <Typography variant="h6">{room.id}</Typography>
          <Chip label={status} color={statusColor} size="small" />
        </Box>

        {/* Current usage */}
        <Typography variant="body1" sx={{ mb: 1 }}>
          Current Power Usage:
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
          {usageNow} kWh
        </Typography>

        {/* Prediction text */}
        <Typography variant="body2" color={statusColor} sx={{ mb: 2 }}>
          {predictionText}
        </Typography>

        {/* Past 24 hours chart */}
        <Typography variant="body2" sx={{ mb: 1 }}>
          Past 24 Hours Usage
        </Typography>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke={lineColorMap[statusColor]}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>

        {/* Close button */}
        <Box textAlign="right" mt={3}>
          <Button variant="contained" onClick={onClose}>
            Close
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
