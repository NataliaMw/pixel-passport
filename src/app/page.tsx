"use client";

import { useState, useEffect, useCallback } from "react";
import WorldMap from "@/components/WorldMap";
import TravelStats from "@/components/TravelStats";
import ShareCard from "@/components/ShareCard";
import { loadTravelData, saveTravelData } from "@/lib/storage";

export default function Home() {
  const [visitedCountries, setVisitedCountries] = useState<string[]>([]);
  const [countryNames, setCountryNames] = useState<Record<string, string>>({});
  const [shareOpen, setShareOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const data = loadTravelData();
    setVisitedCountries(data.visitedCountries);
  }, []);

  const handleToggleCountry = useCallback(
    (id: string, name: string) => {
      setCountryNames((prev) => ({ ...prev, [id]: name }));
      setVisitedCountries((prev) => {
        const next = prev.includes(id)
          ? prev.filter((c) => c !== id)
          : [...prev, id];
        saveTravelData({
          visitedCountries: next,
          lastUpdated: new Date().toISOString(),
        });
        return next;
      });
    },
    []
  );

  const handleRemoveCountry = useCallback((id: string) => {
    setVisitedCountries((prev) => {
      const next = prev.filter((c) => c !== id);
      saveTravelData({
        visitedCountries: next,
        lastUpdated: new Date().toISOString(),
      });
      return next;
    });
  }, []);

  return (
    <div className="h-screen flex flex-col bg-[#060b14]">
      <header className="flex items-center justify-between px-6 py-3 border-b border-gray-800/50 bg-[#060b14]/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A8.966 8.966 0 013 12c0-1.264.26-2.466.73-3.558"
              />
            </svg>
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-gray-100">
            Pixel Passport
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition-colors"
            title={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
          <button
            onClick={() => setShareOpen(true)}
            disabled={visitedCountries.length === 0}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-emerald-600/90 text-white hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z"
              />
            </svg>
            Share
          </button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        <main className="flex-1 min-w-0 relative">
          <WorldMap
            visitedCountries={visitedCountries}
            onToggleCountry={handleToggleCountry}
          />
        </main>

        <aside
          className={`${
            sidebarOpen ? "w-80" : "w-0"
          } transition-all duration-300 ease-in-out overflow-hidden border-l border-gray-800/50 bg-[#0a0f1a]/90 backdrop-blur-md`}
        >
          <div className="w-80 h-full p-5">
            <TravelStats
              visitedCountries={visitedCountries}
              countryNames={countryNames}
              onRemoveCountry={handleRemoveCountry}
            />
          </div>
        </aside>
      </div>

      <ShareCard
        visitedCountries={visitedCountries}
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
      />
    </div>
  );
}
