import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { BASE, CITY, GOOGLE_MAP_PIN, DEFAULT_LANDMARKS, DEFAULT_VILLAGES } from "../../data/mapData.js";
import { useMapView } from "./useMapView.js";
import MapRoads from "./MapRoads.jsx";
import PostOfficeBuilding from "./PostOfficeBuilding.jsx";
import MapLandmarks from "./MapLandmarks.jsx";
import MapPins from "./MapPins.jsx";
import MapToolbar from "./MapToolbar.jsx";
import MapLayers from "./MapLayers.jsx";
import MapNearby from "./MapNearby.jsx";

/**
 * Props
 *  villages / landmarks / city : optional (default = block ka data)
 *  selectedId                  : controlled selection (null = koi nahi)
 *  onSelect(id)                : pin click / Enter / Space par
 *  dimIds                      : filter ke time halke dikhane wale pins
 * Ref API : select(id), zoomIn(), zoomOut(), reset()
 */
const MapBlock = forwardRef(function MapBlock(
  { villages = DEFAULT_VILLAGES, landmarks = DEFAULT_LANDMARKS, city = CITY, selectedId = null, onSelect, dimIds = [] },
  ref
) {
  const svgRef = useRef(null), stageRef = useRef(null);
  const [layers, setLayers] = useState({ landmarks: true, labels: true, google: false });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const { view, viewRef, zoomIn, zoomOut, reset, animateTo } = useMapView(svgRef, stageRef);

  const sel = villages.find((v) => v.id === selectedId) || null;
  // Keep every Google Maps query anchored to the actual branch locality.
  // Without the pin/district context, common village names can resolve elsewhere.
  const locality = `Magtora B.O., PIN 242221, ${city}, India`;
  const gq = (extra) => encodeURIComponent(extra ? `${extra} near ${sel ? sel.n + ", " : ""}${locality}` : `${sel ? sel.n + ", near " : ""}${locality}`);

  // select hone par us gaon par fly-to (pehli render par nahi)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (sel) {
      const cur = viewRef.current;
      animateTo({ x: sel.x - cur.w / 2, y: sel.y - cur.h / 2, w: Math.min(cur.w, 360) });
    }
  }, [selectedId]); // eslint-disable-line react-hooks/exhaustive-deps

  useImperativeHandle(ref, () => ({ select: (id) => onSelect && onSelect(id), zoomIn, zoomOut, reset }));

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setIsFullscreen(false); };
    document.addEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", closeOnEscape); document.body.style.overflow = previousOverflow; };
  }, [isFullscreen]);

  const highlighted = sel ? sel.r : [];
  const svgClass = [sel ? "has" : "", !layers.landmarks ? "hide-lm" : "", !layers.labels ? "hide-lb" : ""].filter(Boolean).join(" ");

  return (
    <div className={["mgmap", layers.google ? "gview" : "", isFullscreen ? "map-fullscreen" : ""].filter(Boolean).join(" ")} id="mg-map-root" role={isFullscreen ? "dialog" : undefined} aria-modal={isFullscreen ? "true" : undefined}>
      {isFullscreen && <div className="map-fullscreen-head"><div><span className="map-fullscreen-kicker">INTERACTIVE MAP</span><strong>मगटोरा गाँव मार्गदर्शिका</strong></div><button type="button" aria-label="Close fullscreen map" onClick={() => setIsFullscreen(false)}>×</button></div>}
      <div className="mg-stage" id="mg-stage" ref={stageRef}>
        <svg
          id="mg-svg"
          ref={svgRef}
          className={svgClass}
          viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
          style={{ "--k": (view.w / BASE.w).toFixed(3) }} // pins/labels screen-size constant rakhta hai
          role="group"
          aria-label="Magtora B.O. village map"
        >
          <MapRoads highlighted={highlighted} />
          <PostOfficeBuilding />
          <MapLandmarks landmarks={landmarks} onHover={setHovered} />
          <MapPins villages={villages} selectedId={selectedId} dimIds={dimIds} onSelect={(id) => onSelect && onSelect(id)} onHover={setHovered} />
        </svg>
        <iframe
          id="mg-gframe"
          title="Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          // Short links can time out inside an iframe; use a stable embed query here.
          // The nearby/open-in-Google button still uses the user's exact pin link.
          src={layers.google ? "https://www.google.com/maps?q=" + encodeURIComponent("Magtora B.O. near Jalalabad, Shahjahanpur, Uttar Pradesh 242221, India") + "&z=15&output=embed" : undefined}
        />
        <MapToolbar zoomLabel={Math.round((BASE.w / view.w) * 100) + "%"} onIn={zoomIn} onOut={zoomOut} onFullscreen={() => setIsFullscreen((value) => !value)} onReset={reset} isFullscreen={isFullscreen} />
        {hovered && !layers.google && <div className="map-hover-card" role="status"><span>{hovered.ic || "📍"}</span><div><strong>{hovered.n}</strong><small>{hovered.id === "magtora" ? "मुख्य डाकघर / Main branch" : hovered.ic ? "Landmark" : "गाँव पर क्लिक करके विवरण देखें"}</small></div></div>}
      </div>
      <MapLayers layers={layers} onToggle={(k) => setLayers((s) => ({ ...s, [k]: !s[k] }))} />
      <MapNearby village={sel} landmarks={landmarks} gq={gq} />
    </div>
  );
});

export default MapBlock;
