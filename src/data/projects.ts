export interface Project {
  slug: string;
  title: string;
  company: string;
  companyLogo?: string; // /icons/{slug}.png - 이 경로의 파일을 교체하면 아이콘이 변경됩니다
  period: string;
  startDate: string; // YYYY-MM format for sorting
  endDate: string;
  location: {
    name: string;
    lat: number;
    lng: number;
  };
  summary: string;
  description: string;
  achievements: string[];
  roles: string[];
  techStack: string[];
  retrospective: string;
  category: "web" | "app" | "hybrid" | "data";
  highlight?: boolean; // 주요 프로젝트 여부
}

export const projects: Project[] = [
  {
    slug: "chabangjung-web",
    title: "차방정(차량방문정비) WEB",
    company: "롯데렌탈",
    companyLogo: "/icons/chabangjung-web.png", // ← 이 파일을 교체하세요
    period: "2025.01 - 현재",
    startDate: "2025-01",
    endDate: "2026-03",
    location: { name: "서울", lat: 37.5043959, lng: 127.0534088 },
    summary: "Next.js 기반 차량 방문정비 서비스 웹 프론트엔드 개발 및 성능 최적화",
    description:
      "롯데렌탈의 차량방문정비 서비스 '차방정'의 웹 프론트엔드를 담당하며, Next.js 15→16 마이그레이션, React Compiler 도입, 번들 최적화 등 다양한 성능 개선 작업을 수행했습니다. Jenkins CI/CD 파이프라인 구축으로 배포 자동화를 실현하고, Adobe Analytics를 활용한 데이터 기반 의사결정 환경을 구축했습니다.",
    achievements: [
      "Font Loading 시간 88% 감소 (ttf → woff2 → dynamic-subset)",
      "React Compiler 도입으로 INP 81% 감소 (4,157ms → 774ms)",
      "Dynamic Import로 Initial JS Bundle 74% 감소 (71KB → 39KB)",
      "Bundle Analyzer 활용 lottie.js 용량 70% 축소 (149KB → 45KB)",
    ],
    roles: [
      "Next.js 15→16 마이그레이션 및 React Compiler, Turbopack 도입",
      "Zustand / Tanstack Query 활용 상태 관리 구현",
      "Jest, MSW 활용 컴포넌트 단위 테스트 및 API Mocking 환경 구성",
      "Jenkins CI/CD 파이프라인 구축 및 운영",
      "네이버페이 결제수단 고도화",
      "Adobe Analytics, Target 활용 웹 행동 데이터 수집 설계",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Zustand",
      "Tanstack Query",
      "Jest",
      "MSW",
      "Jenkins",
      "Adobe Analytics",
    ],
    retrospective:
      "성능 최적화의 재미를 깨달은 프로젝트. 수치로 증명 가능한 개선이 가장 설득력 있다는 것을 배웠다.",
    category: "web",
    highlight: true,
  },
  {
    slug: "ai-chatbot-lora",
    title: "업무 어시스턴트 AI챗봇 (Lora)",
    company: "롯데렌탈",
    companyLogo: "/icons/ai-chatbot-lora.png",
    period: "2024.10",
    startDate: "2024-10",
    endDate: "2024-10",
    location: { name: "서울", lat: 37.5139, lng: 127.1056 },
    summary: "사내 업무 매뉴얼 탐색을 위한 AI 기반 챗봇 웹 서비스",
    description:
      "기존 게시판 검색 방식의 한계를 해결하기 위해 AI 챗봇 기반 업무 매뉴얼 탐색 서비스를 구현했습니다. Markdown 형식 답변 렌더링과 관련 게시글 연동 기능을 React 기반으로 개발했습니다.",
    achievements: [
      "기존 게시판 검색 대비 업무 매뉴얼 탐색 시간 약 70% 단축 (사용자 설문 기반)",
    ],
    roles: [
      "채팅(질문/답변) 및 관련 게시글 제공 기능 구현",
      "react-markdown 라이브러리 활용 Markdown 답변 렌더링",
      "Vite 빌드 툴 활용 정적 호스팅 환경 구축",
    ],
    techStack: ["React", "Vite", "react-markdown", "TypeScript"],
    retrospective:
      "AI와 프론트엔드의 만남. 사용자 경험이 곧 기술의 가치라는 것을 체감했다.",
    category: "web",
  },
  {
    slug: "chabangjung-app",
    title: "차방정 방문정비 서비스 APP",
    company: "롯데렌탈",
    companyLogo: "/icons/chabangjung-app.png",
    period: "2024.05 - 2024.12",
    startDate: "2024-05",
    endDate: "2024-12",
    location: { name: "서울", lat: 37.5139, lng: 127.0996 },
    summary: "React Native 기반 차량 방문정비 크로스플랫폼 앱 개발",
    description:
      "차방정 서비스를 모바일 앱으로 확장하여 React Native 기반 크로스플랫폼 하이브리드 앱을 개발했습니다. 웹뷰 기반 소셜 로그인, 모바일 결제 연동, Deferred Deeplink 등을 구현했습니다.",
    achievements: [
      "React Native 기반 크로스플랫폼 개발로 개발 기간 40% 단축",
      "Deferred Deeplink 구현으로 마케팅 전환율 개선",
    ],
    roles: [
      "React Native 기반 차량 방문정비 서비스 앱 개발",
      "Zustand / Tanstack Query 활용 상태 관리",
      "웹뷰 기반 소셜 로그인 및 KG이니시스 모바일 결제 구현",
      "Firebase Analytics, Crashlytics 로깅 구축",
      "Appsflyer OneLink 활용 Deferred Deeplink 구현",
    ],
    techStack: [
      "React Native",
      "TypeScript",
      "Zustand",
      "Tanstack Query",
      "Firebase",
      "Appsflyer",
    ],
    retrospective:
      "웹 개발자가 앱까지 확장할 수 있다는 가능성을 증명한 프로젝트.",
    category: "app",
  },
  {
    slug: "chungjeonchenji",
    title: "충전천지 - 전기차 충전소 앱",
    company: "개인 프로젝트",
    companyLogo: "/icons/chungjeonchenji.png",
    period: "2024.01 - 2024.04",
    startDate: "2024-01",
    endDate: "2024-04",
    location: { name: "서울", lat: 37.5665, lng: 126.978 },
    summary: "네이버지도 기반 전기차 충전소 검색 및 안내 앱",
    description:
      "React Native와 네이버지도 SDK를 활용하여 전기차 충전소 위치를 지도 위에 시각화하고 검색·안내하는 모바일 앱을 개발했습니다. 현재 iOS App Store에서 확인 가능합니다.",
    achievements: [
      "네이버지도 SDK 활용 충전소 위치 시각화 및 마커 클러스터링 구현",
      "iOS App Store 출시 완료",
    ],
    roles: [
      "React Native 기반 크로스플랫폼 앱 풀스택 개발",
      "네이버지도 SDK 연동 및 마커/클러스터 구현",
      "충전소 API 연동 및 데이터 처리",
    ],
    techStack: ["React Native", "TypeScript", "Naver Maps SDK"],
    retrospective:
      "지도 기반 서비스의 UX를 직접 설계하고 구현한 경험. 모빌리티 도메인에 대한 관심의 시작점.",
    category: "app",
    highlight: true,
  },
  {
    slug: "vietnam-rental",
    title: "베트남 기사포함렌터카",
    company: "롯데렌탈",
    companyLogo: "/icons/vietnam-rental.png",
    period: "2024.04",
    startDate: "2024-04",
    endDate: "2024-04",
    location: { name: "호치민, 베트남", lat: 10.8231, lng: 106.6297 },
    summary: "Vue 3 기반 베트남 현지 기사포함렌터카 웹/앱 서비스",
    description:
      "베트남 현지 서비스를 위한 기사포함 렌터카 웹/앱 서비스를 Vue 3 Composition API 기반으로 구현했습니다. 기존 JSP/Spring SSR 방식을 SPA 구조로 전환하여 페이지 전환 속도를 크게 개선했습니다.",
    achievements: [
      "Vue 3 도입으로 UI 개발 생산성 약 30% 향상 (jQuery 대비)",
      "JSP/Spring SSR → SPA 전환으로 페이지 전환 속도 약 60% 개선",
    ],
    roles: [
      "Vue 3 Composition API 활용 상태관리 구조 설계",
      "모바일 웹/웹뷰 반응형 페이지 구현",
      "KCB 휴대폰 본인인증, KG이니시스 모바일 결제 구현",
    ],
    techStack: ["Vue 3", "JavaScript", "JSP", "Spring"],
    retrospective:
      "글로벌 서비스 개발을 경험하며 다국어, 현지화의 중요성을 체감했다.",
    category: "web",
  },
  {
    slug: "korail-talk",
    title: "코레일톡 앱 내 롯데렌터카 예약 서비스",
    company: "롯데렌탈",
    companyLogo: "/icons/korail-talk.png",
    period: "2024.02 - 2024.03",
    startDate: "2024-02",
    endDate: "2024-03",
    location: { name: "서울", lat: 37.5546, lng: 126.9706 },
    summary: "코레일톡 앱 내 렌터카 예약 서비스 웹뷰 개발",
    description:
      "코레일톡 앱 내에서 롯데렌터카 차량 예약 서비스를 제공하기 위한 웹뷰 페이지를 개발했습니다. Vanilla JS/jQuery 환경에서 SPA 방식 화면 전환과 상태관리를 직접 구현했습니다.",
    achievements: [
      "기존 전화 예약 방식을 온라인 예약 시스템으로 전환, 서비스 접근성 개선",
    ],
    roles: [
      "모바일 웹/웹뷰 반응형 페이지 구현",
      "Vanilla JS, jQuery 환경 상태관리 시스템 구현",
      "브라우저 history API 활용 SPA 화면 전환 구현",
    ],
    techStack: ["jQuery", "JavaScript", "JSP", "Spring"],
    retrospective:
      "프레임워크 없이도 SPA를 만들 수 있다는 것을 증명한 프로젝트. 기본기의 중요성을 다시 느꼈다.",
    category: "web",
  },
  {
    slug: "lotterentalcare",
    title: "롯데렌터카 차량 방문 정비 서비스",
    company: "롯데렌탈",
    companyLogo: "/icons/lotterentalcare.png",
    period: "2023.06 - 2023.12",
    startDate: "2023-06",
    endDate: "2023-12",
    location: { name: "서울", lat: 37.5139, lng: 127.1016 },
    summary: "차량 방문 정비 서비스 프론트엔드 운영 환경 마이그레이션",
    description:
      "CRA 환경 React 프로젝트를 인수인계 받아 Webpack → Vite 마이그레이션, npm → pnpm 전환 등 개발 환경을 대폭 개선했습니다.",
    achievements: [
      "빌드 속도 개선: Webpack → Vite (20초 → 2초)",
      "npm → pnpm 전환으로 유령의존성 해결",
    ],
    roles: [
      "CRA 프로젝트 인수인계 및 운영 환경 마이그레이션",
      "Vite 빌드 툴 마이그레이션",
      "pnpm 패키지 매니저 전환",
      "Storybook 적용으로 UI 컴포넌트 문서화 구축",
    ],
    techStack: ["React", "Vite", "pnpm", "Storybook"],
    retrospective:
      "DX(Developer Experience) 개선이 팀 전체의 생산성을 끌어올린다는 것을 경험했다.",
    category: "web",
  },
  {
    slug: "greencar-ev",
    title: "그린카 세차클링 전기차 데이터 시각화",
    company: "롯데렌탈",
    companyLogo: "/icons/greencar-ev.png",
    period: "2023.04 - 2023.05",
    startDate: "2023-04",
    endDate: "2023-05",
    location: { name: "서울", lat: 37.5139, lng: 127.1036 },
    summary: "Chart.js 활용 전기차 배터리 데이터 시각화 및 애니메이션",
    description:
      "전기차 사용 고객을 위한 배터리 상태 정보 시각화 기능을 Chart.js와 Canvas API로 구현했습니다. Doughnut, Line, Stacked 등 다양한 그래프와 배터리 상태 애니메이션을 개발했습니다.",
    achievements: [
      "전기차 배터리 상태 정보 시각화 기능 구현",
    ],
    roles: [
      "Chart.js 활용 doughnut, line, stacked 그래프 시각화",
      "Canvas 요소 및 Vanilla JS 활용 배터리 상태 애니메이션 구현",
    ],
    techStack: ["JavaScript", "Chart.js", "Canvas API"],
    retrospective:
      "데이터 시각화가 사용자 경험에 얼마나 큰 영향을 미치는지 체감한 프로젝트.",
    category: "data",
    highlight: true,
  },
  {
    slug: "sinchajang-ev",
    title: "신차장 멤버십 전기차 데이터 시각화",
    company: "롯데렌탈",
    companyLogo: "/icons/sinchajang-ev.png",
    period: "2022.09 - 2022.12",
    startDate: "2022-09",
    endDate: "2022-12",
    location: { name: "서울", lat: 37.5139, lng: 127.1046 },
    summary: "전기차 데이터 시각화 서비스 프론트엔드 개발",
    description:
      "신차장 멤버십 서비스 내 전기차 관련 데이터를 시각화하는 프론트엔드를 개발했습니다.",
    achievements: ["전기차 데이터 시각화 서비스 구현"],
    roles: ["전기차 데이터 시각화 프론트엔드 개발"],
    techStack: ["React", "Chart.js"],
    retrospective: "데이터 시각화 역량을 확장한 프로젝트.",
    category: "data",
  },
  {
    slug: "smart-pos",
    title: "T-cafe 스마트 POS",
    company: "티맥스커머스",
    companyLogo: "/icons/smart-pos.png",
    period: "2021.07 - 2021.12",
    startDate: "2021-07",
    endDate: "2021-12",
    location: { name: "성남", lat: 37.4201, lng: 127.1265 },
    summary: "SSE 활용 실시간 원격 주문 시스템 구축",
    description:
      "T-cafe 스마트 POS 시스템에서 Server Side Event와 EventSource WebAPI를 활용한 실시간 원격 주문 목록 조회 기능을 구현하고, Electron으로 Windows 데스크탑 앱을 개발했습니다.",
    achievements: [
      "Server Side Event 활용 실시간 원격 주문 시스템 구축",
    ],
    roles: [
      "React와 MobX 활용 전역 상태관리 및 화면 구현",
      "SSE + EventSource WebAPI 실시간 주문 목록 조회",
      "Electron 활용 Windows 데스크탑 앱 구현",
    ],
    techStack: ["React", "MobX", "Electron", "Server Side Event"],
    retrospective:
      "실시간 데이터 처리의 매력을 느낀 프로젝트. SSE의 간결함에 감탄했다.",
    category: "web",
  },
  {
    slug: "robo-advisor",
    title: "로보어드바이저",
    company: "티맥스커머스",
    companyLogo: "/icons/robo-advisor.png",
    period: "2022.01",
    startDate: "2022-01",
    endDate: "2022-01",
    location: { name: "성남", lat: 37.4201, lng: 127.1285 },
    summary: "Chart.js 활용 주식 투자전략 시뮬레이션 데이터 시각화",
    description:
      "주식 과거 데이터를 기반으로 투자전략을 시뮬레이션하는 로보어드바이저 서비스의 결과 데이터 시각화 페이지를 구현했습니다.",
    achievements: [
      "주식 과거 데이터 기반 투자전략 시뮬레이션 서비스 구현",
    ],
    roles: [
      "로보어드바이저 결과 데이터 시각화 페이지 구현",
      "Chart.js 활용 pie, line, stacked 그래프 시각화",
    ],
    techStack: ["Vue.js", "Chart.js"],
    retrospective:
      "데이터 시각화를 통해 복잡한 금융 데이터를 직관적으로 전달하는 법을 배웠다.",
    category: "data",
  },
  {
    slug: "busan-city",
    title: "부산시청 업무 시스템 관리",
    company: "티맥스커머스",
    companyLogo: "/icons/busan-city.png",
    period: "2022.01 - 2022.02",
    startDate: "2022-01",
    endDate: "2022-02",
    location: { name: "부산", lat: 35.1796, lng: 129.0756 },
    summary: "공무원 업무시스템 관리 및 설문조사 웹앱 구축",
    description:
      "부산시 공무원 업무시스템 관리 및 설문조사 웹앱을 구축했습니다. react-virtualized를 활용한 대용량 데이터 렌더링 최적화와 Material-UI datagrid 기반 관리 페이지를 구현했습니다.",
    achievements: ["부산시 공무원 업무시스템 관리 및 설문조사 웹앱 구축"],
    roles: [
      "설문조사 서비스, 공통코드관리, 사용자관리, 문항관리 서비스 담당",
      "react-virtualized 활용 대용량 데이터 렌더링 최적화",
      "Material-UI datagrid 관리 페이지 구현",
    ],
    techStack: ["React", "MobX", "react-virtualized", "Material-UI"],
    retrospective:
      "대용량 데이터를 다루는 가상화 기법을 배우고, 공공 프로젝트의 안정성 요구사항을 경험했다.",
    category: "web",
  },
  {
    slug: "tmax-smartpos",
    title: "스마트 POS 프로젝트",
    company: "티맥스커머스",
    companyLogo: "/icons/tmax-smartpos.png",
    period: "2022.03 - 2022.06",
    startDate: "2022-03",
    endDate: "2022-06",
    location: { name: "성남", lat: 37.4201, lng: 127.1275 },
    summary: "스마트오더 기능 추가 및 React Native POS 앱 개발",
    description:
      "스마트오더, 접수내역, 알림, 로그인/PASS인증, 개점/마감 서비스를 구현했습니다. Firebase Cloud Message를 활용한 실시간 알림 서비스도 개발했습니다.",
    achievements: ["스마트오더 기능 추가로 점주 매출 및 운영 편의성 향상"],
    roles: [
      "스마트오더, 접수내역, 알림, 로그인/PASS인증, 개점/마감 구현",
      "React Native + MobX 전역 상태관리",
      "Firebase Cloud Message 활용 알림 서비스 구현",
    ],
    techStack: ["React Native", "MobX", "Firebase Cloud Messaging"],
    retrospective:
      "POS 시스템이라는 특수한 도메인에서 UX를 고민한 경험.",
    category: "app",
  },
];

