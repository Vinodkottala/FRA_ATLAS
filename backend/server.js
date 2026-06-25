const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const districtRoutes = require("./routes/districtRoutes");

const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/fraatlas")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.use(cors());
app.use(express.json());

app.use("/api/districts", districtRoutes);

app.get("/", (req, res) => {
  res.send("FRA Atlas API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});