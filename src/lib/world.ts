import type { Topology, GeometryCollection } from "topojson-specification";
import * as topojson from "topojson-client";
import atlas from "world-atlas/countries-110m.json";

export const worldTopology = atlas as unknown as Topology;

export function worldCountries(): GeoJSON.FeatureCollection {
  return topojson.feature(
    worldTopology,
    worldTopology.objects.countries as GeometryCollection
  ) as unknown as GeoJSON.FeatureCollection;
}

export const countryNameById: Record<string, string> = Object.fromEntries(
  worldCountries()
    .features.filter((feature) => (feature as unknown as { id?: string }).id)
    .map((feature) => [
      String((feature as unknown as { id: string }).id),
      String(feature.properties?.name ?? ""),
    ])
);
