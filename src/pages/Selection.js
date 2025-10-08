import React, { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import logoTop from "../assets/logo-top.jpg"; // your logo

const hostels = ["Oprah", "EVR", "SRR", "DMR"];
const colleges = ["CSE", "ECE", "MECH", "CIVIL"];

export default function Selection() {
  const [selectedType, setSelectedType] = useState(null);
  const [buildingList, setBuildingList] = useState([]);
  const navigate = useNavigate();

  const handleTypeClick = (type) => {
    setSelectedType(type);
    setBuildingList(type === "hostel" ? hostels : colleges);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: 6,
        position: "relative",
      }}
    >
      {/* Top title */}
      <Typography variant="h5" sx={{ mb: 4, fontWeight: "bold" }}>
        Select Building Type
      </Typography>

      {/* Type cards */}
      <Box sx={{ display: "flex", gap: 4 }}>
        <Box
          onClick={() => handleTypeClick("hostel")}
          sx={{
            cursor: "pointer",
            border: selectedType === "hostel" ? "2px solid #1976d2" : "1px solid #ccc",
            borderRadius: 2,
            p: 4,
            textAlign: "center",
            width: 180,
            transition: "all 0.2s",
            "&:hover": {
              transform: "scale(1.05)",
              borderColor: "#1976d2",
            },
          }}
        >
          <Typography sx={{ fontSize: 40, mb: 1 }}>🏠</Typography>
          <Typography variant="h6">Hostel</Typography>
          <Typography variant="body2" color="text.secondary">
            Monitor hostel energy usage
          </Typography>
        </Box>

        <Box
          onClick={() => handleTypeClick("college")}
          sx={{
            cursor: "pointer",
            border: selectedType === "college" ? "2px solid #1976d2" : "1px solid #ccc",
            borderRadius: 2,
            p: 4,
            textAlign: "center",
            width: 180,
            transition: "all 0.2s",
            "&:hover": {
              transform: "scale(1.05)",
              borderColor: "#1976d2",
            },
          }}
        >
          <Typography sx={{ fontSize: 40, mb: 1 }}>🏫</Typography>
          <Typography variant="h6">College</Typography>
          <Typography variant="body2" color="text.secondary">
            Monitor college building energy
          </Typography>
        </Box>
      </Box>

      {/* Buildings list */}
      {buildingList.length > 0 && (
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 4, justifyContent: "center" }}>
          {buildingList.map((b) => (
            <Button
              key={b}
              variant="outlined"
              onClick={() => navigate(`/building/${b}`)}
              sx={{
                px: 3,
                py: 1,
                borderColor: "#1976d2",
                color: "#1976d2",
                "&:hover": {
                  backgroundColor: "#e3f2fd",
                },
              }}
            >
              {b}
            </Button>
          ))}
        </Box>
      )}

      {/* Small button for What-If Simulator */}
      <Button
        variant="contained"
        size="small"
        onClick={() => navigate("/what-if-simulator")}
        sx={{
          position: "absolute",
          bottom: 30,
          left: 30,
          backgroundColor: "#1976d2",
          color: "white",
          borderRadius: "20px",
          textTransform: "none",
          "&:hover": {
            backgroundColor: "#1565c0",
          },
        }}
      >
        ⚙️ What-If Simulator
      </Button>

      {/* Bottom-right logo */}
      <img
        src={logoTop}
        alt="Logo"
        style={{
          position: "absolute",
          bottom: 20,
          right: 20,
          width: 80,
          height: "auto",
        }}
      />
    </Box>
  );
}
