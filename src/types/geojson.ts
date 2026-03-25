// src/types/geojson.ts

type Position = [number, number]; // [longitude, latitude]

type PointGeometry = {
  type: "Point";
  coordinates: Position;
};

type PolygonGeometry = {
  type: "Polygon";
  coordinates: Position[][];
};

type Geometry = PointGeometry | PolygonGeometry;

type MarkerType = "warehouse" | "vehicle" | "pickup";
type MarkerStatus = "active" | "inactive";

type MarkerProperties = {
  name: string;
  type: MarkerType;
  description: string;
  status: MarkerStatus;
};

type PolygonType = "delivery-zone" | "restricted" | "priority";

type PolygonProperties = {
  name: string;
  type: PolygonType;
  description: string;
  areaSize: string;
  color: string;
};

type FeatureProperties = MarkerProperties | PolygonProperties;

type GeoJSONFeature<G extends Geometry = Geometry, P = FeatureProperties> = {
  type: "Feature";
  geometry: G;
  properties: P;
};

type GeoJSONFeatureCollection<G extends Geometry = Geometry, P = FeatureProperties> = {
  type: "FeatureCollection";
  features: GeoJSONFeature<G, P>[];
};

export type {
  Position,
  PointGeometry,
  PolygonGeometry,
  Geometry,
  MarkerType,
  MarkerStatus,
  MarkerProperties,
  PolygonType,
  PolygonProperties,
  FeatureProperties,
  GeoJSONFeature,
  GeoJSONFeatureCollection,
};
