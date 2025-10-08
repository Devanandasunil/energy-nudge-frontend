import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import bgImage from "../assets/bg_img.jpg"; // ✅ Import the local image

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        backgroundImage: `url(${bgImage})`, // ✅ Use the imported image
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay to slightly darken the background */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.3)",
          zIndex: 0,
        }}
      />

      {/* Central card */}
      <Box
        sx={{
          backgroundColor: "rgba(255,255,255,0.95)",
          borderRadius: "16px",
          p: 6,
          textAlign: "center",
          maxWidth: 600,
          width: "90%",
          boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
          zIndex: 1, // make sure it's above overlay
        }}
      >
        {/* Icon */}
        <Box
          sx={{
            mb: 2,
            display: "flex",
            justifyContent: "center",
            fontSize: "2.5rem",
          }}
        >
          ⚡
        </Box>

        {/* Title */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            mb: 2,
          }}
        >
          Campus Energy Monitoring & Nudging System
        </Typography>

        {/* Description */}
        <Typography
          variant="body1"
          sx={{
            mb: 4,
            color: "#334155",
          }}
        >
          Monitor and predict energy consumption across campus buildings
        </Typography>

        {/* Button */}
        <Button
          variant="contained"
          color="primary"
          sx={{
            px: 6,
            py: 2,
            fontSize: "1.2rem",
            borderRadius: "12px",
            textTransform: "none",
          }}
          onClick={() => navigate("/select")}
        >
          Check Energy Consumption
        </Button>
      </Box>

      {/* Footer */}
      <Typography
        variant="body2"
        sx={{
          position: "absolute",
          bottom: "2%",
          color: "#f0f0f0",
          zIndex: 1,
        }}
      >
        © 2025 Campus Energy Initiative
      </Typography>
    </Box>
  );
}
