"use client";

import { useState, useEffect } from "react";
import { skills as allSkills } from "@/data/projects";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface TechRadarChartProps {
  techStack: string[];
}

export default function TechRadarChart({ techStack }: TechRadarChartProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // 프로젝트에서 사용한 기술 스택과 전체 스킬 데이터 매칭
  const chartData = techStack.map((tech) => {
    const skill = allSkills.find(
      (s) => s.name.toLowerCase() === tech.toLowerCase()
    );
    return {
      name: tech,
      level: skill?.level || 60,
      fullMark: 100,
    };
  });

  if (chartData.length < 3) return null;

  if (!mounted) {
    return (
      <div className="w-full h-[300px] bg-surface rounded-xl border border-border p-4 flex items-center justify-center">
        <span className="text-sm text-muted">차트 로딩 중...</span>
      </div>
    );
  }

  return (
    <div className="w-full bg-surface rounded-xl border border-border p-4">
      <div style={{ width: "100%", height: 280 }}>
        <ResponsiveContainer width="100%" height={280} minWidth={300} minHeight={280}>
          <RadarChart data={chartData} cx="50%" cy="50%" outerRadius="70%">
            <PolarGrid stroke="#3f3f46" />
            <PolarAngleAxis
              dataKey="name"
              tick={{ fill: "#a1a1aa", fontSize: 12 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: "#71717a", fontSize: 10 }}
              axisLine={false}
            />
            <Radar
              name="숙련도"
              dataKey="level"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Tooltip
              contentStyle={{
                background: "#18181b",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
                color: "#e4e4e7",
                fontSize: "13px",
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
