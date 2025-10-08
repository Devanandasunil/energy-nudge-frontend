// Mock for frontend testing. Replace with real fetch to backend.
export async function fetchBuildingRooms(type, name, floor){
  // Ideally call: GET /api/buildings/:type/:name/floors/:floor/rooms
  // Backend returns: [{id:1, usage:3.2, risk:0.12, history:[...], predictionText:"OK"}...]
  await new Promise(r=>setTimeout(r,200)); // fake network
  return Array.from({length:24}, (_,i)=>({
    id: i+1,
    usage: +(Math.random()*6).toFixed(2),
    risk: Math.random(), // 0..1 from ML model mapping
    history: Array.from({length:24}, ()=>+(Math.random()*5).toFixed(2)),
    predictionText: Math.random()>0.75 ? 'Predicted to exceed in ~2 hrs' : 'Within expected range'
  }));
}
