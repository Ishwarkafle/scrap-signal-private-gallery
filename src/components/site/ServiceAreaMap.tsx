import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useContext, createContext } from "react";
import type { PublicConfig } from "@/lib/public-config";

type LeafletMap = {
  fitBounds: (bounds: unknown, options?: Record<string, unknown>) => void;
  remove: () => void;
  invalidateSize: () => void;
};

type LeafletApi = {
  map: (element: HTMLElement, options?: Record<string, unknown>) => LeafletMap;
  tileLayer: (url: string, options: Record<string, unknown>) => { addTo: (map: LeafletMap) => unknown };
  marker: (coordinates: [number, number], options?: Record<string, unknown>) => {
    addTo: (map: LeafletMap) => { bindPopup: (content: string) => unknown };
  };
  divIcon: (options: Record<string, unknown>) => unknown;
  latLngBounds: (coordinates: [number, number][]) => unknown;
};

declare global {
  interface Window {
    L?: LeafletApi;
  }
}

const places: { name: string; coordinates: [number, number]; detail: string }[] = [
  { name: "Toronto", coordinates: [43.6532, -79.3832], detail: "Primary service market" },
  { name: "Scarborough", coordinates: [43.7764, -79.2318], detail: "Greater Toronto Area" },
  { name: "North York", coordinates: [43.7615, -79.4111], detail: "Greater Toronto Area" },
  { name: "Etobicoke", coordinates: [43.6205, -79.5132], detail: "Greater Toronto Area" },
  { name: "Mississauga", coordinates: [43.589, -79.6441], detail: "Greater Toronto Area" },
  { name: "Brampton", coordinates: [43.7315, -79.7624], detail: "Greater Toronto Area" },
  { name: "Markham", coordinates: [43.8561, -79.337], detail: "Greater Toronto Area" },
  { name: "Vaughan", coordinates: [43.8561, -79.5085], detail: "Greater Toronto Area" },
  { name: "Richmond Hill", coordinates: [43.8828, -79.4403], detail: "Greater Toronto Area" },
  { name: "Oakville", coordinates: [43.4675, -79.6877], detail: "Surrounding area — confirm availability" },
  { name: "Burlington", coordinates: [43.3255, -79.799], detail: "Surrounding area — confirm availability" },
  { name: "Hamilton", coordinates: [43.2557, -79.8711], detail: "Surrounding area — confirm availability" },
  { name: "Oshawa", coordinates: [43.8971, -78.8658], detail: "Surrounding area — confirm availability" },
  { name: "Ajax", coordinates: [43.8509, -79.0204], detail: "Greater Toronto Area" },
  { name: "Pickering", coordinates: [43.8384, -79.0868], detail: "Greater Toronto Area" },
];

export const MapConfigContext = createContext<PublicConfig>({ supabaseUrl: "", supabaseKey: "", cartoKey: "" });
const LEAFLET_CSS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
const LEAFLET_JS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";

function loadLeaflet(): Promise<LeafletApi> {
  if (window.L) return Promise.resolve(window.L);

  return new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${LEAFLET_CSS}"]`)) {
      const stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = LEAFLET_CSS;
      document.head.appendChild(stylesheet);
    }

    const existingScript = document.querySelector<HTMLScriptElement>(`script[src="${LEAFLET_JS}"]`);
    if (existingScript) {
      existingScript.addEventListener("load", () => window.L && resolve(window.L), { once: true });
      existingScript.addEventListener("error", () => reject(new Error("Map library failed to load")), { once: true });
      if (window.L) resolve(window.L);
      return;
    }

    const script = document.createElement("script");
    script.src = LEAFLET_JS;
    script.async = true;
    script.onload = () => (window.L ? resolve(window.L) : reject(new Error("Map library unavailable")));
    script.onerror = () => reject(new Error("Map library failed to load"));
    document.body.appendChild(script);
  });
}

