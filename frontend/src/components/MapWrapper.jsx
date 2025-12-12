import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// Fix for default markers in Leaflet with webpack/vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const ClickHandler = ({ mode, onAddPoint }) => {
    useMapEvents({
        click(e) {
            onAddPoint(e.latlng);
        },
    });
    return null;
};

const MapWrapper = ({ depot, stops, routePath, mode, onAddPoint }) => {
    return (
        <MapContainer center={[40.7128, -74.0060]} zoom={13} scrollWheelZoom={true} className="h-full w-full rounded-lg">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <ClickHandler mode={mode} onAddPoint={onAddPoint} />

            {depot && (
                <Marker position={[depot.lat, depot.lng]}>
                    <Popup>Depot (Start)</Popup>
                </Marker>
            )}

            {stops.map(stop => (
                <Marker key={stop.id} position={[stop.lat, stop.lng]}>
                    <Popup>Stop #{stop.id}</Popup>
                </Marker>
            ))}

            {routePath && routePath.length > 0 && (
                <Polyline positions={routePath.map(p => [p.lat, p.lng])} color="blue" />
            )}
        </MapContainer>
    );
};

export default MapWrapper;
