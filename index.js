const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3003;

// Data Simulasi Vendor C (Complex/Nested)
// Karakteristik: Nested details & pricing, harga terpisah
const vendorCData = [
  {
    id: 501,
    details: {
      name: "Nasi Tempong",
      category: "Food",
    },
    pricing: {
      base_price: 20000,
      tax: 2000,
    },
    stock: 50,
  },
  {
    id: 502,
    details: {
      name: "Es Degan",
      category: "Beverage",
    },
    pricing: {
      base_price: 10000,
      tax: 1000,
    },
    stock: 0,
  },
];

// === MIDDLEWARE ===
app.use(cors());
app.use(express.json());

app.get("/status", (req, res) => {
  res.json({ ok: true, service: "vendor-c-api" });
});

// === Vendor C API Route ===
app.get("/products/nested", (req, res) => {
  res.json(vendorCData);
});

// === FALLBACK & ERROR HANDLING ===
app.use((req, res) => {
  res.status(404).json({ error: "Rute tidak ditemukan" });
});

app.use((err, req, res, next) => {
  console.error("[SERVER ERROR M3]", err.stack);
  res.status(500).json({ error: "Terjadi kesalahan pada server M3" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server M3 aktif di http://localhost:${PORT}`);
});