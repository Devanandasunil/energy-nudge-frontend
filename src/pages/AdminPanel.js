import React, { useState } from "react";
import { Box, Typography, Button, TextField, MenuItem } from "@mui/material";
import * as XLSX from "xlsx"; // Excel export
import jsPDF from "jspdf"; // PDF export
import "jspdf-autotable";

const buildings = ["Oprah", "EVR", "SRR", "DMR", "CSE", "ECE", "MECH", "CIVIL"];
const floors = [1, 2, 3];
const ADMIN_PASSWORD = "admin123";

export default function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const [selectedBuilding, setSelectedBuilding] = useState("");
  const [selectedFloor, setSelectedFloor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [data, setData] = useState([]);

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
    } else {
      alert("Incorrect password!");
      setPassword("");
    }
  };

  const fetchData = () => {
    const dummyData = Array.from({ length: 10 }, (_, i) => ({
      room: `R${i + 1}`,
      consumption: (Math.random() * 10).toFixed(2),
    }));
    setData(dummyData);
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
    XLSX.writeFile(workbook, "EnergyReport.xlsx");
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Energy Consumption Report", 14, 20);
    doc.autoTable({
      startY: 30,
      head: [["Room", "Consumption (kWh)"]],
      body: data.map((d) => [d.room, d.consumption]),
    });
    doc.save("EnergyReport.pdf");
  };

  if (!authenticated) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)", // blue gradient
          position: "relative",
          px: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{ mb: 4, color: "#0f172a", fontWeight: "bold" }}
        >
          Admin Login
        </Typography>
        <TextField
          type="password"
          label="Enter Admin Password"
          variant="outlined"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ mb: 3, backgroundColor: "#fff", borderRadius: 1 }}
        />
        <Button variant="contained" color="primary" onClick={handleLogin}>
          Login
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        padding: 4,
        minHeight: "100vh",
        position: "relative",
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)", // blue gradient
        color: "#0f172a",
      }}
    >
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Admin Analytics Panel
      </Typography>

      {/* Filters */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          select
          label="Building"
          value={selectedBuilding}
          onChange={(e) => setSelectedBuilding(e.target.value)}
          sx={{ minWidth: 120 }}
        >
          {buildings.map((b) => (
            <MenuItem key={b} value={b}>
              {b}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Floor"
          value={selectedFloor}
          onChange={(e) => setSelectedFloor(e.target.value)}
          sx={{ minWidth: 80 }}
        >
          {floors.map((f) => (
            <MenuItem key={f} value={f}>
              {f}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="date"
          label="Date"
          InputLabelProps={{ shrink: true }}
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />

        <Button variant="contained" color="primary" onClick={fetchData}>
          Filter
        </Button>
      </Box>

      {/* Export buttons */}
      {data.length > 0 && (
        <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
          <Button variant="contained" color="success" onClick={exportExcel}>
            Export Excel
          </Button>
          <Button variant="contained" color="secondary" onClick={exportPDF}>
            Export PDF
          </Button>
        </Box>
      )}

      {/* Data table */}
      {data.length > 0 && (
        <Box sx={{ overflowX: "auto" }}>
          <table
            border="1"
            cellPadding="8"
            style={{ borderCollapse: "collapse", width: "100%", background: "#fff" }}
          >
            <thead>
              <tr>
                <th>Room</th>
                <th>Consumption (kWh)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d, i) => (
                <tr key={i}>
                  <td>{d.room}</td>
                  <td>{d.consumption}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      )}
    </Box>
  );
}
