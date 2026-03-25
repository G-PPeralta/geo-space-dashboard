import { MapContainer, TileLayer } from "react-leaflet";
import type { ReactNode } from "react";

type MapViewProps = {
  children?: ReactNode;
};

const SAO_PAULO_CENTER: [number, number] = [-23.5505, -46.6333];
const DEFAULT_ZOOM = 13;

const MapView = ({ children }: MapViewProps) => {
  return (
    <MapContainer
      center={SAO_PAULO_CENTER}
      zoom={DEFAULT_ZOOM}
      style={{ height: "100vh", width: "100%" }}
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {children}
    </MapContainer>
  );
};

export default MapView;
