"use client";

import { useEffect, useRef, useCallback } from "react";
import * as d3 from "d3";
import * as topojson from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import { CONTINENT_MAP } from "@/lib/types";

interface WorldMapProps {
  visitedCountries: string[];
  onToggleCountry: (id: string, name: string) => void;
}

interface CountryFeature extends GeoJSON.Feature {
  id: string;
  properties: { name: string };
}

const WORLD_ATLAS_URL =
  "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

export default function WorldMap({
  visitedCountries,
  onToggleCountry,
}: WorldMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const worldDataRef = useRef<Topology | null>(null);

  const render = useCallback(() => {
    if (!svgRef.current || !worldDataRef.current) return;

    const svg = d3.select(svgRef.current);
    const container = svgRef.current.parentElement;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    svg.attr("viewBox", `0 0 ${width} ${height}`);
    svg.selectAll("*").remove();

    const projection = d3
      .geoNaturalEarth1()
      .fitSize([width, height], {
        type: "Sphere",
      } as unknown as d3.GeoPermissibleObjects);

    const path = d3.geoPath().projection(projection);

    const defs = svg.append("defs");

    const gradient = defs
      .append("radialGradient")
      .attr("id", "ocean-gradient")
      .attr("cx", "50%")
      .attr("cy", "50%")
      .attr("r", "60%");

    gradient.append("stop").attr("offset", "0%").attr("stop-color", "#0f1729");
    gradient
      .append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#060b14");

    const glowFilter = defs.append("filter").attr("id", "glow");
    glowFilter
      .append("feGaussianBlur")
      .attr("stdDeviation", "3")
      .attr("result", "coloredBlur");
    const feMerge = glowFilter.append("feMerge");
    feMerge.append("feMergeNode").attr("in", "coloredBlur");
    feMerge.append("feMergeNode").attr("in", "SourceGraphic");

    svg
      .append("rect")
      .attr("width", width)
      .attr("height", height)
      .attr("fill", "url(#ocean-gradient)");

    const graticule = d3.geoGraticule();
    svg
      .append("path")
      .datum(graticule())
      .attr("d", path)
      .attr("fill", "none")
      .attr("stroke", "#1a2744")
      .attr("stroke-width", 0.3)
      .attr("opacity", 0.6);

    svg
      .append("path")
      .datum(graticule.outline())
      .attr("d", path)
      .attr("fill", "none")
      .attr("stroke", "#1e3a5f")
      .attr("stroke-width", 0.5);

    const topo = worldDataRef.current as unknown as Topology;
    const countries = topojson.feature(
      topo,
      topo.objects.countries as GeometryCollection
    );

    const tooltip = d3.select(tooltipRef.current);
    const features = (countries as unknown as GeoJSON.FeatureCollection)
      .features as unknown as CountryFeature[];

    const getId = (d: CountryFeature) => String(d.id || "");

    svg
      .selectAll<SVGPathElement, CountryFeature>(".country")
      .data(features)
      .enter()
      .append("path")
      .attr("class", "country")
      .attr("d", path as unknown as (d: CountryFeature) => string)
      .attr("fill", (d) =>
        visitedCountries.includes(getId(d)) ? "#10b981" : "#1e293b"
      )
      .attr("stroke", (d) =>
        visitedCountries.includes(getId(d)) ? "#34d399" : "#334155"
      )
      .attr("stroke-width", (d) =>
        visitedCountries.includes(getId(d)) ? 1 : 0.5
      )
      .attr("filter", (d) =>
        visitedCountries.includes(getId(d)) ? "url(#glow)" : "none"
      )
      .attr("cursor", "pointer")
      .on("mouseenter", function (event: MouseEvent, d: CountryFeature) {
        const id = getId(d);
        const isVisited = visitedCountries.includes(id);

        d3.select(this)
          .transition()
          .duration(150)
          .attr("fill", isVisited ? "#34d399" : "#334155")
          .attr("stroke", isVisited ? "#6ee7b7" : "#64748b")
          .attr("stroke-width", 1.5);

        const name = d.properties?.name || "Unknown";
        const continent = CONTINENT_MAP[id] || "Unknown";

        tooltip
          .style("opacity", 1)
          .html(
            `<div class="font-semibold text-sm">${name}</div>
             <div class="text-xs text-gray-400">${continent}</div>
             <div class="text-xs mt-1 ${isVisited ? "text-emerald-400" : "text-gray-500"}">${isVisited ? "Visited" : "Click to mark visited"}</div>`
          )
          .style("left", event.pageX + 12 + "px")
          .style("top", event.pageY - 28 + "px");
      })
      .on("mousemove", function (event: MouseEvent) {
        tooltip
          .style("left", event.pageX + 12 + "px")
          .style("top", event.pageY - 28 + "px");
      })
      .on("mouseleave", function (_: MouseEvent, d: CountryFeature) {
        const id = getId(d);
        const isVisited = visitedCountries.includes(id);
        d3.select(this)
          .transition()
          .duration(150)
          .attr("fill", isVisited ? "#10b981" : "#1e293b")
          .attr("stroke", isVisited ? "#34d399" : "#334155")
          .attr("stroke-width", isVisited ? 1 : 0.5);

        tooltip.style("opacity", 0);
      })
      .on("click", function (_: MouseEvent, d: CountryFeature) {
        const id = getId(d);
        const name = d.properties?.name || "Unknown";
        onToggleCountry(id, name);
      });
  }, [visitedCountries, onToggleCountry]);

  useEffect(() => {
    fetch(WORLD_ATLAS_URL)
      .then((res) => res.json())
      .then((data) => {
        worldDataRef.current = data;
        render();
      });
  }, [render]);

  useEffect(() => {
    render();
  }, [render]);

  useEffect(() => {
    const handleResize = () => render();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [render]);

  return (
    <div className="relative w-full h-full">
      <svg
        ref={svgRef}
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      />
      <div
        ref={tooltipRef}
        className="fixed z-50 pointer-events-none opacity-0 transition-opacity duration-150 bg-gray-900/95 backdrop-blur-sm border border-gray-700 rounded-lg px-3 py-2 shadow-xl"
      />
    </div>
  );
}
