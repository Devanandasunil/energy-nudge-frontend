import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import RoomDetailModal from "../components/RoomDetailModal";

const generateRooms = (floor) =>
  Array.from({ length: 60 }, (_, i) => ({
    id: `F${floor}-R${i + 1}`,
    risk: Math.random(),
    usageNow: (Math.random() * 8).toFixed(1),
  }));

export default function Building() {
  const { buildingId } = useParams();
  const [floor, setFloor] = useState(1);
  const [rooms, setRooms] = useState(generateRooms(1));
  const [selectedRoom, setSelectedRoom] = useState(null);
  const totalFloors = 3;

  useEffect(() => {
    setRooms(generateRooms(floor));
  }, [floor]);

  const getColor = (risk) => {
    if (risk < 0.3) return "green";
    if (risk < 0.6) return "yellow";
    return "red";
  };

  return (
    <Box sx={{ padding: 4, backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
        {buildingId} Building - Floor {floor}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))",
          gap: 10,
        }}
      >
        {rooms.map((room) => (
          <Box
            key={room.id}
            sx={{
              height: 60,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 4,
              fontWeight: "bold",
              cursor: "pointer",
              border: "2px solid",
              borderColor:
                getColor(room.risk) === "green"
                  ? "#28a745"
                  : getColor(room.risk) === "yellow"
                  ? "#ffc107"
                  : "#dc3545",
              backgroundColor:
                getColor(room.risk) === "green"
                  ? "#d4edda"
                  : getColor(room.risk) === "yellow"
                  ? "#fff3cd"
                  : "#f8d7da",
              animation:
                getColor(room.risk) === "red" ? "blink 1s infinite" : "none",
              transition: "transform 0.2s",
              "&:hover": { transform: "scale(1.1)" },
            }}
            title={`Room ${room.id} - Risk: ${room.risk.toFixed(2)}`}
            onClick={() => setSelectedRoom(room)}
          >
            {room.id.split("-")[1]}
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Button
          onClick={() => setFloor((f) => Math.max(1, f - 1))}
          disabled={floor === 1}
          sx={{ mr: 2 }}
        >
          Previous Floor
        </Button>
        <Button
          onClick={() => setFloor((f) => Math.min(totalFloors, f + 1))}
          disabled={floor === totalFloors}
        >
          Next Floor
        </Button>
      </Box>

      {selectedRoom && (
        <RoomDetailModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
        />
      )}

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </Box>
  );
}
