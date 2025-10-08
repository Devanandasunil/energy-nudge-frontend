import React, { useState, useEffect, useCallback } from "react";
import {
  Box,
  Typography,
  Slider,
  Button,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const WhatIfSimulator = () => {
  const navigate = useNavigate();

  const [acUsage, setAcUsage] = useState(2);
  const [occupancy, setOccupancy] = useState(80);
  const [lighting, setLighting] = useState(8);
  const [appliance, setAppliance] = useState(50);
  const [currentAverage, setCurrentAverage] = useState(504);
  const [predictedAverage, setPredictedAverage] = useState(515);
  const [impact, setImpact] = useState(2.2);
  const [forecastData, setForecastData] = useState([]);

  const simulateForecast = useCallback(() => {
    const base = 500;
    const predicted =
      base +
      (acUsage * 5 + (occupancy - 50) * 0.5 + lighting * 2 + appliance * 0.8) /
        10;

    const impact = ((predicted - base) / base) * 100;

    const data = [
      { month: "Jan", current: 520, predicted: predicted * 0.98 },
      { month: "Feb", current: 500, predicted: predicted * 0.99 },
      { month: "Mar", current: 480, predicted: predicted * 1.0 },
      { month: "Apr", current: 490, predicted: predicted * 1.02 },
      { month: "May", current: 510, predicted: predicted * 1.03 },
      { month: "Jun", current: 495, predicted: predicted * 1.01 },
      { month: "Jul", current: 503.46, predicted: predicted * 1.0 },
      { month: "Aug", current: 498, predicted: predicted * 1.01 },
      { month: "Sep", current: 505, predicted: predicted * 1.02 },
      { month: "Oct", current: 510, predicted: predicted * 1.01 },
      { month: "Nov", current: 500, predicted: predicted * 0.99 },
      { month: "Dec", current: 480, predicted: predicted * 0.98 },
    ];

    setCurrentAverage(base);
    setPredictedAverage(predicted);
    setImpact(impact);
    setForecastData(data);
  }, [acUsage, occupancy, lighting, appliance]);

  useEffect(() => {
    simulateForecast();
  }, [simulateForecast]);

  const handleReset = () => {
    setAcUsage(2);
    setOccupancy(80);
    setLighting(8);
    setAppliance(50);
  };

  return (
    <Box sx={{ p: 4 }}>
      {/* Back Button */}
      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
      >
        Back
      </Button>

      <Typography variant="h4" gutterBottom>
        AI Forecast Simulation
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={3}>
        Adjust parameters to see how changes in energy habits affect future consumption
      </Typography>

      <Grid container spacing={3}>
        {/* Left side - Sliders */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography gutterBottom>AC Usage (hours/day)</Typography>
              <Slider
                value={acUsage}
                min={0}
                max={10}
                step={1}
                onChange={(e, v) => setAcUsage(typeof v === "number" ? v : v[0])}
                valueLabelDisplay="auto"
              />

              <Typography gutterBottom>Occupancy Rate (%)</Typography>
              <Slider
                value={occupancy}
                min={0}
                max={100}
                step={5}
                onChange={(e, v) => setOccupancy(typeof v === "number" ? v : v[0])}
                valueLabelDisplay="auto"
              />

              <Typography gutterBottom>Lighting Hours (hours/day)</Typography>
              <Slider
                value={lighting}
                min={0}
                max={12}
                step={1}
                onChange={(e, v) => setLighting(typeof v === "number" ? v : v[0])}
                valueLabelDisplay="auto"
              />

              <Typography gutterBottom>Appliance Usage (%)</Typography>
              <Slider
                value={appliance}
                min={0}
                max={100}
                step={5}
                onChange={(e, v) => setAppliance(typeof v === "number" ? v : v[0])}
                valueLabelDisplay="auto"
              />

              <Button
                onClick={handleReset}
                variant="outlined"
                color="secondary"
                sx={{ mt: 2 }}
              >
                Reset to Defaults
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Right side - Stats */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Current Average</Typography>
              <Typography variant="h4" color="primary">
                {currentAverage.toFixed(1)} kWh
              </Typography>

              <Typography variant="h6" mt={3}>
                Predicted Average
              </Typography>
              <Typography variant="h4" color="secondary">
                {predictedAverage.toFixed(1)} kWh
              </Typography>

              <Typography
                mt={3}
                color={impact > 0 ? "error.main" : "success.main"}
                variant="h6"
              >
                {impact > 0 ? `+${impact.toFixed(1)}%` : `${impact.toFixed(1)}%`}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {impact > 0
                  ? "Energy consumption will increase"
                  : "Energy consumption will decrease"}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Chart */}
      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6" mb={2}>
            Forecast Comparison
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="current" stroke="#1976d2" name="Current Usage" />
              <Line type="monotone" dataKey="predicted" stroke="#fbc02d" name="Predicted Usage" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default WhatIfSimulator;
