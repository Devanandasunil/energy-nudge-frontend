import React from "react";
import { Box } from "@mui/material";
import { getRoomColor } from "../services/colorUtils";

export default function RoomCard({ room, onClick }) {
  const color = getRoomColor(room.risk);

  return (
    <Box
      sx={{
        height: "150px",           // explicitly in px
        width: "200px",            // explicitly in px
        minHeight: "150px",
        minWidth: "200px",
        backgroundColor: color,
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: "12px",
        cursor: "pointer",
        fontSize: "2rem",          // bigger font
        fontWeight: "bold",
        animation: "blink 1s infinite",
        "@keyframes blink": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.5 },
        },
      }}
      onClick={onClick}
      title={`Risk: ${(room.risk * 100).toFixed(1)}%`}
    >
      {room.id}
    </Box>
  );
}
