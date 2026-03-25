import { FormGroup, FormControlLabel, Checkbox } from "@mui/material";

type LayerState = {
  markers: boolean;
  polygons: boolean;
};

type LayerToggleControlProps = {
  layers: LayerState;
  onToggle: (layer: keyof LayerState) => void;
};

const LayerToggleControl = ({ layers, onToggle }: LayerToggleControlProps) => {
  return (
    <FormGroup>
      <FormControlLabel
        control={
          <Checkbox
            checked={layers.markers}
            onChange={() => onToggle("markers")}
            size="small"
          />
        }
        label="Markers"
      />
      <FormControlLabel
        control={
          <Checkbox
            checked={layers.polygons}
            onChange={() => onToggle("polygons")}
            size="small"
          />
        }
        label="Polygons"
      />
    </FormGroup>
  );
};

export default LayerToggleControl;
