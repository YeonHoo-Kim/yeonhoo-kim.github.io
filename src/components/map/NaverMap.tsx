"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { projects, type Project } from "@/data/projects";

const NAVER_MAP_CLIENT_ID = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID || "";

// 지도 중심 좌표 (대한민국 중심)
const DEFAULT_CENTER = { lat: 37.5043959, lng: 127.0534088 };
const DEFAULT_ZOOM = 10;

export default function NaverMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<naver.maps.Map | null>(null);
  const markersRef = useRef<naver.maps.Marker[]>([]);
  const infoWindowRef = useRef<naver.maps.InfoWindow | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // 네이버 지도 스크립트 로드
  useEffect(() => {
    if (typeof window === "undefined") return;

    // 이미 로드된 경우
    if (window.naver?.maps) {
      setIsLoaded(true);
      return;
    }

    if (!NAVER_MAP_CLIENT_ID) {
      setError("NEXT_PUBLIC_NAVER_MAP_CLIENT_ID 환경변수를 설정해주세요.");
      // 데모 모드로 진행
      setIsLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${NAVER_MAP_CLIENT_ID}`;
    script.async = true;
    script.onload = () => setIsLoaded(true);
    script.onerror = () => {
      setError("네이버 지도 로드에 실패했습니다.");
      setIsLoaded(true);
    };
    document.head.appendChild(script);
  }, []);

  const createMarkerContent = useCallback((project: Project) => {
    const initial = project.title.charAt(0);
    return `
      <div class="custom-marker" data-slug="${project.slug}">
        <img
          src="${project.companyLogo}"
          alt="${project.title}"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        />
        <div class="marker-fallback" style="display:none;">${initial}</div>
      </div>
    `;
  }, []);

  const createInfoWindowContent = useCallback((project: Project) => {
    const techTags = project.techStack
      .slice(0, 5)
      .map((t) => `<span class="tech-tag">${t}</span>`)
      .join("");

    return `
      <div class="marker-tooltip">
        <h3>${project.title}</h3>
        <div class="company">${project.company}</div>
        <div class="period">${project.period}</div>
        <div class="summary">${project.summary}</div>
        <div class="tech-tags">${techTags}</div>
        <a class="view-detail" href="/projects/${project.slug}">
          자세히 보기 &rarr;
        </a>
      </div>
    `;
  }, []);

  // 지도 초기화
  useEffect(() => {
    if (!isLoaded || !mapRef.current) return;

    // 네이버 지도 API 없으면 데모 모드 렌더링
    if (!window.naver?.maps) {
      return;
    }

    const map = new naver.maps.Map(mapRef.current, {
      center: new naver.maps.LatLng(DEFAULT_CENTER.lat, DEFAULT_CENTER.lng),
      zoom: DEFAULT_ZOOM,
      mapTypeId: naver.maps.MapTypeId.NORMAL,
      zoomControl: true,
      zoomControlOptions: {
        position: naver.maps.Position.RIGHT_CENTER,
      },
      mapDataControl: false,
      scaleControl: false,
      logoControl: true,
      logoControlOptions: {
        position: naver.maps.Position.BOTTOM_LEFT,
      },
      // 다크 스타일링은 네이버 지도 자체 설정으로 제한적
    });

    mapInstanceRef.current = map;

    // 인포윈도우 (하나만 공유)
    const infoWindow = new naver.maps.InfoWindow({
      content: "",
      maxWidth: 340,
      borderWidth: 0,
      backgroundColor: "transparent",
      disableAnchor: true,
      pixelOffset: new naver.maps.Point(0, -10),
    });
    infoWindowRef.current = infoWindow;

    // 프로젝트별 마커 생성
    projects.forEach((project) => {
      const marker = new naver.maps.Marker({
        position: new naver.maps.LatLng(
          project.location.lat,
          project.location.lng
        ),
        map,
        icon: {
          content: createMarkerContent(project),
          size: new naver.maps.Size(48, 48),
          anchor: new naver.maps.Point(24, 24),
        },
        clickable: true,
      });

      // Hover → 인포윈도우
      naver.maps.Event.addListener(marker, "mouseover", () => {
        infoWindow.setContent(createInfoWindowContent(project));
        infoWindow.open(map, marker);
      });

      naver.maps.Event.addListener(marker, "mouseout", () => {
        infoWindow.close();
      });

      // Click → 상세 페이지 이동
      naver.maps.Event.addListener(marker, "click", () => {
        router.push(`/projects/${project.slug}`);
      });

      markersRef.current.push(marker);
    });

    return () => {
      markersRef.current.forEach((m) => m.setMap(null));
      markersRef.current = [];
    };
  }, [isLoaded, router, createMarkerContent, createInfoWindowContent]);

  return (
    <div className="relative w-full h-full">
      {/* 실제 지도 */}
      <div ref={mapRef} className="w-full h-full" />

      {/* API 키 없을 때 데모 모드 */}
      {error && (
        <DemoMap />
      )}

      {/* 로딩 상태 */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            <span className="text-sm text-muted">지도를 불러오는 중...</span>
          </div>
        </div>
      )}
    </div>
  );
}

// API 키 없을 때 보여줄 데모 지도
function DemoMap() {
  const router = useRouter();

  // 간단한 SVG 기반 한국 지도 + 마커
  return (
    <div className="absolute inset-0 bg-background flex flex-col items-center justify-center">
      <div className="relative w-full max-w-2xl mx-auto p-8">
        {/* 배경 그리드 */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10">
          <p className="text-center text-muted text-sm mb-8">
            <span className="text-accent">NEXT_PUBLIC_NAVER_MAP_CLIENT_ID</span>{" "}
            환경변수를 .env.local에 설정하면 네이버 지도가 표시됩니다.
          </p>

          {/* 프로젝트 카드 그리드 (데모 모드) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <button
                key={project.slug}
                onClick={() => router.push(`/projects/${project.slug}`)}
                className="text-left p-4 rounded-xl bg-surface border border-border hover:border-accent/50 transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-surface-light border-2 border-accent/50 flex items-center justify-center text-xs font-bold text-accent-light">
                    {project.title.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground group-hover:text-accent-light transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-muted">{project.company}</span>
                  </div>
                </div>
                <p className="text-xs text-muted">{project.period}</p>
                <p className="text-xs text-muted mt-1">{project.location.name}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
