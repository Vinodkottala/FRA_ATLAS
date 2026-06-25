const mongoose = require("mongoose");

const DistrictSchema = new mongoose.Schema({
  district_name: String,
  state_name: String,
  geometry: Object
});

module.exports = mongoose.model(
  "District",
  DistrictSchema
);