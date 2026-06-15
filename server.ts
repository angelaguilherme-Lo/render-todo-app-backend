import express from "express";
import tasksRouter from "./routes/tasks.ts";
import cors from "cors";

const app = express();

const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "backend"
  });
});

app.use("/tasks", tasksRouter);

app.listen(PORT, ()=>{
    console.log(`Der Server hört auf Port ${PORT}`);
});
