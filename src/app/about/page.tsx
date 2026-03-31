"use client";

import { motion } from "framer-motion";
import { profile, skills, careers, projects } from "@/data/projects";
import SkillBarChart from "@/components/chart/SkillBarChart";
import CareerTimeline from "@/components/chart/CareerTimeline";
import TechDistributionChart from "@/components/chart/TechDistributionChart";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-[80px] pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* 프로필 헤더 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {profile.name}
          </h1>
          <p className="text-xl text-accent-light mb-4">{profile.title}</p>
          <p className="text-muted max-w-2xl leading-relaxed">
            {profile.summary} 현대자동차 셔클과 같은 모빌리티 서비스의
            실시간 관제 시스템, 맵 기반 데이터 시각화, 인터랙티브 웹 UI
            개발에 강점을 가지고 있습니다.
          </p>

          <div className="flex flex-wrap gap-4 mt-6">
            <a
              href={`mailto:${profile.email}`}
              className="px-4 py-2 text-sm rounded-lg bg-accent text-white hover:bg-accent-light transition-colors"
            >
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm rounded-lg bg-surface border border-border text-foreground hover:border-accent/50 transition-colors"
            >
              GitHub
            </a>
          </div>
        </motion.section>

        {/* 경력 타임라인 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-1.5 h-7 bg-accent rounded-full" />
            Career Timeline
          </h2>
          <CareerTimeline careers={careers} projects={projects} />
        </motion.section>

        {/* 스킬 차트 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-1.5 h-7 bg-success rounded-full" />
            Technical Skills
          </h2>
          <SkillBarChart skills={skills} />
        </motion.section>

        {/* 기술 분포 차트 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-1.5 h-7 bg-naver rounded-full" />
            Tech Distribution
          </h2>
          <TechDistributionChart projects={projects} />
        </motion.section>

        {/* 핵심 역량 키워드 */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-1.5 h-7 bg-accent-light rounded-full" />
            Key Competencies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: "MAP",
                title: "Map & Geospatial",
                description:
                  "네이버지도 SDK 활용 충전소 위치 시각화, 마커 클러스터링 등 지도 기반 서비스 개발 경험",
                color: "naver",
              },
              {
                icon: "CHART",
                title: "Data Visualization",
                description:
                  "Chart.js, Canvas API 활용 전기차 배터리/투자전략 데이터 시각화 및 그래프 구현 경험",
                color: "accent",
              },
              {
                icon: "ANIM",
                title: "Animation & Interaction",
                description:
                  "Canvas 애니메이션, SSE 실시간 데이터, 인터랙티브 UI 등 다양한 웹 인터랙션 개발 경험",
                color: "accent-light",
              },
            ].map((comp, i) => (
              <motion.div
                key={comp.title}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-xl bg-surface border border-border hover:border-accent/30 transition-all"
              >
                <span
                  className={`inline-block px-2 py-1 text-xs font-mono font-bold rounded mb-3 bg-${comp.color}/10 text-${comp.color}`}
                >
                  {comp.icon}
                </span>
                <h3 className="font-semibold text-foreground mb-2">
                  {comp.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {comp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
