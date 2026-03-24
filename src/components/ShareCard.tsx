"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import * as d3 from "d3";
import * as topojson from "topojson-client";
import { TOTAL_COUNTRIES } from "@/lib/types";

interface ShareCardProps {
  visitedCountries: string[];
  isOpen: boolean;
  onClose: () => void;
}

const WORLD_ATLAS_URL =
  "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

export default function ShareCard({
  visitedCountries,
  isOpen,
  onClose,
}: ShareCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);

  const drawCard = useCallback(async () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 1200;
    canvas.height = 630;

    const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
    gradient.addColorStop(0, "#0a0f1a");
    gradient.addColorStop(1, "#0d1520");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 630);

    ctx.strokeStyle = "#1a2744";
    ctx.lineWidth = 0.5;
    for (let x = 0; x < 1200; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 630);
      ctx.stroke();
    }
    for (let y = 0; y < 630; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1200, y);
      ctx.stroke();
    }

    try {
      const res = await fetch(WORLD_ATLAS_URL);
      const worldData = await res.json();

      const countries = topojson.feature(
        worldData,
        worldData.objects.countries
      ) as unknown as GeoJSON.FeatureCollection;

      const projection = d3
        .geoNaturalEarth1()
        .fitSize([1100, 400], { type: "Sphere" } as unknown as d3.GeoPermissibleObjects)
        .translate([600, 340]);

      const pathGenerator = d3.geoPath().projection(projection);

      countries.features.forEach((feature) => {
        const id = (feature as unknown as { id: string }).id || "";
        const isVisited = visitedCountries.includes(id);

        ctx.beginPath();
        pathGenerator.context(ctx)(feature);
        ctx.fillStyle = isVisited ? "#10b981" : "#1e293b";
        ctx.fill();
        ctx.strokeStyle = isVisited ? "#34d399" : "#334155";
        ctx.lineWidth = isVisited ? 1 : 0.5;
        ctx.stroke();
      });
    } catch {
      /* noop */
    }

    const percentage = (
      (visitedCountries.length / TOTAL_COUNTRIES) *
      100
    ).toFixed(1);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 48px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${visitedCountries.length} Countries Explored`, 50, 70);

    ctx.fillStyle = "#10b981";
    ctx.font = "24px system-ui, -apple-system, sans-serif";
    ctx.fillText(`${percentage}% of the world`, 50, 105);

    ctx.fillStyle = "#475569";
    ctx.font = "16px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("Pixel Passport", 1150, 610);

    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, 1200, 630);
  }, [visitedCountries]);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => drawCard());
    }
  }, [isOpen, drawCard]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = "pixel-passport.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  const handleCopy = async () => {
    if (!canvasRef.current) return;
    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvasRef.current!.toBlob(resolve, "image/png")
      );
      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* noop */
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-3xl w-full mx-4 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-200">
            Share Your Journey
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 transition-colors p-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="rounded-xl overflow-hidden border border-gray-700">
          <canvas
            ref={canvasRef}
            className="w-full h-auto"
          />
        </div>

        <div className="flex gap-3 mt-4 justify-end">
          <button
            onClick={handleCopy}
            className="px-4 py-2 text-sm rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600 transition-colors"
          >
            {copied ? "Copied!" : "Copy Image"}
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 text-sm rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors font-medium"
          >
            Download PNG
          </button>
        </div>
      </div>
    </div>
  );
}
