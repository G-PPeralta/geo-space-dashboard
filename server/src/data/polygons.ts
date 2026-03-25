const polygons = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      geometry: { type: "Polygon" as const, coordinates: [[[-46.68, -23.54], [-46.64, -23.54], [-46.64, -23.56], [-46.68, -23.56], [-46.68, -23.54]]] },
      properties: { name: "Centro Delivery Zone", type: "delivery-zone", description: "Standard delivery area covering downtown São Paulo.", areaSize: "12.8 km²", color: "#2196F3" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Polygon" as const, coordinates: [[[-46.67, -23.56], [-46.63, -23.56], [-46.63, -23.59], [-46.67, -23.59], [-46.67, -23.56]]] },
      properties: { name: "Zone Sul Delivery Area", type: "delivery-zone", description: "Covers Brooklin, Vila Olímpia, and Itaim Bibi neighborhoods.", areaSize: "18.4 km²", color: "#2196F3" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Polygon" as const, coordinates: [[[-46.66, -23.53], [-46.64, -23.53], [-46.64, -23.55], [-46.66, -23.55], [-46.66, -23.53]]] },
      properties: { name: "Congonhas Airport Restricted Zone", type: "restricted", description: "No ground delivery vehicles allowed. Airspace restriction area.", areaSize: "4.2 km²", color: "#F44336" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Polygon" as const, coordinates: [[[-46.66, -23.55], [-46.63, -23.55], [-46.63, -23.57], [-46.66, -23.57], [-46.66, -23.55]]] },
      properties: { name: "Jardins Priority Region", type: "priority", description: "Same-day delivery guaranteed. Premium service area.", areaSize: "8.1 km²", color: "#4CAF50" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Polygon" as const, coordinates: [[[-46.62, -23.54], [-46.60, -23.54], [-46.60, -23.56], [-46.62, -23.56], [-46.62, -23.54]]] },
      properties: { name: "Mooca Industrial Restricted Zone", type: "restricted", description: "Heavy vehicle restriction during business hours (7AM-7PM).", areaSize: "3.6 km²", color: "#F44336" },
    },
  ],
};

export default polygons;
