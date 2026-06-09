import * as dotenv from "dotenv";
dotenv.config();
import dns from "dns";
import cors from "cors";

import bookRoute from "./route/book.route.js";

import userRoute from "./route/user.route.js"

import express from "express";
import connectDb from "./config/db.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const requiredEnv = ["MONGO_URI", "JWT_SECRET"];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);
if (missingEnv.length) {
  console.error(
    "Missing required environment variables:",
    missingEnv.join(", ")
  );
  process.exit(1);
}

const app = express();



const corsOptions = {
  origin: true,
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
  methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));


app.use(express.json());

connectDb();

const PORT = process.env.PORT || 3000;

//defining routes

app.use("/book", bookRoute);
app.use("/user", userRoute);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
