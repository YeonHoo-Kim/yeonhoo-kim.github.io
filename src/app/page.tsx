"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NaverMap from "@/components/map/NaverMap";
import ArrowIcon from "@/components/common/ArrowIcon";
import { profile } from "@/data/projects";

export default function Home() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative w-full h-screen pt-[60px]">
      {/* 좌측 오버레이 패널 */}
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute top-[80px] left-6 z-10 w-[320px] bg-surface/90 backdrop-blur-md rounded-2xl border border-border shadow-2xl overflow-hidden"
      >
        {/* 헤더 (항상 보임, 클릭으로 토글) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-start justify-between p-5 pb-4 cursor-pointer hover:bg-surface-light/30 transition-colors"
        >
          <div className="text-left">
            <h1 className="text-xl font-bold text-foreground">{profile.name}</h1>
            <p className="text-sm text-accent-light mt-1">{profile.title}</p>
          </div>
          <motion.span
            animate={{ rotate: isOpen ? 0 : 180 }}
            transition={{ duration: 0.3 }}
            className="text-muted shrink-0 ml-3"
          >
            <ArrowIcon direction="up" size={14} />
          </motion.span>
        </button>

        {/* 접히는 내용 */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5">
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {profile.summary}
                </p>
                <div className="space-y-2 text-xs text-muted">
                  <div className="flex items-center gap-2">
                    <span className="text-accent">EXP</span>
                    <span>총 경력 {profile.totalExperience}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-accent">EDU</span>
                    <span>{profile.education}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-accent">LOC</span>
                    <span>서울, 대한민국</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-border">
                  <p className="text-xs text-muted mb-3">
                    지도의 마커를 <span className="text-accent-light">hover</span>하면 프로젝트 정보를,{" "}
                    <span className="text-accent-light">클릭</span>하면 상세 페이지로 이동합니다.
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
                    <span className="text-xs text-muted">13개 프로젝트</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 네이버 지도 */}
      <NaverMap />
    </div>
  );
}
