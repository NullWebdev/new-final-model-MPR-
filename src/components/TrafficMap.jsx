import { useEffect, useRef } from "react";

export default function TrafficMap() {

  const mapRef = useRef(null);

  useEffect(() => {

    if (!window.google) {
      console.error("Google Maps not loaded");
      return;
    }

    const map = new window.google.maps.Map(
      mapRef.current,
      {
        center: { lat: 19.0760, lng: 72.8777 }, // Mumbai
        zoom: 12,
      }
    );

    const trafficLayer =
      new window.google.maps.TrafficLayer();

    trafficLayer.setMap(map);

  }, []);

  return (

    <div
      ref={mapRef}
      style={{
        width: "100%",
        height: "300px",
        borderRadius: "10px"
      }}
    ></div>

  );

}