export function ServiceAreaMap({ variant = "full" }: { variant?: "full" | "home" }) {
  const config = useContext(MapConfigContext);
  const CARTO_KEY = config.cartoKey || import.meta.env['VITE_CARTO_API_KEY'];
  const mapElement = useRef<HTMLDivElement>(null);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    if (!CARTO_KEY || !mapElement.current) return;
    let map: LeafletMap | undefined;
    let cancelled = false;

    loadLeaflet()
      .then((L) => {
        if (cancelled || !mapElement.current) return;

        map = L.map(mapElement.current, { scrollWheelZoom: false, zoomControl: true });
        L.tileLayer(
          `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${CARTO_KEY}`,
          {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
            maxZoom: 20,
          },
        ).addTo(map);

        const pin = L.divIcon({
          className: "service-map-pin-wrap",
          html: '<span class="service-map-pin"><span></span></span>',
          iconSize: [28, 36],
          iconAnchor: [14, 34],
          popupAnchor: [0, -30],
        });

        places.forEach((place) => {
          L.marker(place.coordinates, { icon: pin })
            .addTo(map as LeafletMap)
            .bindPopup(`<strong>${place.name}</strong><br /><span>${place.detail}</span>`);
        });

        map.fitBounds(L.latLngBounds(places.map((place) => place.coordinates)), { padding: [34, 34] });
        window.setTimeout(() => map?.invalidateSize(), 100);
      })
      .catch(() => setMapError(true));

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [CARTO_KEY]);

  if (variant === "home") {
    return (
      <section className="home-service-map-section" aria-labelledby="home-service-map-title">
        <div className="container home-service-map__layout">
          <div className="home-service-map__copy">
            <p className="eyebrow">WHERE WE WORK</p>
            <h2 className="display" id="home-service-map-title">Local roads.<br /><span>Local knowledge.</span></h2>
            <p className="home-service-map__lead">Toronto, the GTA and nearby communities. Explore the map to see the areas mentioned across our site.</p>
            <div className="home-service-map__locations">
              <p className="home-service-map__label">AREAS ON THE MAP</p>
              <ul>
                {places.map((place) => <li key={place.name}>{place.name}</li>)}
              </ul>
            </div>
            <Link to="/service-areas" className="btn btn--secondary">Explore all service areas <span className="icon icon--ne" aria-hidden="true"></span></Link>
          </div>
          <div className="home-service-map__map-column">
            <div className="home-service-map__map-heading">
              <span><span className="home-service-map__live-dot" /> INTERACTIVE COVERAGE MAP</span>
              <strong>15 LOCATIONS</strong>
            </div>
            <div className="service-map-frame service-map-frame--home">
              {CARTO_KEY ? (
                <>
                  <div className="service-area-map service-area-map--home" ref={mapElement} role="application" aria-label="Interactive map showing 15 service area communities around Toronto and the Greater Toronto Area" />
                  {mapError && <div className="service-map-fallback">The interactive map could not load. Please check your connection or map key.</div>}
                </>
              ) : (
                <div className="service-map-fallback">Add VITE_CARTO_API_KEY to your environment to display the interactive map.</div>
              )}
              <div className="service-map-legend"><span className="service-map-legend__dot" /> Service locations shown</div>
            </div>
            <p className="home-service-map__note">Pins show approximate community centres, not exact pickup addresses. Availability is confirmed individually.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="service-map-section" aria-labelledby="service-map-title">
      <div className="service-map-heading">
        <div>
          <p className="eyebrow eyebrow--sm">OUR COVERAGE</p>
          <h2 id="service-map-title">Across the GTA and beyond.</h2>
          <p>Explore the communities mentioned across our website. Pins show approximate area centres, not exact pickup addresses.</p>
        </div>
        <span className="service-map-count"><strong>15</strong><span>areas shown</span></span>
      </div>
      <div className="service-map-frame">
        {CARTO_KEY ? (
          <>
            <div className="service-area-map" ref={mapElement} role="application" aria-label="Map showing 15 communities across Toronto, the GTA and surrounding areas" />
            {mapError && <div className="service-map-fallback">The interactive map could not load. Please check your connection or map key.</div>}
          </>
        ) : (
          <div className="service-map-fallback">Add VITE_CARTO_API_KEY to your environment to display the interactive map.</div>
        )}
        <div className="service-map-legend"><span className="service-map-legend__dot" /> Service locations shown</div>
      </div>
      <p className="service-map-note">Coverage is confirmed individually. A pin does not guarantee availability or represent a business office.</p>
    </section>
  );
}
