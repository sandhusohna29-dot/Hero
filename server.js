const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const atob = require("atob"); // base64 decoding

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Test page
app.get("/", (req, res) => {
  res.send("🟢 WebSocket Server is live");
});

wss.on("connection", (ws) => {
  console.log("🔗 Twilio connected");

  ws.on("message", async (message) => {
    const data = JSON.parse(message);

    if (data.event === "start") {
      console.log("📞 Call started:", data.streamSid);
    }

    if (data.event === "media") {
      const base64Audio = data.media.payload;
      const audioBuffer = Buffer.from(base64Audio, "base64");

      // 👉 Send to Deepgram or Google STT
      // 👉 Then ChatGPT/Dialogflow
      // 👉 Then ElevenLabs
      // 👉 Then return audio to Twilio
    }

    if (data.event === "stop") {
      console.log("📴 Call ended");
    }
  });

  ws.on("close", () => {
    console.log("❌ WebSocket closed");
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
