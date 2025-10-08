import React from 'react';
import { Paper, Typography } from '@mui/material';
import { getColorForRisk } from '../services/colorUtils';

export default function RoomCard({ room, onClick }){
  const bg = getColorForRisk(room.risk); // maps risk 0..1 to color
  return (
    <Paper onClick={onClick} sx={{ p:2, textAlign:'center', cursor:'pointer', background: bg, color:'#111' }}>
      <Typography variant="subtitle1">Room {room.id}</Typography>
      <Typography variant="body2">{room.usage} kWh</Typography>
    </Paper>
  );
}
