import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Selection from "./pages/Selection";
import Building from "./pages/Building";
import AdminPanel from "./pages/AdminPanel";
import WhatIfSimulator from "./pages/WhatIfSimulator"; // ✅ new page
import "./App.css";

function App() {
  return (
    <div
      className="app-container"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        position: "relative",
      }}
    >
      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/select" element={<Selection />} />
        <Route path="/building/:buildingId" element={<Building />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/what-if-simulator" element={<WhatIfSimulator />} /> {/* ✅ added */}
      </Routes>
    </div>
  );
}

export default App;
