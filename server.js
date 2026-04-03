const http = require("http");
const path = require("path");
const fs = require("fs");
const express = require("express");
const multer = require("multer");

const app = express();
const httpServer = http.createServer(app);

const PORT = process.env.PORT || 3000;

// middleware
app.use(express.static(__dirname));
app.use("/uploads", express.static(path.join(__dirname, "./uploads")));


const handleError = (err, res) => {
  console.error('Upload error:', err);
  res
    .status(500)
    .contentType("text/plain")
    .end("Oops! Something went wrong!");
};

const upload = multer({
  dest: path.join(__dirname, "./temp/"),
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// upload endpoint
app.post(
  "/upload",
  upload.single("file"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const tempPath = req.file.path;
    const fileExtension = path.extname(req.file.originalname).toLowerCase();
    const targetPath = path.join(__dirname, "./uploads/image" + fileExtension);

    // allow various image formats
    const allowedExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.webp'];
    
    if (allowedExtensions.includes(fileExtension)) {
      fs.rename(tempPath, targetPath, err => {
        if (err) return handleError(err, res);

        res
          .status(200)
          .json({ 
            message: "File uploaded successfully!",
            filename: "image" + fileExtension
          });
      });
    } else {
      fs.unlink(tempPath, err => {
        if (err) return handleError(err, res);

        res
          .status(403)
          .json({ error: "Only image files (PNG, JPG, JPEG, GIF, WEBP) are allowed!" });
      });
    }
  }
);

httpServer.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to view your portfolio`);
});