// 회사별 경력 정보
export interface Career {
  company: string;
  role: string;
  team: string;
  position: string;
  period: string;
  startDate: string;
  endDate: string;
  type: string;
}

export const careers: Career[] = [
  {
    company: "롯데렌탈",
    role: "Front-end Engineer",
    team: "IT부문 CX개발2팀",
    position: "대리",
    period: "2022.08 - 현재",
    startDate: "2022-08",
    endDate: "2026-03",
    type: "정규직",
  },
  {
    company: "티맥스커머스",
    role: "Front-end Engineer",
    team: "CM2실 CM2-1팀",
    position: "연구원",
    period: "2021.01 - 2022.08",
    startDate: "2021-01",
    endDate: "2022-08",
    type: "정규직",
  },
];

// 기술 스택 숙련도 (차트용)
export interface Skill {
  name: string;
  category: "language" | "framework" | "tool" | "etc";
  level: number; // 1-100
  yearsUsed: number;
  color: string;
}

export const skills: Skill[] = [
  { name: "TypeScript", category: "language", level: 90, yearsUsed: 4, color: "#3178C6" },
  { name: "JavaScript", category: "language", level: 95, yearsUsed: 5, color: "#F7DF1E" },
  { name: "React", category: "framework", level: 92, yearsUsed: 5, color: "#61DAFB" },
  { name: "Next.js", category: "framework", level: 88, yearsUsed: 2, color: "#ffffff" },
  { name: "React Native", category: "framework", level: 80, yearsUsed: 3, color: "#61DAFB" },
  { name: "Vue.js", category: "framework", level: 70, yearsUsed: 1, color: "#4FC08D" },
  { name: "Zustand", category: "tool", level: 85, yearsUsed: 2, color: "#764ABC" },
  { name: "Tanstack Query", category: "tool", level: 85, yearsUsed: 2, color: "#FF4154" },
  { name: "Chart.js", category: "tool", level: 78, yearsUsed: 2, color: "#FF6384" },
  { name: "Naver Maps", category: "tool", level: 75, yearsUsed: 1, color: "#03C75A" },
  { name: "Jenkins", category: "tool", level: 72, yearsUsed: 1, color: "#D24939" },
  { name: "Tailwind", category: "tool", level: 82, yearsUsed: 2, color: "#06B6D4" },
  { name: "Vite", category: "tool", level: 80, yearsUsed: 2, color: "#646CFF" },
  { name: "Storybook", category: "tool", level: 70, yearsUsed: 1, color: "#FF4785" },
];

// 프로필 정보
export const profile = {
  name: "김연후",
  nameEn: "Yeon Hoo Kim",
  title: "Front-end Engineer",
  email: "kywho0915@naver.com",
  github: "https://github.com/Yeonhoo-Kim",
  education: "서강대학교 컴퓨터공학부 (GPA 3.56/4.5)",
  totalExperience: "5년 2개월+",
  summary:
    "",
};
