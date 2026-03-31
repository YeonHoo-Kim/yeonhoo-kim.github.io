"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/data/projects";

interface SkillBarChartProps {
  skills: Skill[];
}

export default function SkillBarChart({ skills }: SkillBarChartProps) {
  const grouped = {
    language: skills.filter((s) => s.category === "language"),
    framework: skills.filter((s) => s.category === "framework"),
    tool: skills.filter((s) => s.category === "tool"),
  };

  const categoryLabels = {
    language: "Languages",
    framework: "Frameworks",
    tool: "Tools & Libraries",
  };

  return (
    <div className="space-y-8">
      {(Object.entries(grouped) as [keyof typeof grouped, Skill[]][]).map(
        ([category, items]) => (
          <div key={category}>
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">
              {categoryLabels[category]}
            </h3>
            <div className="space-y-3">
              {items
                .sort((a, b) => b.level - a.level)
                .map((skill, i) => (
                  <div key={skill.name} className="flex items-center gap-4">
                    <span className="w-28 text-sm text-foreground font-medium shrink-0">
                      {skill.name}
                    </span>
                    <div className="flex-1 h-6 bg-surface-light rounded-full overflow-hidden border border-border">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{
                          duration: 0.8,
                          delay: i * 0.1,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full relative"
                        style={{ backgroundColor: skill.color }}
                      >
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-white drop-shadow-md">
                          {skill.level}
                        </span>
                      </motion.div>
                    </div>
                    <span className="text-xs text-muted w-16 text-right shrink-0">
                      {skill.yearsUsed}년 사용
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
