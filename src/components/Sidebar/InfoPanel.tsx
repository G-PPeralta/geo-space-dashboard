import { Typography, Box, Chip } from "@mui/material";
import type { GeoJSONFeature } from "../../types/geojson";

type InfoPanelProps = {
  feature: GeoJSONFeature | null;
};

const InfoPanel = ({ feature }: InfoPanelProps) => {
  if (!feature) {
    return (
      <Typography variant="body2" color="text.secondary">
        Click a marker or polygon to see details.
      </Typography>
    );
  }

  const { properties, geometry } = feature;

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        {properties.name}
      </Typography>
      <Chip
        label={properties.type}
        size="small"
        sx={{ mb: 1 }}
      />
      <Typography variant="body2" paragraph>
        {properties.description}
      </Typography>
      {geometry.type === "Point" && (
        <Typography variant="caption" color="text.secondary">
          Coordinates: {geometry.coordinates[1].toFixed(4)},{" "}
          {geometry.coordinates[0].toFixed(4)}
        </Typography>
      )}
      {geometry.type === "Polygon" && "areaSize" in properties && (
        <Typography variant="caption" color="text.secondary">
          Area: {properties.areaSize}
        </Typography>
      )}
      {"status" in properties && (
        <Box sx={{ mt: 1 }}>
          <Chip
            label={properties.status}
            size="small"
            color={properties.status === "active" ? "success" : "default"}
          />
        </Box>
      )}
    </Box>
  );
};

export default InfoPanel;
