import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
function ZoomToDistrict({ districtData, searchDistrict }) {
  const map = useMap();

  useEffect(() => {
    if (!districtData || !searchDistrict) return;

    districtData.features.forEach((feature) => {
      const district =
        feature.properties.NAME_2 ||
        feature.properties.DISTRICT ||
        "";

      if (
        district.toLowerCase() === searchDistrict.toLowerCase()
      ) {
        const layer = L.geoJSON(feature);
        map.fitBounds(layer.getBounds());
      }
    });
  }, [districtData, searchDistrict, map]);

  return null;
}
function MapView() {
  const [geoData, setGeoData] = useState(null);
  const [districtData, setDistrictData] = useState(null);
  const [mongoDistricts, setMongoDistricts] = useState([]);
  const [searchDistrict, setSearchDistrict] = useState("");
  useEffect(() => {
  fetch("/data/india_states.geojson")
    .then((res) => res.json())
    .then((data) => setGeoData(data))
    .catch((err) => console.error("GeoJSON Error:", err));

  fetch("/data/india_districts.geojson")
    .then((res) => res.json())
    .then((data) => setDistrictData(data))
    .catch((err) => console.error("District Error:", err));
    fetch("http://localhost:5000/api/districts")
  .then((res) => res.json())
  .then((data) => {
    console.log("MongoDB Data:", data);
    setMongoDistricts(data);
  })
  .catch((err) => console.error("MongoDB Error:", err));
}, []);

  return (
  <>
    <div
      style={{
        position: "absolute",
        top: "10px",
        left: "50px",
        zIndex: 1000,
        background: "white",
        padding: "10px",
        borderRadius: "5px",
      }}
    >
      <input
        type="text"
        placeholder="Search District..."
        value={searchDistrict}
        onChange={(e) => setSearchDistrict(e.target.value)}
      />
    </div>
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{ height: "100vh", width: "100%" }}
    >
      <ZoomToDistrict
  districtData={districtData}
  searchDistrict={searchDistrict}
/>
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {geoData && (
  <GeoJSON
    data={geoData}
    style={{
      color: "blue",
      weight: 2,
      fillOpacity: 0
    }}
  />
)}

{districtData && (
  <GeoJSON
    data={districtData}
    style={(feature) => {
  const district =
    feature.properties.NAME_2 ||
    feature.properties.DISTRICT ||
    "";

  return {
  color:
    searchDistrict.trim() !== "" &&
    district.toLowerCase().includes(searchDistrict.toLowerCase())
      ? "yellow"
      : "red",

  weight:
    searchDistrict.trim() !== "" &&
    district.toLowerCase().includes(searchDistrict.toLowerCase())
      ? 4
      : 1,

  fillOpacity: 0,
};
}}
  onEachFeature={(feature, layer) => {
  console.log(
  "District:",
  feature.properties.NAME_2,
  feature.properties.DISTRICT
);
  const district =
  feature.properties.NAME_2 ||
  feature.properties.DISTRICT ||
  "Unknown";

layer.bindPopup(`<b>District:</b> ${district}`);
}}
  />
)}
</MapContainer>
</>
);
}
export default MapView;