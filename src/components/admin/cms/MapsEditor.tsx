"use client";

import { useState } from "react";
import { LocationMapsContent } from "@/types/cms";
import { ExternalLink, AlertTriangle, MapPin } from "lucide-react";

interface MapsEditorProps {
  maps: LocationMapsContent;
  setMaps: React.Dispatch<React.SetStateAction<LocationMapsContent>>;
}

function isValidGoogleMapsEmbedUrl(raw: string): boolean {
  if (!raw.trim()) return true;
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:") return false;
    const host = u.hostname.toLowerCase();
    const isGoogleMapsHost =
      host === "www.google.com" ||
      host === "google.com" ||
      host === "maps.google.com" ||
      host.endsWith(".google.com");
    return isGoogleMapsHost && (u.pathname.includes("/maps") || u.search.includes("output=embed"));
  } catch {
    return false;
  }
}

function isValidGoogleMapsShareUrl(raw: string): boolean {
  if (!raw.trim()) return true;
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:") return false;
    const host = u.hostname.toLowerCase();
    return (
      host === "maps.app.goo.gl" ||
      host === "goo.gl" ||
      host === "www.google.com" ||
      host === "google.com" ||
      host === "maps.google.com" ||
      host.endsWith(".google.com")
    );
  } catch {
    return false;
  }
}

function isValidCoordinate(raw: string, min: number, max: number): boolean {
  if (!raw.trim()) return true;
  const num = Number(raw.trim());
  return Number.isFinite(num) && num >= min && num <= max;
}

