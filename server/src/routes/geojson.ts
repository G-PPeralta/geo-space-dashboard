import { Router } from "express";
import markers from "../data/markers.js";
import polygons from "../data/polygons.js";

const router = Router();

router.get("/markers", (_req, res) => {
  res.json(markers);
});

router.get("/polygons", (_req, res) => {
  res.json(polygons);
});

router.get("/all-geojson", (_req, res) => {
  res.json({
    type: "FeatureCollection",
    features: [...markers.features, ...polygons.features],
  });
});

export default router;
