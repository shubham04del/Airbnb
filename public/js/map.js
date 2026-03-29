locationiq.key = mapToken;

const map = new maplibregl.Map({
  container: "map",
  style: locationiq.getLayer("Streets"),
  zoom: 12,
  center: coordinates,
});

map.on("load", () => {
  console.log("Map loaded");
  console.log("Coordinates:", coordinates);

  const popup = new maplibregl.Popup({ offset: 25 }).setHTML(
    "<p>Exact location will be provided after booking</p>",
  );

  const marker = new maplibregl.Marker({ color: "red" })
    .setLngLat(coordinates)
    .setPopup(popup)
    .addTo(map);

  // 👇 IMPORTANT (force popup open)
  marker.togglePopup();

  map.resize();
});
