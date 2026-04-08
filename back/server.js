const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://db:27017/testdb")
  .then(() => console.log("Mongo conectado"))
  .catch(err => console.log(err));

const Item = mongoose.model("Item", {
  nombre: String
});

app.get("/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

app.post("/items", async (req, res) => {
  const nuevo = new Item({ nombre: req.body.nombre });
  await nuevo.save();
  res.json(nuevo);
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));
