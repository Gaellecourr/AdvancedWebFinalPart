
const express = require("express");
const cors = require("cors");
const items = require("./data/items");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let currentIndex = 0;

function buildResponse() {
  return {
    currentIndex: currentIndex,
    item: items[currentIndex],
    totalItems: items.length
  };
}

app.get("/item", (req, res) => {
  res.json(buildResponse());
});

app.get("/item/next", (req, res) => {
  currentIndex = (currentIndex + 1) % items.length;
  res.json(buildResponse());
});

app.get("/item/prev", (req, res) => {
  currentIndex = (currentIndex - 1 + items.length) % items.length;
  res.json(buildResponse());
});

app.get("/item/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id) || id < 0 || id >= items.length) {
    return res.status(400).json({ error: "Invalid item index" });
  }

  currentIndex = id;
  res.json(buildResponse());
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
