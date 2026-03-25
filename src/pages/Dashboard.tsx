import { useState, useEffect } from "react";
import { Box, CircularProgress, Alert } from "@mui/material";
import MapView from "../components/Map/MapView";
import MarkersLayer from "../components/Map/MarkersLayer";
import PolygonsLayer from "../components/Map/PolygonsLayer";
import MapEventsHandler from "../components/Map/MapEventsHandler";
import Sidebar from "../components/Sidebar/Sidebar";
import { getMarkers, getPolygons } from "../services/api";
import type {
  GeoJSONFeature,
  PointGeometry,
  PolygonGeometry,
  MarkerProperties,
  PolygonProperties,
} from "../types/geojson";

type LayerState = {
  markers: boolean;
  polygons: boolean;
};

const Dashboard = () => {
  const [markers, setMarkers] = useState<GeoJSONFeature<PointGeometry, MarkerProperties>[]>([]);
  const [polygons, setPolygons] = useState<GeoJSONFeature<PolygonGeometry, PolygonProperties>[]>([]);
  const [userMarkers, setUserMarkers] = useState<GeoJSONFeature<PointGeometry, MarkerProperties>[]>([]);
  const [selectedFeature, setSelectedFeature] = useState<GeoJSONFeature | null>(null);
  const [layers, setLayers] = useState<LayerState>({ markers: true, polygons: true });
  const [clickedCoords, setClickedCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userMarkerCount, setUserMarkerCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [markersRes, polygonsRes] = await Promise.all([
          getMarkers(),
          getPolygons(),
        ]);
        setMarkers(markersRes.features);
        setPolygons(polygonsRes.features);
      } catch {
        setError("Failed to load data. Make sure the API server is running on port 3001.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleToggleLayer = (layer: keyof LayerState) => {
    setLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  const handleCoordinateClick = (lat: number, lng: number) => {
    setClickedCoords({ lat, lng });
  };

  const handleAddMarker = () => {
    if (!clickedCoords) return;
    const count = userMarkerCount + 1;
    setUserMarkerCount(count);

    const newMarker: GeoJSONFeature<PointGeometry, MarkerProperties> = {
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [clickedCoords.lng, clickedCoords.lat],
      },
      properties: {
        name: `New Marker #${count}`,
        type: "pickup",
        description: `User-created marker at ${clickedCoords.lat.toFixed(4)}, ${clickedCoords.lng.toFixed(4)}`,
        status: "active",
      },
    };

    setUserMarkers((prev) => [...prev, newMarker]);
    setClickedCoords(null);
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      <Sidebar
        layers={layers}
        onToggleLayer={handleToggleLayer}
        selectedFeature={selectedFeature}
        clickedCoords={clickedCoords}
        onAddMarker={handleAddMarker}
      />
      <Box sx={{ flex: 1, position: "relative" }}>
        {error && (
          <Alert severity="error" sx={{ position: "absolute", top: 16, left: 16, right: 16, zIndex: 1000 }}>
            {error}
          </Alert>
        )}
        <MapView>
          {layers.markers && (
            <MarkersLayer markers={markers} onMarkerSelect={(feature) => setSelectedFeature(feature)} />
          )}
          {layers.polygons && (
            <PolygonsLayer
              polygons={polygons}
              selectedFeature={selectedFeature}
              onPolygonSelect={(feature) => setSelectedFeature(feature)}
            />
          )}
          <MapEventsHandler
            userMarkers={userMarkers}
            onCoordinateClick={handleCoordinateClick}
          />
        </MapView>
      </Box>
    </Box>
  );
};

export default Dashboard;
