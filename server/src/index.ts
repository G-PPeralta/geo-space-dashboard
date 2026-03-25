import express from "express";
import cors from "cors";
import geojsonRoutes from "./routes/geojson.js";

const app = express();
const PORT = 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/api", geojsonRoutes);

app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
});
