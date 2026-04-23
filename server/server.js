const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/enhance", async (req, res) => {
  const { prompt } = req.body;

  // TEMP logic (replace later with AI)
const enhanced = `
Write a clear, structured, and optimized version of this:

"${prompt}"

Include:
- Proper structure
- Clear instructions
- Expected output format
`;

  res.json({ enhanced });
});

app.listen(5000, () => console.log("Server running on 5000"));