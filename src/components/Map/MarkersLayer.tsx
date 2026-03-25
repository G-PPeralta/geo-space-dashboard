import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import type { GeoJSONFeature, PointGeometry, MarkerProperties } from "../../types/geojson";

type MarkersLayerProps = {
  markers: GeoJSONFeature<PointGeometry, MarkerProperties>[];
  onMarkerSelect: (feature: GeoJSONFeature<PointGeometry, MarkerProperties>) => void;
};

const markerColors: Record<string, string> = {
  warehouse: "#2196F3",
  vehicle: "#4CAF50",
  pickup: "#FF9800",
};

const createIcon = (type: string) =>
  L.divIcon({
    className: "",
    html: `<div style="
      background-color: ${markerColors[type] || "#999"};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });

const MarkersLayer = ({ markers, onMarkerSelect }: MarkersLayerProps) => {
  return (
    <>
      {markers.map((feature, index) => {
        const { coordinates } = feature.geometry;
        const { name, type, description, status } = feature.properties;

        return (
          <Marker
            key={`marker-${index}`}
            position={[coordinates[1], coordinates[0]]}
            icon={createIcon(type)}
            eventHandlers={{
              click: () => onMarkerSelect(feature),
            }}
          >
            <Popup>
              <strong>{name}</strong>
              <br />
              {description}
              <br />
              <em>
                {coordinates[1].toFixed(4)}, {coordinates[0].toFixed(4)}
              </em>
              <br />
              Status: {status}
            </Popup>
          </Marker>
        );
      })}
    </>
  );
};

export default MarkersLayer;
