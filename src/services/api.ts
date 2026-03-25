import axios from "axios";
import type {
  GeoJSONFeatureCollection,
  PointGeometry,
  MarkerProperties,
  PolygonGeometry,
  PolygonProperties,
} from "../types/geojson";

const API_BASE = "http://localhost:3001/api";

const api = axios.create({
  baseURL: API_BASE,
});

export const getMarkers = async (): Promise<GeoJSONFeatureCollection<PointGeometry, MarkerProperties>> => {
  const response = await api.get("/markers");
  return response.data;
};

export const getPolygons = async (): Promise<GeoJSONFeatureCollection<PolygonGeometry, PolygonProperties>> => {
  const response = await api.get("/polygons");
  return response.data;
};
