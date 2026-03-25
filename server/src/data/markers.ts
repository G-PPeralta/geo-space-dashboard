const markers = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [-46.6333, -23.5505] },
      properties: { name: "São Paulo Distribution Center", type: "warehouse", description: "Main distribution hub for southeastern region. Capacity: 50,000 packages/day.", status: "active" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [-46.6580, -23.5613] },
      properties: { name: "Warehouse Pinheiros", type: "warehouse", description: "Secondary warehouse serving west zone deliveries.", status: "active" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [-46.6250, -23.5340] },
      properties: { name: "Truck SP-142", type: "vehicle", description: "En route to Zone Norte. ETA: 14:30.", status: "active" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [-46.6520, -23.5870] },
      properties: { name: "Truck SP-287", type: "vehicle", description: "Delivering to Santo Amaro district. 12 packages remaining.", status: "active" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [-46.6410, -23.5750] },
      properties: { name: "Truck SP-063", type: "vehicle", description: "Returning to base. Maintenance scheduled.", status: "inactive" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [-46.6544, -23.5647] },
      properties: { name: "Locker Paulista Ave", type: "pickup", description: "24/7 self-service pickup locker. 48 compartments.", status: "active" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [-46.6350, -23.5480] },
      properties: { name: "Locker Liberdade Station", type: "pickup", description: "Metro station pickup point. Operating hours: 6AM-11PM.", status: "active" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [-46.6700, -23.5550] },
      properties: { name: "Pickup Store Vila Madalena", type: "pickup", description: "Partner store pickup location. Max hold: 5 days.", status: "active" },
    },
    {
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [-46.6150, -23.5430] },
      properties: { name: "Warehouse Mooca", type: "warehouse", description: "Cold storage facility for perishable goods.", status: "inactive" },
    },
  ],
};

export default markers;
