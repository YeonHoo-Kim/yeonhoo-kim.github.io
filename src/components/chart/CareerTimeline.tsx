"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import type { Career, Project } from "@/data/projects";

interface CareerTimelineProps {
  careers: Career[];
  projects: Project[];
}

export default function CareerTimeline({
  careers,
  projects,
}: CareerTimelineProps) {
  const router = useRouter();

  // 회사별 프로젝트 그룹핑
  const getCompanyProjects = (company: string) =>
    projects
      .filter((p) => p.company === company || (company === "롯데렌탈" && p.company === "개인 프로젝트"))
      .sort(
        (a, b) =>
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
      );

  return (
    <div className="relative">
      {/* 세로 타임라인 라인 */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

      <div className="space-y-12">
        {careers.map((career, careerIndex) => {
          const companyProjects = getCompanyProjects(career.company);
          return (
            <motion.div
              key={career.company}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: careerIndex * 0.2 }}
              className="relative pl-16"
            >
              {/* 타임라인 도트 */}
              <div className="absolute left-4 top-1 w-5 h-5 rounded-full bg-accent border-4 border-background z-10" />

              {/* 회사 헤더 */}
              <div className="mb-4">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <h3 className="text-lg font-bold text-foreground">
                    {career.company}
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-surface-light text-muted border border-border">
                    {career.type}
                  </span>
                </div>
                <p className="text-sm text-accent-light mt-1">
                  {career.team} / {career.position} / {career.role}
                </p>
                <p className="text-xs text-muted mt-1">{career.period}</p>
              </div>

              {/* 프로젝트 리스트 */}
              <div className="space-y-2">
                {companyProjects.map((project, i) => (
                  <motion.button
                    key={project.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: careerIndex * 0.2 + i * 0.05,
                    }}
                    whileHover={{ x: 4 }}
                    onClick={() => router.push(`/projects/${project.slug}`)}
                    className="w-full text-left flex items-center gap-3 p-3 rounded-lg bg-surface border border-border hover:border-accent/30 transition-all group"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent/50 group-hover:bg-accent transition-colors shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-foreground group-hover:text-accent-light transition-colors truncate block">
                        {project.title}
                      </span>
                      <span className="text-xs text-muted">{project.period}</span>
                    </div>
                    <span className="text-xs text-muted group-hover:text-accent transition-colors shrink-0">
                      &rarr;
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
