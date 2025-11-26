import express, { Application } from "express";
import router from "./routes/index.routes";
import cors from "cors";
import { seedProducts } from "./controllers/product.controller";
import { config } from "./config/config";

const app: Application = express();
import("./config/db");

app.use(express.json());
app.use(cors());

app.use("/api", router);

seedProducts();

app.listen(config.PORT, () => {
  console.log(`[server]: Server is running at http://localhost:${config.PORT}`);
});
