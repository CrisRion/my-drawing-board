import express from "express";
import cors from "cors";

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

let savedDrawing = null;

app.post("/save", (req, res) => {
  savedDrawing = req.body.drawingData;
  res.status(200).send({ message: "保存成功" });
});

app.get("/load", (req, res) => {
  res.status(200).send({ drawingData: savedDrawing });
});

app.listen(port, () => {
  console.log(`后端服务运行于 http://localhost:${port}`);
});
