import { Box, Typography, Divider } from "@mui/material";
import LayerToggleControl from "./LayerToggleControl";
import InfoPanel from "./InfoPanel";
import type { GeoJSONFeature } from "../../types/geojson";

type LayerState = {
  markers: boolean;
  polygons: boolean;
};

type SidebarProps = {
  layers: LayerState;
  onToggleLayer: (layer: keyof LayerState) => void;
  selectedFeature: GeoJSONFeature | null;
  clickedCoords: { lat: number; lng: number } | null;
  onAddMarker: () => void;
};

const Sidebar = ({
  layers,
  onToggleLayer,
  selectedFeature,
  clickedCoords,
  onAddMarker,
}: SidebarProps) => {
  return (
    <Box
      sx={{
        width: 320,
        height: "100vh",
        bgcolor: "background.paper",
        borderRight: 1,
        borderColor: "divider",
        display: "flex",
        flexDirection: "column",
        overflow: "auto",
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Logistics Dashboard
        </Typography>
      </Box>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle2" gutterBottom>
          Layers
        </Typography>
        <LayerToggleControl layers={layers} onToggle={onToggleLayer} />
      </Box>
      <Divider />
      <Box sx={{ p: 2, flex: 1 }}>
        <Typography variant="subtitle2" gutterBottom>
          Details
        </Typography>
        <InfoPanel feature={selectedFeature} />
      </Box>
      {clickedCoords && (
        <>
          <Divider />
          <Box sx={{ p: 2 }}>
            <Typography variant="caption" color="text.secondary">
              Clicked: {clickedCoords.lat.toFixed(4)}, {clickedCoords.lng.toFixed(4)}
            </Typography>
            <Box
              component="button"
              onClick={onAddMarker}
              sx={{
                display: "block",
                mt: 1,
                cursor: "pointer",
                bgcolor: "primary.main",
                color: "white",
                border: "none",
                borderRadius: 1,
                px: 2,
                py: 0.5,
                fontSize: 13,
                "&:hover": { bgcolor: "primary.dark" },
              }}
            >
              Add Marker Here
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};

export default Sidebar;
