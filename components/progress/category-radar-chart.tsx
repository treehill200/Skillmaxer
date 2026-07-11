"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import type { CategoryId, CategoryStats } from "@/types";
import { CATEGORIES } from "@/data/categories";

export function CategoryRadarChart({
  categoryStats,
  height = 300,
}: {
  categoryStats: Record<CategoryId, CategoryStats>;
  height?: number;
}) {
  const data = CATEGORIES.map((c) => ({
    category: c.shortName,
    level: Number(categoryStats[c.id]?.averageLevel.toFixed(2) ?? 1),
  }));

  return (
    <div style={{ height }} className="w-full" role="img" aria-label="Average level per category radar chart">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="var(--border)" />
          <PolarAngleAxis
            dataKey="category"
            tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          />
          <PolarRadiusAxis
            domain={[0, 10]}
            tickCount={6}
            tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              color: "var(--popover-foreground)",
              fontSize: 13,
            }}
            formatter={(value) => [`Level ${value}`, "Average"]}
          />
          <Radar
            dataKey="level"
            stroke="var(--chart-1)"
            fill="var(--chart-1)"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
