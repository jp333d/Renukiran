const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Example REST endpoint
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
  ]);
});

app.listen(5000, () => console.log("Backend running on port 5000"));