export default function MapsEditor({ maps, setMaps }: MapsEditorProps) {
  const [previewError, setPreviewError] = useState(false);

  // Helper to extract src if the user pasted full <iframe> code
  const handleEmbedUrlChange = (rawInput: string) => {
    let clean = rawInput.trim();
    if (clean.includes("<iframe") && clean.includes("src=")) {
      const match = clean.match(/src=["']([^"']+)["']/);
      if (match && match[1]) {
        clean = match[1];
      }
    }
    setPreviewError(false);
    setMaps({ ...maps, embedUrl: clean });
  };

  const isShortenedUrl =
    maps.embedUrl?.includes("maps.app.goo.gl") || maps.embedUrl?.includes("goo.gl");
  const embedValid = isValidGoogleMapsEmbedUrl(maps.embedUrl || "");
  const shareValid = isValidGoogleMapsShareUrl(maps.shareUrl || "");
  const latValid = isValidCoordinate(maps.latitude || "", -90, 90);
  const lngValid = isValidCoordinate(maps.longitude || "", -180, 180);
  const missingOfficialLocation = !maps.embedUrl?.trim() && !maps.shareUrl?.trim();

  const canGenerateFromCoords =
    Boolean(maps.latitude?.trim()) &&
    Boolean(maps.longitude?.trim()) &&
    latValid &&
    lngValid;

  const handleGenerateFromCoords = () => {
    if (!canGenerateFromCoords) return;
    const lat = encodeURIComponent(maps.latitude.trim());
    const lng = encodeURIComponent(maps.longitude.trim());
    setPreviewError(false);
    setMaps({
      ...maps,
      embedUrl: `https://www.google.com/maps?q=${lat}%2C${lng}&z=17&output=embed`,
    });
  };

  return (
    <div className="card p-6 border border-[#E2E8F0] bg-white space-y-6">
      <div>
        <h3 className="text-lg font-bold text-[#102344]">Google Maps &amp; Location Management</h3>
        <p className="text-xs text-[#64748B]">
          Manage the official Google Maps embed URL, directions share link, geographic coordinates,
          and location description.
        </p>
      </div>

      {missingOfficialLocation && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900 flex items-start gap-3">
          <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Official Google Maps Location Not Configured</p>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              Please paste the official NALVIN HOSPITAL Google Maps Share link and Embed URL below.
              No default coordinates are assumed until confirmed and published by an administrator.
            </p>
          </div>
        </div>
      )}

      {/* Enable toggle */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="mapToggle"
          checked={maps.isMapEnabled}
          onChange={(e) => setMaps({ ...maps, isMapEnabled: e.target.checked })}
          className="h-4 w-4 rounded border-slate-300 text-[#147D85]"
        />
        <label htmlFor="mapToggle" className="text-xs font-bold text-[#102344] cursor-pointer">
          Enable Google Maps interactive frame on the public Contact page
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-bold text-[#102344]">Map Display Title</label>
          <input
            type="text"
            value={maps.mapTitle}
            onChange={(e) => setMaps({ ...maps, mapTitle: e.target.value })}
            placeholder="NALVIN HOSPITAL Location"
            className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-[#102344]">Directions Button Text</label>
          <input
            type="text"
            value={maps.directionsButtonText}
            onChange={(e) => setMaps({ ...maps, directionsButtonText: e.target.value })}
            placeholder="Get Directions"
            className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#102344]"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-[#102344]">Location Description</label>
        <textarea
          rows={2}
          value={maps.mapDescription}
          onChange={(e) => setMaps({ ...maps, mapDescription: e.target.value })}
          placeholder="Add verified hospital landmark or arrival details..."
          className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white p-2.5 text-xs text-[#102344]"
        />
      </div>

      {/* Google Maps Embed URL Field */}
      <div>
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-[#102344]">Google Maps Embed URL</label>
          {isShortenedUrl && (
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              Shortened URL Detected
            </span>
          )}
        </div>
        <input
          type="url"
          value={maps.embedUrl}
          onChange={(e) => handleEmbedUrlChange(e.target.value)}
          placeholder="https://www.google.com/maps/embed?pb=..."
          className={`mt-1 w-full rounded-xl border px-3 py-2 text-xs text-[#102344] font-mono text-[11px] ${
            isShortenedUrl || !embedValid
              ? "border-amber-400 bg-amber-50/30"
              : "border-[#E2E8F0] bg-white"
          }`}
        />

        {isShortenedUrl ? (
          <div className="mt-2 p-3 rounded-xl border border-amber-200 bg-amber-50/70 text-amber-900 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold">
              <AlertTriangle size={14} className="text-amber-600 shrink-0" />
              <span>Shortened links (maps.app.goo.gl) cannot be embedded in an iframe.</span>
            </div>
            <p className="text-[11px] text-amber-800">
              In Google Maps, click <strong>Share &gt; Embed a map</strong> and paste the full{" "}
              <code className="bg-white px-1 rounded">https://www.google.com/maps/...</code> embed
              URL.
            </p>
          </div>
        ) : !embedValid ? (
          <p className="mt-1 text-[11px] font-semibold text-red-600">
            Embed URL must be a valid https:// Google Maps URL (google.com/maps).
          </p>
        ) : (
          <p className="text-[11px] text-[#64748B] mt-1">
            Paste the iframe <code className="bg-slate-100 px-1 py-0.5 rounded text-[10px]">src</code>{" "}
            from Google Maps &gt; Share &gt; Embed a map.
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="text-xs font-bold text-[#102344]">
            Google Maps Share / Directions Link
          </label>
          <input
            type="url"
            value={maps.shareUrl}
            onChange={(e) => setMaps({ ...maps, shareUrl: e.target.value })}
            placeholder="https://maps.app.goo.gl/... or https://www.google.com/maps/..."
            className={`mt-1 w-full rounded-xl border px-3 py-2 text-xs text-[#102344] ${
              shareValid ? "border-[#E2E8F0] bg-white" : "border-red-300 bg-red-50/30"
            }`}
          />
          {!shareValid ? (
            <p className="mt-1 text-[10px] font-semibold text-red-600">
              Must be a valid https:// Google Maps URL.
            </p>
          ) : (
            <p className="text-[10px] text-[#64748B] mt-1">
              Used for the public &ldquo;Get Directions&rdquo; button.
            </p>
          )}
        </div>
        <div>
          <label className="text-xs font-bold text-[#102344]">Latitude (Optional)</label>
          <input
            type="text"
            value={maps.latitude}
            onChange={(e) => setMaps({ ...maps, latitude: e.target.value })}
            placeholder="e.g. 13.0827"
            className={`mt-1 w-full rounded-xl border px-3 py-2 text-xs font-mono text-[#102344] ${
              latValid ? "border-[#E2E8F0] bg-white" : "border-red-300 bg-red-50/30"
            }`}
          />
          {!latValid && (
            <p className="text-[10px] font-semibold text-red-600 mt-1">
              Latitude must be between -90 and 90.
            </p>
          )}
        </div>
        <div>
          <label className="text-xs font-bold text-[#102344]">Longitude (Optional)</label>
          <input
            type="text"
            value={maps.longitude}
            onChange={(e) => setMaps({ ...maps, longitude: e.target.value })}
            placeholder="e.g. 80.2707"
            className={`mt-1 w-full rounded-xl border px-3 py-2 text-xs font-mono text-[#102344] ${
              lngValid ? "border-[#E2E8F0] bg-white" : "border-red-300 bg-red-50/30"
            }`}
          />
          {!lngValid && (
            <p className="text-[10px] font-semibold text-red-600 mt-1">
              Longitude must be between -180 and 180.
            </p>
          )}
        </div>
      </div>

      {canGenerateFromCoords && !maps.embedUrl?.trim() && (
        <div>
          <button
            type="button"
            onClick={handleGenerateFromCoords}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#147D85]/30 bg-[#EFF8F8] text-[#147D85] text-xs font-semibold hover:bg-[#0F646B] hover:text-white transition cursor-pointer"
          >
            <MapPin size={12} />
            <span>Build Embed URL from Entered Coordinates</span>
          </button>
        </div>
      )}

      {/* Live Map Preview inside the Admin Portal */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold uppercase tracking-wider text-[#102344]">
            Interactive Map Preview
          </label>
          {maps.shareUrl && shareValid && (
            <a
              href={maps.shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#147D85] hover:underline"
            >
              <span>Test Directions Link</span>
              <ExternalLink size={12} />
            </a>
          )}
        </div>

        {isShortenedUrl || !embedValid ? (
          <div className="p-8 text-center border-2 border-dashed border-amber-300 rounded-2xl bg-amber-50/50 text-amber-800 text-xs space-y-2">
            <AlertTriangle className="mx-auto text-amber-600" size={24} />
            <p className="font-bold">Valid Google Maps Embed URL Required for Preview</p>
            <p className="text-[11px] text-amber-700 max-w-md mx-auto">
              Use Google Maps &gt; Share &gt; Embed a map and paste the full{" "}
              <code className="bg-white px-1 rounded">https://www.google.com/maps/...</code> URL.
            </p>
          </div>
        ) : maps.embedUrl && !previewError ? (
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-slate-100 shadow-sm aspect-[16/9] sm:aspect-[21/9] w-full">
            <iframe
              src={maps.embedUrl}
              title={maps.mapTitle || "Google Map Preview"}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onError={() => setPreviewError(true)}
            />
          </div>
        ) : (
          <div className="p-8 text-center border-2 border-dashed border-[#E2E8F0] rounded-2xl text-slate-400 text-xs">
            <p>
              {previewError
                ? "The map preview could not be loaded. Please verify your embed URL format or test the external link."
                : "Enter a valid Google Maps embed URL above to see the interactive preview."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
