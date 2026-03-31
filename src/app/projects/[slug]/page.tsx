"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import TechRadarChart from "@/components/chart/TechRadarChart";
import { use } from "react";

export default function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen pt-[80px] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            프로젝트를 찾을 수 없습니다
          </h1>
          <button
            onClick={() => router.push("/")}
            className="text-accent hover:text-accent-light transition-colors"
          >
            홈으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  const categoryLabel = {
    web: "Web",
    app: "App",
    hybrid: "Hybrid",
    data: "Data Visualization",
  }[project.category];

  return (
    <div className="min-h-screen pt-[80px] pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* 뒤로가기 */}
        <motion.button
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-sm text-muted hover:text-accent-light transition-colors mb-8"
        >
          &larr; 지도로 돌아가기
        </motion.button>

        {/* 헤더 */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent-light border border-accent/20">
              {categoryLabel}
            </span>
            <span className="text-xs text-muted">{project.period}</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {project.title}
          </h1>
          <p className="text-muted">
            {project.company} &middot; {project.location.name}
          </p>
        </motion.div>

        {/* 설명 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10"
        >
          <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className="w-1 h-5 bg-accent rounded-full" />
            프로젝트 소개
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            {project.description}
          </p>
        </motion.section>

        {/* 성과 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-10"
        >
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-success rounded-full" />
            주요 성과
          </h2>
          <div className="space-y-3">
            {project.achievements.map((achievement, i) => (
              <motion.div
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg bg-surface border border-border"
              >
                <span className="text-success font-bold text-sm mt-0.5">
                  &#10003;
                </span>
                <span className="text-sm text-foreground">{achievement}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 역할 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-10"
        >
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-accent-light rounded-full" />
            담당 역할
          </h2>
          <div className="space-y-2">
            {project.roles.map((role, i) => (
              <motion.div
                key={i}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.4 + i * 0.08 }}
                className="flex items-start gap-3 text-sm text-muted"
              >
                <span className="text-accent mt-0.5">&bull;</span>
                <span>{role}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 기술 스택 - 차트 + 태그 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-10"
        >
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-naver rounded-full" />
            기술 스택
          </h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.05 }}
                className="px-3 py-1.5 text-sm rounded-lg bg-surface-light text-accent-light border border-border hover:border-accent/50 transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
          <TechRadarChart techStack={project.techStack} />
        </motion.section>

        {/* 회고 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-10"
        >
          <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className="w-1 h-5 bg-accent rounded-full" />
            회고
          </h2>
          <div className="p-5 rounded-xl bg-surface border border-border italic">
            <p className="text-sm text-muted leading-relaxed">
              &ldquo;{project.retrospective}&rdquo;
            </p>
          </div>
        </motion.section>

        {/* 하단 네비게이션 */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex justify-between items-center pt-8 border-t border-border"
        >
          {(() => {
            const currentIndex = projects.findIndex(
              (p) => p.slug === project.slug
            );
            const prev = projects[currentIndex - 1];
            const next = projects[currentIndex + 1];
            return (
              <>
                {prev ? (
                  <button
                    onClick={() => router.push(`/projects/${prev.slug}`)}
                    className="text-left group"
                  >
                    <span className="text-xs text-muted">&larr; 이전</span>
                    <p className="text-sm text-foreground group-hover:text-accent-light transition-colors">
                      {prev.title}
                    </p>
                  </button>
                ) : (
                  <div />
                )}
                {next ? (
                  <button
                    onClick={() => router.push(`/projects/${next.slug}`)}
                    className="text-right group"
                  >
                    <span className="text-xs text-muted">다음 &rarr;</span>
                    <p className="text-sm text-foreground group-hover:text-accent-light transition-colors">
                      {next.title}
                    </p>
                  </button>
                ) : (
                  <div />
                )}
              </>
            );
          })()}
        </motion.div>
      </div>
    </div>
  );
}
