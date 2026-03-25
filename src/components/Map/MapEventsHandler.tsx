import { useMapEvents } from "react-leaflet";
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import type { GeoJSONFeature, PointGeometry, MarkerProperties } from "../../types/geojson";

type MapEventsHandlerProps = {
  userMarkers: GeoJSONFeature<PointGeometry, MarkerProperties>[];
  onCoordinateClick: (lat: number, lng: number) => void;
};

const userMarkerIcon = L.divIcon({
  className: "",
  html: `<div style="
    background-color: #9C27B0;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
  "></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

const MapEventsHandler = ({ userMarkers, onCoordinateClick }: MapEventsHandlerProps) => {
  useMapEvents({
    click(e) {
      onCoordinateClick(e.latlng.lat, e.latlng.lng);
    },
  });

  return (
    <>
      {userMarkers.map((feature, index) => {
        const { coordinates } = feature.geometry;
        const { name } = feature.properties;

        return (
          <Marker
            key={`user-marker-${index}`}
            position={[coordinates[1], coordinates[0]]}
            icon={userMarkerIcon}
          >
            <Popup>
              <strong>{name}</strong>
              <br />
              <em>
                {coordinates[1].toFixed(4)}, {coordinates[0].toFixed(4)}
              </em>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
};

export default MapEventsHandler;
