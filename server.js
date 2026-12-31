const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "OSBERT BOT",
    status: "Online",
    message: "Welcome to OSBERT BOT API"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    online: true,
    whatsappQR: "Coming soon",
    whatsappBusinessAPI: "Not connected"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`OSBERT BOT running on port ${PORT}`);
});