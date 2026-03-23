/* eslint-disable react/prop-types */
import { useRef, useEffect } from "react";
import * as maptilersdk from "@maptiler/sdk";
import "@maptiler/sdk/dist/maptiler-sdk.css";
import "../../assets/styles/MapContainer.css";

export default function Map({ lat, lon }) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const zoom = 14;

  maptilersdk.config.apiKey = import.meta.env.VITE_MAPTILER_API_KEY;

  useEffect(() => {
    if (!map.current) {
      map.current = new maptilersdk.Map({
        container: mapContainer.current,
        style: maptilersdk.MapStyle.STREETS,
        center: [lon, lat],
        zoom: zoom
      });

      // marker vị trí
      new maptilersdk.Marker()
        .setLngLat([lon, lat])
        .addTo(map.current);
    } else {
      map.current.setCenter([lon, lat]);
    }
  }, [lat, lon]);

  return (
    <div className="map-wrap">
      <div ref={mapContainer} className="map" />
    </div>
  );
}
