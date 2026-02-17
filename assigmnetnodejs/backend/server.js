import express from "express";
import cors from "cors";
import os from "os";

const app = express();
app.use(cors());

// Total memory
app.get("/api/total-memory", (req, res) => {
  const total = os.totalmem() / (1024 * 1024 * 1024);
  res.json({ message: `Total Memory: ${total.toFixed(2)} GB` });
});

// Free memory
app.get("/api/free-memory", (req, res) => {
  const free = os.freemem() / (1024 * 1024 * 1024);
  res.json({ message: `Free Memory: ${free.toFixed(2)} GB` });
});

// User info
app.get("/api/user-info", (req, res) => {
  const user = os.userInfo();
  res.json({
    message: `User: ${user.username}, Home: ${user.homedir}`
  });
});

// CPU architecture
app.get("/api/cpu-arch", (req, res) => {
  res.json({ message: `CPU Architecture: ${os.arch()}` });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});