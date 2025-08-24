import express from "express";
import multer from "multer";
import crypto from "crypto";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
const upload = multer({ dest: "uploads/" });
app.use(cors());
app.use(express.json());

// Ensure uploads folder exists
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

// Upload endpoint
app.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const id = crypto.randomBytes(4).toString("hex"); // short random ID
  const newFileName = `${id}-${req.file.originalname}`;
  fs.renameSync(req.file.path, path.join("uploads", newFileName));

  const publicUrl = `${process.env.BACKEND_URL || `http://localhost:${PORT}`}/file/${id}AAEZDownload`;
  res.json({ url: publicUrl });
});

// Download endpoint
app.get("/file/:idAAEZDownload", (req, res) => {
  const fullId = req.params.idAAEZDownload;
  const id = fullId.replace("AAEZDownload", ""); // Extract ID

  const files = fs.readdirSync("uploads/");
  const file = files.find(f => f.startsWith(id));
  if (!file) return res.status(404).send("File not found");

  res.download(path.join("uploads", file));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`EZYT backend running on port ${PORT}`);
});
