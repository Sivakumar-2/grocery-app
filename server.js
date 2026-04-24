const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let items = [];

// Add item

app.post("/items", (req, res) => {
  const { name, expiryDate } = req.body;

  if (!name || !expiryDate) {
    return res.status(400).json({ message: "Missing data" });
  }

  items.push({ name, expiryDate });
  res.json({ message: "Item added" });
});

// Get all items
app.get("/items", (req, res) => {
  res.json(items);
});

// Expiring items (CORRECT LOGIC)
app.get("/expiring", (req, res) => {
  const today = new Date();

  const expiring = items.filter(item => {
    const expiry = new Date(item.expiryDate);
    const diff = (expiry - today) / (1000 * 60 * 60 * 24);

    return diff >= 0 && diff <= 3; // only next 3 days
  });

  res.json(expiring);
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});