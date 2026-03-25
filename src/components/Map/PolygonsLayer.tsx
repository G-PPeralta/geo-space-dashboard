import { Polygon, Popup } from "react-leaflet";
import type { GeoJSONFeature, PolygonGeometry, PolygonProperties } from "../../types/geojson";
import { useState } from "react";

type PolygonsLayerProps = {
  polygons: GeoJSONFeature<PolygonGeometry, PolygonProperties>[];
  selectedFeature: GeoJSONFeature | null;
  onPolygonSelect: (feature: GeoJSONFeature<PolygonGeometry, PolygonProperties>) => void;
};

const PolygonsLayer = ({ polygons, selectedFeature, onPolygonSelect }: PolygonsLayerProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <>
      {polygons.map((feature, index) => {
        const { coordinates } = feature.geometry;
        const { name, type, description, areaSize, color } = feature.properties;

        const isSelected =
          selectedFeature?.properties?.name === name &&
          selectedFeature?.geometry?.type === "Polygon";
        const isHovered = hoveredIndex === index;

        const positions = coordinates[0].map(
          (coord) => [coord[1], coord[0]] as [number, number]
        );

        return (
          <Polygon
            key={`polygon-${index}`}
            positions={positions}
            pathOptions={{
              color: color,
              fillColor: color,
              fillOpacity: isSelected ? 0.5 : isHovered ? 0.35 : 0.2,
              weight: isSelected ? 3 : 2,
            }}
            eventHandlers={{
              click: () => onPolygonSelect(feature),
              mouseover: () => setHoveredIndex(index),
              mouseout: () => setHoveredIndex(null),
            }}
          >
            <Popup>
              <strong>{name}</strong>
              <br />
              Type: {type}
              <br />
              {description}
              <br />
              Area: {areaSize}
            </Popup>
          </Polygon>
        );
      })}
    </>
  );
};

export default PolygonsLayer;
