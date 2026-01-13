const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

let messages = [];

const peers = [
  "http://localhost:3002",
  "http://localhost:3003"
];

app.post("/send", async (req, res) => {
  const msg = {
    text: req.body.text,
    from: "Node A",
    sendTime: new Date().toLocaleString(),
    receivedTime: new Date().toLocaleString()
  };

  messages.push(msg);

  for (const peer of peers) {
    fetch(peer + "/replicate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(msg)
    }).catch(() => {});
  }

  res.json({ status: "sent", msg });
});

app.post("/replicate", (req, res) => {
  const msg = {
    ...req.body,
    receivedTime: new Date().toLocaleString()
  };
  messages.push(msg);
  res.json({ status: "replicated" });
});

app.get("/messages", (req, res) => {
  res.json(messages);
});

app.listen(PORT, () => {
  console.log("Node A running on port", PORT);
});
