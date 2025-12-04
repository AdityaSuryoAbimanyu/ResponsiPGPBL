// components/MapWebView.tsx
import React, { useRef } from "react";
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";
import { TOURIST_SPOTS } from "../constants/touristSpots";

export default function MapWebView({ onSpotPress }: any) {
  const webRef = useRef<any>(null);

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta name="viewport" content="initial-scale=1, maximum-scale=1" />
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.3/dist/leaflet.css" />
    <style> html,body,#map{height:100%;margin:0;padding:0} </style>
  </head>
  <body>
    <div id="map"></div>
    <script src="https://unpkg.com/leaflet@1.9.3/dist/leaflet.js"></script>

    <script>
      const spots = ${JSON.stringify(TOURIST_SPOTS)};
      const map = L.map('map').setView([2.4, 98.9], 10);
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19 }).addTo(map);

      spots.forEach(s => {
        const marker = L.marker([s.coords.lat, s.coords.lng]).addTo(map);
        marker.bindPopup('<b>' + s.name + '</b><br/>' + s.shortDesc);

        marker.on('click', () => {
          window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'spot_click',
            spot: s
          }));
        });
      });
    </script>
  </body>
  </html>
  `;

  const onMessage = (e: any) => {
    const data = JSON.parse(e.nativeEvent.data);
    if (data.type === "spot_click" && onSpotPress) {
      onSpotPress(data.spot);
    }
  };

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={["*"]}
        source={{ html }}
        style={styles.web}
        ref={webRef}
        onMessage={onMessage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  web: { flex: 1 },
});
