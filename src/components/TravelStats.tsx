"use client";

import { CONTINENT_MAP, TOTAL_COUNTRIES } from "@/lib/types";

interface TravelStatsProps {
  visitedCountries: string[];
  countryNames: Record<string, string>;
  onRemoveCountry: (id: string) => void;
}

export default function TravelStats({
  visitedCountries,
  countryNames,
  onRemoveCountry,
}: TravelStatsProps) {
  const percentage = ((visitedCountries.length / TOTAL_COUNTRIES) * 100).toFixed(
    1
  );

  const continentCounts: Record<string, number> = {};
  visitedCountries.forEach((id) => {
    const continent = CONTINENT_MAP[id] || "Unknown";
    continentCounts[continent] = (continentCounts[continent] || 0) + 1;
  });

  const continentTotals: Record<string, number> = {};
  Object.values(CONTINENT_MAP).forEach((c) => {
    continentTotals[c] = (continentTotals[c] || 0) + 1;
  });

  const sortedContinents = Object.entries(continentCounts).sort(
    (a, b) => b[1] - a[1]
  );

  const sortedCountries = visitedCountries
    .map((id) => ({ id, name: countryNames[id] || id }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="flex flex-col gap-6 h-full overflow-y-auto custom-scrollbar">
      <div>
        <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-3">
          Overview
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <div className="text-3xl font-bold text-emerald-400">
              {visitedCountries.length}
            </div>
            <div className="text-xs text-gray-400 mt-1">Countries</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <div className="text-3xl font-bold text-emerald-400">
              {percentage}%
            </div>
            <div className="text-xs text-gray-400 mt-1">Of the World</div>
          </div>
        </div>
      </div>

      <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700 ease-out"
          style={{ width: `${Math.min(parseFloat(percentage), 100)}%` }}
        />
      </div>

      {sortedContinents.length > 0 && (
        <div>
          <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-3">
            Continents
          </h2>
          <div className="flex flex-col gap-2">
            {sortedContinents.map(([continent, count]) => {
              const total = continentTotals[continent] || 1;
              const pct = Math.round((count / total) * 100);
              return (
                <div key={continent} className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-300 truncate">
                        {continent}
                      </span>
                      <span className="text-xs text-gray-500 ml-2 whitespace-nowrap">
                        {count}/{total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {sortedCountries.length > 0 && (
        <div className="flex-1 min-h-0">
          <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-3">
            Visited ({sortedCountries.length})
          </h2>
          <div className="flex flex-col gap-1">
            {sortedCountries.map(({ id, name }) => (
              <div
                key={id}
                className="group flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-sm text-gray-300 truncate">{name}</span>
                </div>
                <button
                  onClick={() => onRemoveCountry(id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-400 text-xs px-1.5 py-0.5 rounded"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {visitedCountries.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="text-4xl mb-3 opacity-50">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A8.966 8.966 0 013 12c0-1.264.26-2.466.73-3.558" />
            </svg>
          </div>
          <p className="text-sm text-gray-500">
            Click on any country to start tracking
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Your travel map awaits
          </p>
        </div>
      )}
    </div>
  );
}
