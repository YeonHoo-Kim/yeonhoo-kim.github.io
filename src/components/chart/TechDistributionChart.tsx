"use client";

import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { Project } from "@/data/projects";

interface TechDistributionChartProps {
  projects: Project[];
}

export default function TechDistributionChart({
  projects,
}: TechDistributionChartProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // 기술별 사용 횟수 집계
  const techCount: Record<string, number> = {};
  projects.forEach((p) => {
    p.techStack.forEach((tech) => {
      techCount[tech] = (techCount[tech] || 0) + 1;
    });
  });

  const chartData = Object.entries(techCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 12)
    .map(([name, count]) => ({ name, count }));

  const colors = [
    "#3b82f6", "#60a5fa", "#22c55e", "#03C75A",
    "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899",
    "#06b6d4", "#f97316", "#14b8a6", "#a855f7",
  ];

  if (!mounted) {
    return (
      <div className="w-full h-[350px] bg-surface rounded-xl border border-border p-4 flex items-center justify-center">
        <span className="text-sm text-muted">차트 로딩 중...</span>
      </div>
    );
  }

  return (
    <div className="w-full bg-surface rounded-xl border border-border p-4">
      <p className="text-xs text-muted mb-3">프로젝트별 기술 사용 빈도</p>
      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer width="100%" height={320} minWidth={300} minHeight={320}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: "#71717a", fontSize: 12 }}
              axisLine={{ stroke: "#3f3f46" }}
            />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fill: "#a1a1aa", fontSize: 12 }}
              axisLine={false}
              width={110}
            />
            <Tooltip
              contentStyle={{
                background: "#18181b",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
                color: "#e4e4e7",
                fontSize: "13px",
              }}
              formatter={(value) => [`${value}개 프로젝트`, "사용 횟수"]}
            />
            <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={18}>
              {chartData.map((_, index) => (
                <Cell key={index} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
