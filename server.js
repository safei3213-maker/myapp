const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const XLSX = require("xlsx");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Fungsi membaca file Excel
function readExcel() {
  if (!fs.existsSync("data.xlsx")) {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet([]);
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, "data.xlsx");
  }
  const wb = XLSX.readFile("data.xlsx");
  const ws = wb.Sheets["Data"];
  return XLSX.utils.sheet_to_json(ws);
}

// Fungsi menulis ke file Excel
function writeExcel(data) {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Data");
  XLSX.writeFile(wb, "data.xlsx");
}

// Endpoint untuk menambah data
app.post("/add", (req, res) => {
  const newData = req.body;
  const data = readExcel();
  data.push(newData);
  writeExcel(data);
  res.json({ message: "Data berhasil ditambahkan!" });
});

// Endpoint untuk menampilkan data
app.get("/data", (req, res) => {
  const data = readExcel();
  res.json(data);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
