const express = require("express");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

const PINATA_API_KEY = "df25a8af6744b90ffeb6";
const PINATA_SECRET_API_KEY = "2369fbbe644d3505133ea27271a834359996ece98fb6bc528056241ddbeeb4f7";

app.post("/upload", upload.single("file"), async (req, res) => {

  console.log("File upload request received");

  try {

    const data = new FormData();
    data.append("file", fs.createReadStream(req.file.path));

    const response = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      data,
      {
        maxBodyLength: "Infinity",
        headers: {
          ...data.getHeaders(),
          pinata_api_key: PINATA_API_KEY,
          pinata_secret_api_key: PINATA_SECRET_API_KEY
        }
      }
    );

    res.json(response.data);

  } catch (error) {
    console.log(error);
    res.status(500).send("Upload failed");
  }

});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});