import express from "express";
import { ANIMALS } from "./animals.js";
const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("🐾 Амьтдын server ажиллаж байна!");
});
app.get("/animals", (req, res) => {
  res.json(ANIMALS);
});
app.get("/count", (req, res) => {
  res.json(ANIMALS.length);
});
app.get("/name", (req, res) => {
  const name = ANIMALS.map((animal) => animal.name);
  res.json(name);
});
app.get("/random", (req, res) => {
  const randomAnimal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  res.json(randomAnimal);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`🐾 Server: http://localhost:${PORT}`);
});
