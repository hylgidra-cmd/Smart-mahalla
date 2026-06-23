import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Polygon, Tooltip, useMap, Rectangle } from 'react-leaflet';
import L from 'leaflet';

window.L = L;
import 'leaflet-draw';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';

const DrawControl = ({ onPolygonComplete, activeDrawType, drawRef }) => {
    const map = useMap();
    const featureGroupRef = useRef(new L.FeatureGroup());
    const drawerRef = useRef(null);

    useEffect(() => {
        const featureGroup = featureGroupRef.current;
        map.addLayer(featureGroup);

        const onDrawCreated = (e) => {
            const { layerType, layer } = e;
            if (layerType === 'polygon') {
                const coords = layer.getLatLngs()[0].map(latlng => [latlng.lat, latlng.lng]);
                if (onPolygonComplete) {
                    onPolygonComplete(coords);
                }
            }
        };

        map.on(L.Draw.Event.CREATED, onDrawCreated);

        return () => {
            map.removeLayer(featureGroup);
            map.off(L.Draw.Event.CREATED, onDrawCreated);
            if (drawerRef.current) {
                drawerRef.current.disable();
            }
        };
    }, [map, onPolygonComplete]);

    useEffect(() => {
        if (activeDrawType) {
            if (!drawerRef.current) {
                drawerRef.current = new L.Draw.Polygon(map, {
                    allowIntersection: false,
                    shapeOptions: { color: '#0ea5e9', weight: 2, fillColor: '#38bdf8', fillOpacity: 0.2 }
                });
            }
            drawerRef.current.enable();

            if (drawRef) {
                drawRef.current = () => {
                    if (drawerRef.current) {
                        drawerRef.current.completeShape();
                    }
                };
            }
        } else {
            if (drawerRef.current) {
                drawerRef.current.disable();
            }
        }
    }, [activeDrawType, map, drawRef]);

    return null;
};

// UMUMIY TUMAN KVADRATI (YANGILANGAN MANTIQ)
const AuditFocus = ({ activeAudit, savedAreas }) => {
    const map = useMap();
    const [bounds, setBounds] = useState(null);

    useEffect(() => {
        if (!activeAudit) {
            setBounds(null);
            return;
        }

        // Qatorning umumiy "Tuman" nomini topuvchi yordamchi funksiya
        const getRegionName = (item) => {
            const parent = item.tuman || item.parentRegion || item.region;
            if (parent) return parent.toString().toLowerCase().trim();
            return (item.name || item.mahalla || "").toString().toLowerCase().trim();
        };

        const targetRegion = getRegionName(activeAudit);

        // Shu tumanga tegishli barcha hududlarni (Mahalla + Rayon) topamiz
        const relevantAreas = savedAreas.filter(area => getRegionName(area) === targetRegion);

        // Hamma topilgan hududlarning koordinatalarini 1 ta massivga yig'amiz
        let allCoords = [];
        relevantAreas.forEach(area => {
            if (area.coords && Array.isArray(area.coords)) {
                allCoords = allCoords.concat(area.coords);
            }
        });

        // Barcha koordinatalarni qamrab oluvchi eng katta kvadratni hisoblaymiz
        if (allCoords.length > 0) {
            const lats = allCoords.map(c => c[0]);
            const lngs = allCoords.map(c => c[1]);
            const newBounds = [
                [Math.min(...lats), Math.min(...lngs)], // Janubi-g'arbiy burchak
                [Math.max(...lats), Math.max(...lngs)]  // Shimoli-sharqiy burchak
            ];
            setBounds(newBounds);
            map.flyToBounds(newBounds, { padding: [50, 50], duration: 1.5 });
        } else {
            setBounds(null);
        }
    }, [activeAudit, savedAreas, map]);

    if (!bounds) return null;

    return (
        <Rectangle
            bounds={bounds}
            pathOptions={{ color: '#00e5ff', weight: 3, fill: false, opacity: 0.9, dashArray: '8, 8' }} // Chiroyli uziq-uziq chiziq
        />
    );
};

const DashboardMap = ({ onPolygonComplete, savedAreas, activeDrawType, drawRef, activeAudit }) => {
    const center = [41.311081, 69.240562];

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative', flex: 1, backgroundColor: '#010409' }}>
            <MapContainer
                center={center}
                zoom={6}
                style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '100%', zIndex: 0 }}
            >
                <TileLayer
                    url="https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"
                    attribution="&copy; Google Maps Satellite"
                />

                <DrawControl onPolygonComplete={onPolygonComplete} activeDrawType={activeDrawType} drawRef={drawRef} />

                <AuditFocus activeAudit={activeAudit} savedAreas={savedAreas} />

                {savedAreas && savedAreas.map((area) => {
                    if (!area.coords || !Array.isArray(area.coords)) return null;

                    return (
                        <Polygon
                            key={area.id}
                            positions={area.coords}
                            pathOptions={{
                                color: area.type === 'Tuman' ? '#a855f7' : '#38bdf8',
                                weight: 2,
                                fillColor: area.type === 'Tuman' ? '#7e22ce' : '#0284c7',
                                fillOpacity: 0.3
                            }}
                        >
                            <Tooltip sticky className="bg-[#050b14] border border-[#38bdf8] text-[#38bdf8] font-mono text-xs uppercase p-1.5 shadow-[0_0_10px_rgba(56,189,248,0.5)]">
                                {area.name || area.mahalla} <span className="text-white text-[9px] opacity-50 ml-1">[{area.type || 'Mahalla'}]</span>
                            </Tooltip>
                        </Polygon>
                    );
                })}
            </MapContainer>
        </div>
    );
};

export default DashboardMap;