import { useMemo } from "react";
import {
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Home,
  Loader2,
  Menu,
  MessageCircle,
  MoreHorizontal,
  MoreVertical,
  Search,
  Settings,
  Star,
  Tag as TagIcon,
  TrendingUp,
  Users,
} from "lucide-react";
import type {
  ComponentDemo,
  ComponentPreviewProps,
  NavCategory,
  TemplateMeta,
  ThemeId,
  UsageGuide,
} from "@/lib/types";

const defaultFrameworks: ThemeId[] = ["tailwind", "material", "vanilla"];

const buildCssSnippet = (id: string) =>
  `/* ${id} follows the Toss theming tokens from @COLOR.json */\n[data-component="${id}"] [data-preview-surface] {\n  border-radius: var(--radius-lg);\n  background: var(--surface-muted);\n  transition: var(--transition-base);\n}`;

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const tailwindCdn = `<script src="https://cdn.tailwindcss.com"></script>`;

const tailwindConfig = `tailwind.config = {\n  theme: {\n    extend: {\n      colors: {\n        brand: {\n          DEFAULT: "#0064FF",\n          primary: "#0064FF",\n          secondary: "#3182F6",\n          light: "#E8F3FF",\n        },\n        gray: {\n          50: "#F9FAFB",\n          100: "#F2F4F6",\n          200: "#E5E8EB",\n          300: "#B0B8C1",\n          400: "#8B95A1",\n          500: "#6B7684",\n          600: "#4E5968",\n          700: "#333D4B",\n          800: "#191F28",\n          900: "#191919",\n        },\n        success: "#16C784",\n        warning: "#FFA726",\n        error: "#EA3943",\n      },\n      borderRadius: {\n        md: "12px",\n        lg: "16px",\n      },\n      boxShadow: {\n        card: "0 24px 40px rgba(0,0,0,0.08)",\n      },\n    },\n  },\n};`;
const tailwindConfigScript = `<script>${tailwindConfig}</script>`;

const buildFullSnippet = (id: string, innerHtml: string) => {
  const indentedMarkup = innerHtml
    .split("\n")
    .map((line) => (line.length ? `      ${line}` : line))
    .join("\n");

  return `<!DOCTYPE html>\n<html lang="ko">\n  <head>\n    <meta charset="utf-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1" />\n    ${tailwindCdn}\n    ${tailwindConfigScript}\n    <style>\n      body {\n        font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n        background: #f2f4f6;\n        color: #191f28;\n        min-height: 100vh;\n        margin: 0;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        padding: 32px;\n      }\n      .uix-${id}-shell {\n        max-width: 560px;\n        width: 100%;\n      }\n    </style>\n  </head>\n  <body>\n    <div class="uix-${id}-shell">\n${indentedMarkup}\n    </div>\n  </body>\n</html>`;
};

const buildUsage = (name: string, id: string, category: string): UsageGuide => ({
  intro: `${name} 패턴을 빠르게 적용하려면 Tailwind CDN 혹은 프로젝트 설정에 Toss 토큰을 확장하세요.`,
  steps: [
    `HTML 문서 <head>에 ${escapeHtml(tailwindCdn)}`,
    `바로 아래에 ${escapeHtml(tailwindConfigScript)} 를 붙여 Toss 색상과 라운드를 확장합니다.`,
    "컴포넌트 영역에는 'HTML + CSS' 코드를 붙여넣거나 React/Vue 컴포넌트로 변환합니다 (class → className).",
    `${category} 범주에 맞춰 텍스트와 데이터를 교체하고 --color 토큰을 사용해 테마를 바꿉니다.`,
  ],
  resources: [
    {
      label: "Tailwind CDN",
      href: "https://tailwindcss.com/docs/installation/play-cdn",
      description: "Play CDN을 사용하여 빠르게 스타일을 적용합니다.",
    },
    {
      label: "UIXBase DESIGN",
      href: "https://github.com/codevillain/uixbase/blob/main/DESIGN.md",
      description: "토스 디자인 토큰 및 레이아웃 원칙.",
    },
  ],
  note: `${name} 코드는 HTML, CSS, JS 어디서든 사용할 수 있도록 CDN과 토큰을 포함한 완전한 스니펫을 제공합니다. uix-${id}-shell 래퍼를 유지하면 스타일 격리를 보장합니다.`,
});

interface DemoConfig {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  preview: ComponentDemo["preview"];
  htmlSnippet: string;
  guidelines: [string, string, string];
  accessibility: [string, string];
  status?: ComponentDemo["status"];
  usage?: UsageGuide;
}

const createDemo = (config: DemoConfig): ComponentDemo => ({
  id: config.id,
  name: config.name,
  description: config.description,
  category: config.category,
  tags: config.tags,
  status: config.status,
  preview: config.preview,
  frameworks: defaultFrameworks,
  code: [
    {
      id: `${config.id}-html`,
      label: "HTML",
      language: "html",
      framework: "tailwind",
      value: config.htmlSnippet,
    },
    {
      id: `${config.id}-full`,
      label: "HTML + CSS",
      language: "html",
      framework: "shared",
      value: buildFullSnippet(config.id, config.htmlSnippet),
    },
    {
      id: `${config.id}-css`,
      label: "CSS Variables",
      language: "css",
      framework: "shared",
      value: buildCssSnippet(config.id),
    },
  ],
  designGuidelines: config.guidelines,
  accessibilityNotes: config.accessibility,
  usage: config.usage ?? buildUsage(config.name, config.id, config.category),
});

const buildGuidelines = (label: string, uiNote: string): [string, string, string] => [
  `@DESIGN.md · ${label}는 8px 기반 간격과 토스 타이포 스케일을 준수합니다.`,
  `@COLOR.json · ${label}의 컬러 상태는 --accent-bg / --accent-text 토큰으로 제어합니다.`,
  `@UI.md · ${uiNote}`,
];

const buildAccessibility = (specific: string): [string, string] => [
  "키보드와 스크린리더 사용자를 위해 role, aria-* 속성을 유지합니다.",
  specific,
];

const ThemeChip = ({ label }: { label: string }) => (
  <span className="inline-flex items-center rounded-full bg-[var(--accent-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--accent-text)]">
    {label}
  </span>
);

const PrimaryButtonPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme.toUpperCase()} THEME`} />
    <p className="text-sm text-gray-600">
      CTA buttons drive the core actions. Primary color maps to Toss blue and
      respects hover/active states.
    </p>
    <div className="flex flex-wrap gap-3">
      <button className="button-focus-ring rounded-md bg-[var(--primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--primary-text)] transition-all duration-200 hover:bg-[var(--primary-bg-hover)]">
        Primary Action
      </button>
      <button className="rounded-md border border-[var(--border-strong)]/40 bg-white px-4 py-2 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--accent-bg)]/60">
        Secondary
      </button>
      <button className="rounded-md border border-transparent px-4 py-2 text-sm font-semibold text-gray-600 transition-all duration-200 hover:bg-gray-100">
        Ghost
      </button>
    </div>
  </div>
);

const ComponentCardPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4">
    <ThemeChip label={`${theme} finance`} />
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">Balance</p>
          <p className="text-2xl font-semibold text-gray-900">₩2,450,000</p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md bg-[var(--accent-bg)] px-3 py-1 text-xs font-medium text-[var(--accent-text)]">
            Transfer
          </button>
          <button className="rounded-md border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 hover:border-[var(--border-strong)]">
            History
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {[
          {
            label: "Salary",
            amount: "+₩3,000,000",
            time: "오늘 09:00",
            positive: true,
          },
          {
            label: "Card payment",
            amount: "-₩120,000",
            time: "어제 18:21",
            positive: false,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold text-gray-800">{item.label}</p>
              <p className="text-xs text-gray-500">{item.time}</p>
            </div>
            <span
              className={`text-sm font-semibold ${
                item.positive ? "text-success" : "text-error"
              }`}
            >
              {item.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const InputFormPreview = ({ theme }: ComponentPreviewProps) => (
  <form className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} form`} />
    <div>
      <label className="mb-1 mt-3 block text-sm font-medium text-gray-700">
        Email
      </label>
      <input
        type="email"
        placeholder="example@uixbase.dev"
        className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-[color:var(--focus-ring-color)]"
      />
    </div>
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">
        Password
      </label>
      <input
        type="password"
        placeholder="••••••••"
        className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-[color:var(--focus-ring-color)]"
      />
    </div>
    <button className="w-full rounded-md bg-[var(--primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--primary-text)] transition hover:bg-[var(--primary-bg-hover)]">
      Sign in
    </button>
  </form>
);

const AccordionPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} accordion`} />
    <div className="divide-y divide-gray-200">
      {[
        {
          title: "결제 수단 관리",
          description:
            "@DESIGN.md 기준 간격과 타이포그래피를 유지하며, 결제 수단을 빠르게 추가/삭제할 수 있도록 구성합니다.",
          open: true,
        },
        {
          title: "알림 설정",
          description:
            "@UI.md 상호작용 원칙에 따라 중요 알림은 기본 활성화 상태로 제공합니다.",
        },
        {
          title: "보안 옵션",
          description:
            "이중 인증과 생체 인증을 한 번에 확인할 수 있도록 그룹화합니다.",
        },
      ].map((item) => (
        <details key={item.title} className="group" open={item.open}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-2 py-3 text-sm font-semibold text-gray-900 marker:content-['']">
            {item.title}
            <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
          </summary>
          <div className="px-2 pb-4 text-sm text-gray-600">{item.description}</div>
        </details>
      ))}
    </div>
  </div>
);

const BentoMenuPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} bento`} />
    <p className="text-sm text-gray-600">
      Grid 기반으로 주요 기능을 빠르게 탐색합니다. @COLOR.json 토큰을 통해 강조 색상을 통일합니다.
    </p>
    <div className="grid grid-cols-2 gap-3">
      {[
        { title: "송금", description: "1분 만에 이체", icon: <CreditCard className="h-4 w-4" /> },
        { title: "투자", description: "AI 리밸런싱", icon: <TrendingUp className="h-4 w-4" /> },
        { title: "카드", description: "실시간 알림", icon: <CreditCard className="h-4 w-4" /> },
        { title: "커뮤니티", description: "UX 사례 공유", icon: <Users className="h-4 w-4" /> },
      ].map((item) => (
        <div
          key={item.title}
          className="flex flex-col justify-between rounded-xl border border-gray-100 bg-[var(--surface-muted)] p-4 transition hover:border-[var(--border-strong)]"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-bg)] text-[var(--accent-text)]">
              {item.icon}
            </span>
            {item.title}
          </div>
          <p className="mt-3 text-xs text-gray-500">{item.description}</p>
        </div>
      ))}
    </div>
  </div>
);

const BreadcrumbPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} breadcrumb`} />
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-xs text-gray-500">
        {[
          "홈",
          "디자인 시스템",
          "UI 패턴",
          "폼",
        ].map((item, index, array) => (
          <li key={item} className="flex items-center gap-1">
            {index === 0 && <Home className="h-4 w-4 text-[var(--accent-text)]" />}
            <span
              className={`font-medium ${
                index === array.length - 1 ? "text-gray-900" : "text-gray-600"
              }`}
            >
              {item}
            </span>
            {index < array.length - 1 && (
              <ChevronRight className="h-4 w-4 text-gray-300" />
            )}
          </li>
        ))}
      </ol>
    </nav>
    <p className="text-xs text-gray-500">
      다국어 지원을 고려해 텍스트 길이가 늘어나도 줄바꿈이 자연스럽도록 여백을 설정합니다.
    </p>
  </div>
);

const CarouselPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} carousel`} />
    <div className="flex items-center justify-between text-sm text-gray-600">
      <span>추천 템플릿</span>
      <div className="flex gap-2">
        <button className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-[var(--accent-bg)] text-[var(--accent-text)]">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
    <div className="flex snap-x gap-4 overflow-x-auto pb-2">
      {["대시보드", "온보딩", "결제", "프로필"].map((title, index) => (
        <article
          key={title}
          className="min-w-[200px] snap-start rounded-xl border border-gray-100 bg-[var(--surface-muted)] p-4"
        >
          <p className="text-xs text-gray-500">템플릿 {index + 1}</p>
          <h4 className="mt-2 text-sm font-semibold text-gray-900">{title}</h4>
          <p className="mt-2 text-xs text-gray-500">
            Toss UI 원칙을 준수한 레이아웃으로 즉시 활용 가능합니다.
          </p>
        </article>
      ))}
    </div>
  </div>
);

const CheckboxPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} checkbox`} />
    <fieldset className="space-y-3">
      {[
        { label: "신규 제품 업데이트 수신", checked: true },
        { label: "보안 경고 수신", checked: true },
        { label: "마케팅 소식 수신", checked: false },
      ].map((item) => (
        <label key={item.label} className="flex items-start gap-3 text-sm text-gray-700">
          <input
            type="checkbox"
            defaultChecked={item.checked}
            className="mt-1 h-4 w-4 rounded border border-gray-300"
            style={{ accentColor: "var(--primary-bg)" }}
          />
          <span>{item.label}</span>
        </label>
      ))}
    </fieldset>
  </div>
);

const CommentPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} comment`} />
    <div className="mt-4 flex gap-3">
      <div className="h-10 w-10 rounded-full bg-[var(--accent-bg)] text-center text-sm font-semibold leading-10 text-[var(--accent-text)]">
        JS
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-gray-900">Jisu Park</p>
          <span className="text-xs text-gray-400">2시간 전</span>
        </div>
        <p className="mt-2 text-sm text-gray-600">
          Toss UI 문서 구조를 그대로 적용해 빠르게 레이아웃을 구성했습니다. @UI.md 의 커뮤니케이션 원칙을 따랐어요.
        </p>
        <div className="mt-3 flex gap-3 text-xs text-[var(--accent-text)]">
          <button className="font-semibold">좋아요</button>
          <button className="font-semibold">답글</button>
          <button className="font-semibold">공유</button>
        </div>
      </div>
    </div>
  </div>
);

const DonerMenuPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} döner`} />
    <div className="mt-4 flex items-center justify-between rounded-lg border border-gray-100 bg-[var(--surface-muted)] px-4 py-3">
      <div>
        <p className="text-sm font-semibold text-gray-900">자동 이체</p>
        <p className="text-xs text-gray-500">매월 25일 · ₩120,000</p>
      </div>
      <button className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-strong)]/40 text-lg font-semibold text-[var(--accent-text)]">
        |||
      </button>
    </div>
    <p className="mt-3 text-xs text-gray-500">
      세로 막대 메뉴는 옵션이 3개 이하일 때 적합하며, @DESIGN.md 에 따른 터치 영역을 확보합니다.
    </p>
  </div>
);

const DropdownPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} dropdown`} />
    <div className="relative w-full max-w-sm">
      <button className="flex w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:border-[var(--border-strong)]">
        이번 달 지출 카테고리
        <ChevronDown className="h-4 w-4 text-gray-400" />
      </button>
      <div className="absolute left-0 right-0 top-12 z-10 rounded-lg border border-gray-100 bg-white shadow-card">
        <ul className="py-2 text-sm text-gray-700">
          {[
            "모든 카테고리",
            "생활∙쇼핑",
            "금융",
            "구독",
          ].map((item) => (
            <li
              key={item}
              className="flex items-center justify-between px-3 py-2 hover:bg-[var(--accent-bg)]/60"
            >
              <span>{item}</span>
              {item === "금융" && (
                <Check className="h-4 w-4 text-[var(--accent-text)]" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const FeedPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} feed`} />
    <ol className="mt-4 space-y-4 border-l border-gray-200 pl-4">
      {[
        {
          title: "UIXBase 템플릿 24개 추가",
          time: "오늘 11:20",
          description: "디자인 토큰과 @COLOR.json 기반 테마 지원",
        },
        {
          title: "신규 플러그인 – 커맨드 팔레트",
          time: "어제 18:45",
          description: "@UI.md 패턴으로 탐색 효율 상승",
        },
      ].map((item) => (
        <li key={item.title} className="space-y-1">
          <div className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-[var(--accent-text)]" />
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {item.title}
              </p>
              <p className="text-xs text-gray-400">{item.time}</p>
              <p className="text-xs text-gray-500">{item.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  </div>
);

const HamburgerMenuPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} hamburger`} />
    <div className="mt-4 flex items-center justify-between rounded-lg border border-gray-100 bg-[var(--surface-muted)] px-4 py-3">
      <div className="flex items-center gap-3 text-sm font-semibold text-gray-900">
        <Menu className="h-5 w-5 text-[var(--accent-text)]" />
        전체 메뉴
      </div>
      <button className="rounded-md bg-[var(--primary-bg)] px-3 py-1 text-xs font-semibold text-[var(--primary-text)]">
        열기
      </button>
    </div>
    <p className="mt-3 text-xs text-gray-500">
      모바일 기준 높이 48px 이상을 유지하며, 전체 내비게이션을 슬라이드 패널로 제공합니다.
    </p>
  </div>
);

const IconGridPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} icons`} />
    <div className="grid grid-cols-4 gap-3 text-center text-xs text-gray-600">
      {[
        { icon: <Bell className="mx-auto h-5 w-5" />, label: "알림" },
        { icon: <Settings className="mx-auto h-5 w-5" />, label: "설정" },
        { icon: <Star className="mx-auto h-5 w-5" />, label: "즐겨찾기" },
        { icon: <TagIcon className="mx-auto h-5 w-5" />, label: "태그" },
        { icon: <Users className="mx-auto h-5 w-5" />, label: "팀" },
        { icon: <MessageCircle className="mx-auto h-5 w-5" />, label: "댓글" },
        { icon: <Calendar className="mx-auto h-5 w-5" />, label: "일정" },
        { icon: <Home className="mx-auto h-5 w-5" />, label: "홈" },
      ].map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-gray-100 bg-[var(--surface-muted)] p-3"
        >
          <div className="text-[var(--accent-text)]">{item.icon}</div>
          <p className="mt-2 text-xs font-medium text-gray-600">{item.label}</p>
        </div>
      ))}
    </div>
  </div>
);

const InputFieldPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} inputs`} />
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="text-sm font-medium text-gray-700">
        이름
        <input
          type="text"
          placeholder="김유저"
          className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-[color:var(--focus-ring-color)]"
        />
      </label>
      <label className="text-sm font-medium text-gray-700">
        연락처
        <input
          type="tel"
          placeholder="010-1234-5678"
          className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-[color:var(--focus-ring-color)]"
        />
      </label>
      <label className="text-sm font-medium text-gray-700 sm:col-span-2">
        메모
        <textarea
          rows={3}
          placeholder="프로젝트 관련 정보를 입력하세요"
          className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-[color:var(--focus-ring-color)]"
        />
      </label>
    </div>
  </div>
);

const KebabMenuPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} kebab`} />
    <div className="mt-4 flex items-center justify-between rounded-lg border border-gray-100 bg-[var(--surface-muted)] px-4 py-3">
      <div className="text-sm font-semibold text-gray-900">프로젝트 대시보드</div>
      <button className="flex h-10 w-10 items-center justify-center rounded-md text-gray-500">
        <MoreVertical className="h-5 w-5" />
      </button>
    </div>
    <p className="mt-3 text-xs text-gray-500">
      수직 점 3개는 리스트 액션에서 추가 옵션을 제공하기에 적합합니다.
    </p>
  </div>
);

const LoaderPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-6 shadow-card text-center">
    <ThemeChip label={`${theme} loader`} />
    <Loader2 className="mt-4 h-10 w-10 animate-spin text-[var(--accent-text)]" />
    <p className="mt-3 text-sm text-gray-600">데이터를 불러오는 중입니다…</p>
    <p className="text-xs text-gray-400">
      로더는 2초 이상 지속될 때 progress indicator 와 함께 사용하는 것을 권장합니다.
    </p>
  </div>
);

const MeatballsMenuPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} meatballs`} />
    <div className="mt-4 space-y-3">
      {["UI 리뷰", "코드 QA", "디자인 핸드오프"].map((title) => (
        <div
          key={title}
          className="flex items-center justify-between rounded-lg border border-gray-100 bg-[var(--surface-muted)] px-4 py-3"
        >
          <div>
            <p className="text-sm font-semibold text-gray-900">{title}</p>
            <p className="text-xs text-gray-500">담당자: Product Team</p>
          </div>
          <button className="flex h-8 w-8 items-center justify-center rounded-md text-gray-500">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
      ))}
    </div>
  </div>
);

const ModalPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="relative rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} modal`} />
    <div className="mt-4 rounded-2xl border border-gray-200 bg-white/95 p-6 shadow-card">
      <h3 className="text-lg font-semibold text-gray-900">새로운 템플릿 저장</h3>
      <p className="mt-2 text-sm text-gray-600">
        @DESIGN.md 의 접근성 원칙을 따르기 위해 모달 배경 대비를 70% 이상으로 유지합니다.
      </p>
      <label className="mt-4 block text-sm font-medium text-gray-700">
        템플릿 이름
        <input
          type="text"
          defaultValue="모바일 온보딩"
          className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-[color:var(--focus-ring-color)]"
        />
      </label>
      <div className="mt-6 flex gap-2">
        <button className="rounded-md bg-[var(--primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--primary-text)]">
          저장
        </button>
        <button className="rounded-md border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600">
          취소
        </button>
      </div>
    </div>
  </div>
);

const BadgePreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} badges`} />
    <div className="flex flex-wrap gap-3">
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-bg)] px-3 py-1 text-xs font-semibold text-[var(--accent-text)]">
        <CheckCircle2 className="h-3.5 w-3.5" /> 신규
      </span>
      <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
        활성
      </span>
      <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-3 py-1 text-xs font-semibold text-warning">
        진행 중
      </span>
      <span className="inline-flex items-center gap-1 rounded-full bg-error/10 px-3 py-1 text-xs font-semibold text-error">
        이슈
      </span>
    </div>
    <p className="text-xs text-gray-500">
      배지는 텍스트 대비 4.5:1 이상을 맞추며, 아이콘과 조합할 때는 크기를 12~14px 로 제한합니다.
    </p>
  </div>
);

const PaginationPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} pagination`} />
    <div className="flex items-center justify-between text-sm text-gray-600">
      <span>총 120개의 컴포넌트</span>
      <nav className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            className={`h-8 w-8 rounded-md text-sm font-semibold ${
              page === 2
                ? "bg-[var(--primary-bg)] text-[var(--primary-text)]"
                : "border border-gray-200 text-gray-600"
            }`}
          >
            {page}
          </button>
        ))}
      </nav>
    </div>
  </div>
);

const PickerPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} picker`} />
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-medium text-gray-700">
        날짜 선택
        <input
          type="date"
          defaultValue="2025-10-24"
          className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-[color:var(--focus-ring-color)]"
        />
      </label>
      <label className="text-sm font-medium text-gray-700">
        시간 선택
        <input
          type="time"
          defaultValue="09:30"
          className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-[var(--border-strong)] focus:outline-none focus:ring-2 focus:ring-[color:var(--focus-ring-color)]"
        />
      </label>
    </div>
  </div>
);

const ProgressBarPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} progress`} />
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
        <span>디자인 토큰 정리</span>
        <span>72%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div className="h-full rounded-full bg-[var(--primary-bg)]" style={{ width: "72%" }} />
      </div>
    </div>
  </div>
);

const RadioButtonsPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} radio`} />
    <fieldset className="space-y-3">
      {[
        "Tailwind 기반",
        "Material 기반",
        "Vanilla CSS",
      ].map((item, index) => (
        <label key={item} className="flex items-center gap-3 text-sm text-gray-700">
          <input
            type="radio"
            name="ui-framework"
            defaultChecked={index === 0}
            className="h-4 w-4"
            style={{ accentColor: "var(--primary-bg)" }}
          />
          <span>{item}</span>
        </label>
      ))}
    </fieldset>
  </div>
);

const SearchFieldPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} search`} />
    <div className="mt-4 flex items-center gap-3 rounded-lg border border-gray-200 bg-[var(--surface-muted)] px-4 py-3">
      <Search className="h-4 w-4 text-gray-400" />
      <input
        type="search"
        placeholder="컴포넌트를 검색하세요"
        className="flex-1 border-none bg-transparent text-sm text-gray-700 outline-none"
      />
      <kbd className="rounded-md border border-gray-200 px-2 py-1 text-[10px] font-semibold text-gray-500">
        ⌘K
      </kbd>
    </div>
  </div>
);

const SidebarPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} sidebar`} />
    <aside className="mt-4 w-full rounded-xl border border-gray-100 bg-[var(--surface-muted)] p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        문서
      </p>
      <nav className="mt-3 space-y-2 text-sm text-gray-700">
        <a className="flex items-center justify-between rounded-md bg-[var(--accent-bg)]/70 px-3 py-2 font-semibold text-[var(--accent-text)]">
          소개 <ChevronRight className="h-4 w-4" />
        </a>
        <a className="block rounded-md px-3 py-2 hover:bg-white">토큰</a>
        <a className="block rounded-md px-3 py-2 hover:bg-white">컴포넌트</a>
        <a className="block rounded-md px-3 py-2 hover:bg-white">플러그인</a>
      </nav>
    </aside>
  </div>
);

const SliderPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} slider`} />
    <label className="mt-4 block text-sm font-medium text-gray-700">
      대시보드 그리드 너비
      <input
        type="range"
        defaultValue={64}
        className="mt-2 w-full"
        style={{ accentColor: "var(--primary-bg)" }}
      />
      <span className="mt-2 inline-flex rounded-md bg-[var(--accent-bg)] px-2 py-1 text-xs font-semibold text-[var(--accent-text)]">
        64%
      </span>
    </label>
  </div>
);

const StepperPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} stepper`} />
    <div className="mt-4 inline-flex items-center rounded-full border border-gray-200 bg-[var(--surface-muted)]">
      <button className="h-10 w-10 text-lg font-semibold text-gray-500">−</button>
      <span className="px-6 text-sm font-semibold text-gray-900">2</span>
      <button className="h-10 w-10 text-lg font-semibold text-[var(--accent-text)]">+</button>
    </div>
    <p className="mt-2 text-xs text-gray-500">최소 1, 최대 5 범위를 제공합니다.</p>
  </div>
);

const TagPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} tags`} />
    <div className="flex flex-wrap gap-2 text-xs">
      {["React", "Next.js", "Tailwind", "Supabase", "Design Tokens"].map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)]/40 bg-[var(--surface-muted)] px-3 py-1 font-medium text-gray-600"
        >
          <TagIcon className="h-3.5 w-3.5 text-[var(--accent-text)]" />
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const TabBarPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} tab bar`} />
    <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs font-medium text-gray-600">
      {[
        { label: "홈", icon: <Home className="mx-auto h-5 w-5" />, active: true },
        { label: "탐색", icon: <Search className="mx-auto h-5 w-5" />, active: false },
        { label: "팀", icon: <Users className="mx-auto h-5 w-5" />, active: false },
        { label: "설정", icon: <Settings className="mx-auto h-5 w-5" />, active: false },
      ].map((item) => (
        <button
          key={item.label}
          className={`flex flex-col items-center rounded-lg px-2 py-3 ${
            item.active
              ? "bg-[var(--accent-bg)] text-[var(--accent-text)]"
              : "text-gray-500"
          }`}
        >
          {item.icon}
          <span className="mt-1 text-xs font-semibold">{item.label}</span>
        </button>
      ))}
    </div>
  </div>
);

const TooltipPreview = ({ theme }: ComponentPreviewProps) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-6 shadow-card text-center">
    <ThemeChip label={`${theme} tooltip`} />
    <div className="relative mt-4">
      <button className="rounded-md bg-[var(--primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--primary-text)]">
        Hover Me
      </button>
      <div className="absolute left-1/2 top-12 w-40 -translate-x-1/2 rounded-lg border border-gray-200 bg-gray-900 p-3 text-xs text-white shadow-lg">
        토글 가능한 안내 문구입니다. 포커스와 호버 상태 모두에서 노출돼야 합니다.
      </div>
    </div>
  </div>
);

const TogglePreview = ({ theme }: ComponentPreviewProps) => (
  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-card">
    <ThemeChip label={`${theme} toggle`} />
    <div className="mt-4 flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold text-gray-900">AI 추천 활성화</p>
        <p className="text-xs text-gray-500">CSS 토큰만으로 테마를 변경합니다.</p>
      </div>
      <label className="inline-flex cursor-pointer items-center">
        <input type="checkbox" defaultChecked className="peer sr-only" />
        <span className="relative h-7 w-12 rounded-full bg-gray-200 transition peer-checked:bg-[var(--primary-bg)]">
          <span className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
        </span>
      </label>
    </div>
  </div>
);

const navigationComponents: ComponentDemo[] = [
  createDemo({
    id: "accordion",
    name: "Accordion",
    description: "세부 설정을 압축하여 정보 밀도를 조절하는 탐색 패턴.",
    category: "Navigation & Menus",
    tags: ["accordion", "navigation", "collapse"],
    preview: AccordionPreview,
    htmlSnippet: `<details class="rounded-lg border border-gray-200" open>
  <summary class="flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-900">
    결제 수단 관리
    <span>⌄</span>
  </summary>
  <div class="border-t border-gray-100 px-4 pb-4 text-sm text-gray-600">
    Toss 디자인 시스템 간격과 토큰을 그대로 사용합니다.
  </div>
</details>`,
    guidelines: buildGuidelines(
      "아코디언",
      "헤더는 명확한 문장으로 작성하고 최대 5개 섹션으로 제한합니다.",
    ),
    accessibility: buildAccessibility(
      "summary 요소는 Enter/Space 키 입력으로 토글되도록 유지합니다.",
    ),
  }),
  createDemo({
    id: "bento-menu",
    name: "Bento Menu",
    description: "그리드 기반 카드에 핵심 작업을 배치해 빠르게 탐색하는 메뉴 구성.",
    category: "Navigation & Menus",
    tags: ["bento", "menu", "grid"],
    preview: BentoMenuPreview,
    htmlSnippet: `<div class="grid grid-cols-2 gap-3">
  <button class="rounded-xl border border-gray-100 bg-slate-50 p-4 text-left">
    <span class="text-sm font-semibold text-gray-900">송금</span>
    <p class="mt-1 text-xs text-gray-500">1분 만에 이체</p>
  </button>
  <button class="rounded-xl border border-gray-100 bg-slate-50 p-4 text-left">
    <span class="text-sm font-semibold text-gray-900">투자</span>
    <p class="mt-1 text-xs text-gray-500">포트폴리오 추천</p>
  </button>
</div>`,
    guidelines: buildGuidelines(
      "벤토 메뉴",
      "최대 6개의 카드만 노출하고 사용 빈도가 높은 순서로 정렬합니다.",
    ),
    accessibility: buildAccessibility(
      "각 카드 button 요소에 aria-label 또는 레이블 텍스트를 제공합니다.",
    ),
  }),
  createDemo({
    id: "breadcrumb",
    name: "Breadcrumb",
    description: "사용자의 현재 위치를 경로로 보여주는 보조 내비게이션.",
    category: "Navigation & Menus",
    tags: ["breadcrumb", "navigation", "hierarchy"],
    preview: BreadcrumbPreview,
    htmlSnippet: `<nav aria-label="Breadcrumb">
  <ol class="flex items-center gap-1 text-xs text-gray-500">
    <li class="flex items-center gap-1">
      <span class="text-gray-700">홈</span>
      <span class="text-gray-300">/</span>
    </li>
    <li class="flex items-center gap-1">
      <span class="text-gray-700">UI 패턴</span>
      <span class="text-gray-300">/</span>
    </li>
    <li class="text-gray-900 font-semibold" aria-current="page">폼</li>
  </ol>
</nav>`,
    guidelines: buildGuidelines(
      "브레드크럼",
      "경로는 좌→우 순으로 배열하고 모바일에서는 최대 3단계만 노출합니다.",
    ),
    accessibility: buildAccessibility(
      "aria-current=\"page\" 속성으로 현재 위치를 노출하고 nav 요소에 aria-label을 지정합니다.",
    ),
  }),
  createDemo({
    id: "dropdown",
    name: "Dropdown",
    description: "컴팩트하게 옵션을 펼쳐 선택할 수 있는 보조 메뉴.",
    category: "Navigation & Menus",
    tags: ["dropdown", "menu", "selection"],
    preview: DropdownPreview,
    htmlSnippet: `<div class="relative w-56">
  <button class="flex w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-sm">
    이번 달 지출 카테고리
    <span>⌄</span>
  </button>
  <ul class="absolute left-0 right-0 mt-2 rounded-md border border-gray-100 bg-white shadow">
    <li class="px-3 py-2 text-sm hover:bg-slate-50">모든 카테고리</li>
    <li class="flex items-center justify-between px-3 py-2 text-sm hover:bg-slate-50">
      금융
      <span class="text-blue-500 text-xs font-semibold">선택됨</span>
    </li>
  </ul>
</div>`,
    guidelines: buildGuidelines(
      "드롭다운",
      "선택 상태를 텍스트와 체크 아이콘으로 중복 표현합니다.",
    ),
    accessibility: buildAccessibility(
      "버튼에 aria-haspopup=\"listbox\"와 aria-expanded 속성을 제공하고, 목록은 role=\"menu\"로 선언합니다.",
    ),
  }),
  createDemo({
    id: "hamburger-menu",
    name: "Hamburger Menu",
    description: "좁은 화면에서 전체 탐색을 접어두는 글로벌 메뉴 트리거.",
    category: "Navigation & Menus",
    tags: ["hamburger", "mobile", "navigation"],
    preview: HamburgerMenuPreview,
    htmlSnippet: `<header class="flex items-center justify-between rounded-lg border border-gray-100 bg-slate-50 px-4 py-3">
  <div class="flex items-center gap-3 text-sm font-semibold text-gray-900">
    <span class="inline-flex h-8 w-8 items-center justify-center rounded-md bg-blue-50 text-blue-500">≡</span>
    전체 메뉴
  </div>
  <button class="rounded-md bg-blue-500 px-3 py-1 text-xs font-semibold text-white">열기</button>
</header>`,
    guidelines: buildGuidelines(
      "햄버거 메뉴",
      "아이콘 크기는 24px로 유지하고 클릭 후 슬라이드 패널이 자연스럽게 나타나야 합니다.",
    ),
    accessibility: buildAccessibility(
      "버튼에 aria-label=\"전체 메뉴\"와 aria-expanded 값을 토글합니다.",
    ),
  }),
  createDemo({
    id: "doner-menu",
    name: "Döner Menu",
    description: "세로 막대 아이콘으로 더보기 옵션을 제공하는 컨텍스트 메뉴.",
    category: "Navigation & Menus",
    tags: ["doner", "context", "menu"],
    preview: DonerMenuPreview,
    htmlSnippet: `<div class="flex items-center justify-between rounded-lg border border-gray-100 bg-slate-50 px-4 py-3">
  <div>
    <p class="text-sm font-semibold text-gray-900">자동 이체</p>
    <p class="text-xs text-gray-500">매월 25일 · ₩120,000</p>
  </div>
  <button class="rounded-md border border-gray-200 px-3 py-2 text-lg font-semibold text-gray-600">|||</button>
</div>`,
    guidelines: buildGuidelines(
      "도너 메뉴",
      "주요 액션과 구분되도록 명도 대비를 낮추고 3개 이하의 빠른 액션을 배치합니다.",
    ),
    accessibility: buildAccessibility(
      "aria-haspopup=\"menu\"와 aria-controls 속성으로 연결된 메뉴 패널을 제공합니다.",
    ),
  }),
  createDemo({
    id: "kebab-menu",
    name: "Kebab Menu",
    description: "세로 점 3개 아이콘으로 보조 옵션을 표시하는 패턴.",
    category: "Navigation & Menus",
    tags: ["kebab", "context", "menu"],
    preview: KebabMenuPreview,
    htmlSnippet: `<div class="flex items-center justify-between rounded-lg border border-gray-100 bg-slate-50 px-4 py-3">
  <span class="text-sm font-semibold text-gray-900">프로젝트 대시보드</span>
  <button class="rounded-md px-3 py-2 text-lg text-gray-500">⋮</button>
</div>`,
    guidelines: buildGuidelines(
      "케밥 메뉴",
      "리스트 항목 오른쪽 끝에 배치하고 hover 시 배경 강조를 제공합니다.",
    ),
    accessibility: buildAccessibility(
      "아이콘 버튼에 aria-label=\"추가 옵션\"을 제공하고 포커스 시 outline을 유지합니다.",
    ),
  }),
  createDemo({
    id: "meatballs-menu",
    name: "Meatballs Menu",
    description: "가로 점 3개 아이콘으로 줄 단위 옵션을 제공하는 메뉴.",
    category: "Navigation & Menus",
    tags: ["meatballs", "context", "menu"],
    preview: MeatballsMenuPreview,
    htmlSnippet: `<div class="flex items-center justify-between rounded-lg border border-gray-100 bg-slate-50 px-4 py-3">
  <span class="text-sm font-semibold text-gray-900">UI 리뷰</span>
  <button class="rounded-md px-3 py-2 text-lg text-gray-500">⋯</button>
</div>`,
    guidelines: buildGuidelines(
      "미트볼 메뉴",
      "카드나 목록 항목의 보조 액션으로 사용하며 아이콘 크기를 20px 이하로 유지합니다.",
    ),
    accessibility: buildAccessibility(
      "키보드 사용자가 Space/Enter로 메뉴를 열 수 있도록 role 버튼을 유지합니다.",
    ),
  }),
  createDemo({
    id: "tab-bar",
    name: "Tab Bar",
    description: "주요 화면 사이를 빠르게 이동하는 하단 탭 네비게이션.",
    category: "Navigation & Menus",
    tags: ["tab", "navigation", "mobile"],
    preview: TabBarPreview,
    htmlSnippet: `<nav class="grid grid-cols-4 gap-1 rounded-xl border border-gray-100 bg-slate-50 p-2 text-center text-xs font-medium text-gray-600" role="tablist">
  <button class="flex flex-col items-center rounded-lg bg-blue-50 px-2 py-2 text-blue-600" role="tab" aria-selected="true">
    홈
  </button>
  <button class="flex flex-col items-center rounded-lg px-2 py-2" role="tab">
    탐색
  </button>
  <button class="flex flex-col items-center rounded-lg px-2 py-2" role="tab">
    팀
  </button>
  <button class="flex flex-col items-center rounded-lg px-2 py-2" role="tab">
    설정
  </button>
</nav>`,
    guidelines: buildGuidelines(
      "탭 바",
      "활성 탭은 색상과 굵기로 강조하고 탭 수를 3~5개로 제한합니다.",
    ),
    accessibility: buildAccessibility(
      "role=\"tablist\"와 aria-selected 속성으로 현재 탭을 전달하고 화살표 키 이동을 허용합니다.",
    ),
  }),
  createDemo({
    id: "sidebar",
    name: "Sidebar",
    description: "보조 내비게이션과 문서 구조를 제공하는 좌측 패널.",
    category: "Navigation & Menus",
    tags: ["sidebar", "navigation", "layout"],
    preview: SidebarPreview,
    htmlSnippet: `<aside class="w-64 rounded-xl border border-gray-100 bg-slate-50 p-4">
  <p class="text-xs font-semibold uppercase text-gray-500">문서</p>
  <nav class="mt-3 space-y-2 text-sm">
    <a class="block rounded-md bg-white px-3 py-2 font-semibold text-blue-500" aria-current="page">소개</a>
    <a class="block rounded-md px-3 py-2 hover:bg-white">토큰</a>
    <a class="block rounded-md px-3 py-2 hover:bg-white">컴포넌트</a>
  </nav>
</aside>`,
    guidelines: buildGuidelines(
      "사이드바",
      "섹션 헤더와 링크를 그룹화하고 세로 스크롤 영역을 별도로 구성합니다.",
    ),
    accessibility: buildAccessibility(
      "현재 페이지 링크에 aria-current=\"page\"를 설정하고 heading 요소로 그룹을 구분합니다.",
    ),
  }),
];

const formComponents: ComponentDemo[] = [
  createDemo({
    id: "button",
    name: "Button Set",
    description: "브랜드 블루를 기반으로 한 CTA 버튼 세트.",
    category: "Forms & Inputs",
    tags: ["button", "cta", "form"],
    preview: PrimaryButtonPreview,
    status: "new",
    htmlSnippet: `<div class="flex flex-wrap gap-3">
  <button class="rounded-md bg-blue-500 px-4 py-2 text-sm font-semibold text-white">Primary</button>
  <button class="rounded-md border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-500">Secondary</button>
  <button class="rounded-md px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100">Ghost</button>
</div>`,
    guidelines: buildGuidelines(
      "버튼",
      "주요 CTA는 44px 높이 이상을 확보하고 보조 버튼과 명확히 구분합니다.",
    ),
    accessibility: buildAccessibility(
      "Space/Enter 키로 버튼을 활성화하고 disabled 상태는 aria-disabled 로 병행합니다.",
    ),
  }),
  createDemo({
    id: "checkbox",
    name: "Checkbox Group",
    description: "다중 선택을 지원하는 체크박스 그룹.",
    category: "Forms & Inputs",
    tags: ["checkbox", "input", "form"],
    preview: CheckboxPreview,
    htmlSnippet: `<fieldset class="space-y-3">
  <label class="flex items-start gap-3 text-sm text-gray-700">
    <input type="checkbox" class="mt-1 h-4 w-4" />
    <span>신규 제품 업데이트 수신</span>
  </label>
  <label class="flex items-start gap-3 text-sm text-gray-700">
    <input type="checkbox" class="mt-1 h-4 w-4" checked />
    <span>보안 경고 수신</span>
  </label>
</fieldset>`,
    guidelines: buildGuidelines(
      "체크박스",
      "항목 이름은 왼쪽 정렬하고 설명 텍스트는 12px로 제한합니다.",
    ),
    accessibility: buildAccessibility(
      "input과 label을 연결해 클릭 영역을 확장하고 그룹에 legend를 제공합니다.",
    ),
  }),
  createDemo({
    id: "form",
    name: "Authentication Form",
    description: "로그인 등 인증 시나리오를 위한 폼 레이아웃.",
    category: "Forms & Inputs",
    tags: ["form", "auth", "input"],
    preview: InputFormPreview,
    htmlSnippet: `<form class="space-y-4">
  <label class="block text-sm font-medium text-gray-700">
    Email
    <input type="email" class="mt-1 w-full rounded-md border border-gray-200 px-3 py-2" />
  </label>
  <label class="block text-sm font-medium text-gray-700">
    Password
    <input type="password" class="mt-1 w-full rounded-md border border-gray-200 px-3 py-2" />
  </label>
  <button class="w-full rounded-md bg-blue-500 px-4 py-2 text-sm font-semibold text-white">Sign in</button>
</form>`,
    guidelines: buildGuidelines(
      "폼",
      "라벨과 입력 간 간격은 8px, 섹션 간 간격은 16px을 유지합니다.",
    ),
    accessibility: buildAccessibility(
      "라벨과 input을 id/for로 연결하고 오류 메시지를 aria-describedby로 연결합니다.",
    ),
  }),
  createDemo({
    id: "input-field",
    name: "Input Fields",
    description: "텍스트, 전화번호, 멀티라인 입력 필드 세트.",
    category: "Forms & Inputs",
    tags: ["input", "text", "textarea"],
    preview: InputFieldPreview,
    htmlSnippet: `<div class="grid gap-3">
  <label class="text-sm font-medium text-gray-700">
    이름
    <input type="text" class="mt-1 w-full rounded-md border border-gray-200 px-3 py-2" />
  </label>
  <label class="text-sm font-medium text-gray-700">
    연락처
    <input type="tel" class="mt-1 w-full rounded-md border border-gray-200 px-3 py-2" />
  </label>
  <label class="text-sm font-medium text-gray-700">
    메모
    <textarea rows="3" class="mt-1 w-full rounded-md border border-gray-200 px-3 py-2"></textarea>
  </label>
</div>`,
    guidelines: buildGuidelines(
      "입력 필드",
      "placeholder는 보조 설명으로만 사용하고 레이블을 항상 노출합니다.",
    ),
    accessibility: buildAccessibility(
      "필수 항목은 aria-required 로 선언하고 에러 메시지는 시각·음성 모두 전달합니다.",
    ),
  }),
  createDemo({
    id: "picker",
    name: "Date & Time Picker",
    description: "날짜와 시간을 동시에 선택하는 입력.",
    category: "Forms & Inputs",
    tags: ["picker", "date", "time"],
    preview: PickerPreview,
    htmlSnippet: `<div class="grid gap-4 sm:grid-cols-2">
  <label class="text-sm font-medium text-gray-700">
    날짜 선택
    <input type="date" class="mt-1 w-full rounded-md border border-gray-200 px-3 py-2" />
  </label>
  <label class="text-sm font-medium text-gray-700">
    시간 선택
    <input type="time" class="mt-1 w-full rounded-md border border-gray-200 px-3 py-2" />
  </label>
</div>`,
    guidelines: buildGuidelines(
      "픽커",
      "날짜와 시간 선택기는 모바일·데스크톱 모두에서 자연스럽게 동작하도록 분리 배치합니다.",
    ),
    accessibility: buildAccessibility(
      "input 요소에 aria-live 안내를 추가해 변경된 값을 즉시 고지합니다.",
    ),
  }),
  createDemo({
    id: "radio-buttons",
    name: "Radio Buttons",
    description: "단일 선택을 위한 라디오 그룹.",
    category: "Forms & Inputs",
    tags: ["radio", "input", "form"],
    preview: RadioButtonsPreview,
    htmlSnippet: `<fieldset class="space-y-3">
  <label class="flex items-center gap-3 text-sm text-gray-700">
    <input type="radio" name="framework" checked />
    Tailwind 기반
  </label>
  <label class="flex items-center gap-3 text-sm text-gray-700">
    <input type="radio" name="framework" />
    Material 기반
  </label>
</fieldset>`,
    guidelines: buildGuidelines(
      "라디오 버튼",
      "옵션 수가 많을 경우 그룹을 분리하고 기본 선택 항목을 명확히 표시합니다.",
    ),
    accessibility: buildAccessibility(
      "fieldset과 legend를 사용해 그룹의 의미를 전달하고 방향키 이동을 지원합니다.",
    ),
  }),
  createDemo({
    id: "search-field",
    name: "Search Field",
    description: "커맨드 팔레트와 단축키를 지원하는 검색 입력.",
    category: "Forms & Inputs",
    tags: ["search", "input", "command"],
    preview: SearchFieldPreview,
    htmlSnippet: `<div class="flex items-center gap-3 rounded-lg border border-gray-200 bg-slate-50 px-4 py-3">
  <span class="text-gray-400">🔍</span>
  <input type="search" placeholder="컴포넌트를 검색하세요" class="flex-1 border-none bg-transparent text-sm text-gray-700 outline-none" />
  <kbd class="rounded-md border border-gray-200 px-2 py-1 text-[10px] font-semibold text-gray-500">⌘K</kbd>
</div>`,
    guidelines: buildGuidelines(
      "검색 필드",
      "포커스 시 배경과 보더 대비를 높이고 입력 시 즉각적인 제안을 제공합니다.",
    ),
    accessibility: buildAccessibility(
      "aria-label과 aria-controls를 사용해 검색 결과 영역을 연결합니다.",
    ),
  }),
  createDemo({
    id: "slider",
    name: "Slider",
    description: "연속 값을 조정하는 슬라이더 컨트롤.",
    category: "Forms & Inputs",
    tags: ["slider", "range", "input"],
    preview: SliderPreview,
    htmlSnippet: `<label class="block text-sm font-medium text-gray-700">
  대시보드 그리드 너비
  <input type="range" value="64" class="mt-2 w-full" />
  <span class="mt-2 inline-flex rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-600">64%</span>
</label>`,
    guidelines: buildGuidelines(
      "슬라이더",
      "최소·최대 값을 명시하고 현재 값을 숫자 또는 태그로 병행 표현합니다.",
    ),
    accessibility: buildAccessibility(
      "aria-valuemin, aria-valuemax, aria-valuenow 속성을 사용해 현재 값을 알립니다.",
    ),
  }),
  createDemo({
    id: "stepper",
    name: "Stepper",
    description: "증감 버튼으로 값을 조정하는 스텝퍼.",
    category: "Forms & Inputs",
    tags: ["stepper", "input", "number"],
    preview: StepperPreview,
    htmlSnippet: `<div class="inline-flex items-center rounded-full border border-gray-200 bg-slate-50">
  <button class="h-10 w-10 text-lg text-gray-500" type="button">−</button>
  <span class="px-6 text-sm font-semibold text-gray-900">2</span>
  <button class="h-10 w-10 text-lg text-blue-600" type="button">＋</button>
</div>`,
    guidelines: buildGuidelines(
      "스텝퍼",
      "최소·최대 범위를 명시하고 클릭당 증감 단위를 사용자에게 안내합니다.",
    ),
    accessibility: buildAccessibility(
      "증감 버튼에 aria-label을 지정하고 단축키(↑↓)를 지원합니다.",
    ),
  }),
  createDemo({
    id: "toggle",
    name: "Toggle",
    description: "이진 상태를 전환하는 스위치 UI.",
    category: "Forms & Inputs",
    tags: ["toggle", "switch", "input"],
    preview: TogglePreview,
    htmlSnippet: `<label class="inline-flex items-center gap-3">
  <input type="checkbox" class="sr-only" checked />
  <span class="relative h-7 w-12 rounded-full bg-gray-200">
    <span class="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow"></span>
  </span>
  <span class="text-sm font-medium text-gray-900">AI 추천 활성화</span>
</label>`,
    guidelines: buildGuidelines(
      "토글",
      "스위치의 ON 상태는 색상뿐 아니라 텍스트로도 설명을 제공합니다.",
    ),
    accessibility: buildAccessibility(
      "토글은 role=\"switch\"와 aria-checked 속성을 사용해 상태를 전달합니다.",
    ),
  }),
];

const displayComponents: ComponentDemo[] = [
  createDemo({
    id: "card",
    name: "Financial Card",
    description: "요약 지표와 액션을 담는 금융 카드 UI.",
    category: "Content & Display",
    tags: ["card", "summary", "finance"],
    preview: ComponentCardPreview,
    htmlSnippet: `<section class="rounded-xl border border-gray-100 bg-white p-6">
  <header class="flex items-center justify-between">
    <div>
      <p class="text-sm text-gray-500">Balance</p>
      <p class="text-2xl font-semibold text-gray-900">₩2,450,000</p>
    </div>
    <button class="rounded-md bg-blue-500 px-3 py-1 text-sm font-semibold text-white">Transfer</button>
  </header>
</section>`,
    guidelines: buildGuidelines(
      "카드",
      "카드 내부 패딩은 데스크톱 24px, 모바일 16px로 유지합니다.",
    ),
    accessibility: buildAccessibility(
      "카드 내 버튼과 타이틀에 명확한 텍스트를 제공해 스크린리더가 맥락을 전달하도록 합니다.",
    ),
  }),
  createDemo({
    id: "carousel",
    name: "Carousel",
    description: "수평 스크롤로 템플릿을 탐색하는 캐러셀.",
    category: "Content & Display",
    tags: ["carousel", "slider", "list"],
    preview: CarouselPreview,
    htmlSnippet: `<div class="flex snap-x gap-4 overflow-x-auto pb-2">
  <article class="min-w-[200px] snap-start rounded-xl border border-gray-100 bg-slate-50 p-4">
    <p class="text-xs text-gray-500">템플릿 01</p>
    <h4 class="mt-2 text-sm font-semibold text-gray-900">대시보드</h4>
  </article>
</div>`,
    guidelines: buildGuidelines(
      "캐러셀",
      "항목은 최소 3개 이상 표시하고 드래그 가능한 힌트를 제공합니다.",
    ),
    accessibility: buildAccessibility(
      "좌우 이동 버튼에 aria-label을 제공하고, 스크린리더에게는 목록 정보(총 n개)를 고지합니다.",
    ),
  }),
  createDemo({
    id: "comment",
    name: "Comment",
    description: "사용자 피드백과 액션을 담는 댓글 블록.",
    category: "Content & Display",
    tags: ["comment", "feedback"],
    preview: CommentPreview,
    htmlSnippet: `<article class="flex gap-3">
  <div class="h-10 w-10 rounded-full bg-blue-50 text-center text-sm font-semibold leading-10 text-blue-600">JS</div>
  <div>
    <p class="text-sm font-semibold text-gray-900">Jisu Park</p>
    <p class="mt-2 text-sm text-gray-600">Toss UI 구조를 적용한 경험을 공유했습니다.</p>
  </div>
</article>`,
    guidelines: buildGuidelines(
      "코멘트",
      "작성자 정보, 본문, 액션을 명확히 분리하고 아바타 크기는 40px 이상으로 유지합니다.",
    ),
    accessibility: buildAccessibility(
      "시간 정보는 datetime 속성과 함께 제공하고, 액션 버튼에는 aria-label을 지정합니다.",
    ),
  }),
  createDemo({
    id: "feed",
    name: "Activity Feed",
    description: "시간 순으로 정렬된 업데이트 피드.",
    category: "Content & Display",
    tags: ["feed", "timeline"],
    preview: FeedPreview,
    htmlSnippet: `<ol class="space-y-3 border-l border-gray-200 pl-4">
  <li>
    <p class="text-sm font-semibold text-gray-900">UIXBase 템플릿 24개 추가</p>
    <p class="text-xs text-gray-400">오늘 11:20</p>
  </li>
</ol>`,
    guidelines: buildGuidelines(
      "피드",
      "항목 간 간격을 16px로 유지하고 최신 항목이 상단에 위치하도록 정렬합니다.",
    ),
    accessibility: buildAccessibility(
      "시간 정보를 datetime 형식으로 제공하고 aria-live 영역에서 새로운 업데이트를 안내합니다.",
    ),
  }),
  createDemo({
    id: "icon-grid",
    name: "Icon Grid",
    description: "브랜드 아이콘을 균등하게 배치한 그리드.",
    category: "Content & Display",
    tags: ["icon", "grid", "visual"],
    preview: IconGridPreview,
    htmlSnippet: `<div class="grid grid-cols-4 gap-3 text-center text-xs text-gray-600">
  <div class="rounded-lg border border-gray-100 bg-slate-50 p-3">
    <span class="text-blue-500">🔔</span>
    <p class="mt-2">알림</p>
  </div>
</div>`,
    guidelines: buildGuidelines(
      "아이콘 그리드",
      "아이콘 크기는 20~24px로 통일하고 라벨 텍스트는 12px로 제한합니다.",
    ),
    accessibility: buildAccessibility(
      "아이콘만 있는 경우 aria-label을 제공하거나 sr-only 텍스트를 추가합니다.",
    ),
  }),
  createDemo({
    id: "tag",
    name: "Tag",
    description: "키워드 기반 분류를 노출하는 태그 UI.",
    category: "Content & Display",
    tags: ["tag", "chip", "filter"],
    preview: TagPreview,
    htmlSnippet: `<div class="flex flex-wrap gap-2 text-xs">
  <span class="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-slate-50 px-3 py-1">Tailwind</span>
  <span class="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-slate-50 px-3 py-1">Design Tokens</span>
</div>`,
    guidelines: buildGuidelines(
      "태그",
      "태그 간 간격을 8px로 유지하고 라벨 길이가 길 경우 말줄임 처리합니다.",
    ),
    accessibility: buildAccessibility(
      "태그가 버튼 역할을 할 경우 role와 aria-pressed 상태를 명확히 지정합니다.",
    ),
  }),
  createDemo({
    id: "badge",
    name: "Badge",
    description: "상태나 카운트를 표현하는 배지 UI.",
    category: "Content & Display",
    tags: ["badge", "status", "indicator"],
    preview: BadgePreview,
    htmlSnippet: `<div class="flex flex-wrap gap-2">
  <span class="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">신규</span>
  <span class="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-600">활성</span>
</div>`,
    guidelines: buildGuidelines(
      "배지",
      "대비 비율 4.5:1 이상을 유지하고 텍스트는 10~12px 범위로 제한합니다.",
    ),
    accessibility: buildAccessibility(
      "색상만으로 상태를 구분하지 않고 아이콘 또는 텍스트 레이블을 함께 제공합니다.",
    ),
  }),
  createDemo({
    id: "pagination",
    name: "Pagination",
    description: "목록을 페이지로 나누는 페이지네이션 UI.",
    category: "Content & Display",
    tags: ["pagination", "navigation"],
    preview: PaginationPreview,
    htmlSnippet: `<nav class="flex items-center gap-1">
  <button class="h-8 w-8 rounded-md border border-gray-200 text-sm">1</button>
  <button class="h-8 w-8 rounded-md bg-blue-500 text-sm font-semibold text-white">2</button>
  <button class="h-8 w-8 rounded-md border border-gray-200 text-sm">3</button>
</nav>`,
    guidelines: buildGuidelines(
      "페이지네이션",
      "현재 페이지는 색상과 굵기를 모두 변경하고 첫·마지막 페이지 이동 버튼을 제공하세요.",
    ),
    accessibility: buildAccessibility(
      "nav 요소에 aria-label을 부여하고 각 버튼에 aria-current 로 현재 페이지를 표시합니다.",
    ),
  }),
  createDemo({
    id: "progress-bar",
    name: "Progress Bar",
    description: "작업 진행도를 나타내는 프로그레스 바.",
    category: "Content & Display",
    tags: ["progress", "indicator"],
    preview: ProgressBarPreview,
    htmlSnippet: `<div class="space-y-2">
  <div class="flex items-center justify-between text-xs font-semibold text-gray-500">
    <span>디자인 토큰 정리</span>
    <span>72%</span>
  </div>
  <div class="h-2 w-full overflow-hidden rounded-full bg-gray-100">
    <div class="h-full rounded-full bg-blue-500" style="width:72%"></div>
  </div>
</div>`,
    guidelines: buildGuidelines(
      "프로그레스 바",
      "숫자 퍼센트와 텍스트 설명을 함께 제공하고 애니메이션 속도를 300ms 이하로 유지합니다.",
    ),
    accessibility: buildAccessibility(
      "role=\"progressbar\"와 aria-valuenow/aria-valuemax 값을 함께 노출합니다.",
    ),
  }),
  createDemo({
    id: "tooltip",
    name: "Tooltip",
    description: "호버 또는 포커스 시 보조 설명을 제공하는 툴팁.",
    category: "Content & Display",
    tags: ["tooltip", "hint", "overlay"],
    preview: TooltipPreview,
    htmlSnippet: `<div class="relative inline-block">
  <button class="rounded-md bg-blue-500 px-4 py-2 text-sm font-semibold text-white">Hover</button>
  <div class="absolute left-1/2 top-full mt-2 w-40 -translate-x-1/2 rounded-lg border border-gray-200 bg-gray-900 p-3 text-xs text-white">
    포커스와 호버 상태 모두에서 보이는 보조 안내입니다.
  </div>
</div>`,
    guidelines: buildGuidelines(
      "툴팁",
      "툴팁 폭은 240px 이내로 제한하고 문장은 2줄 이내로 유지합니다.",
    ),
    accessibility: buildAccessibility(
      "ARIA tooltip 패턴을 따르고 focus/blur 이벤트에도 동일하게 노출합니다.",
    ),
  }),
];

const feedbackComponents: ComponentDemo[] = [
  createDemo({
    id: "loader",
    name: "Loader",
    description: "데이터 로딩 상태를 알리는 로더.",
    category: "Feedback & Overlays",
    tags: ["loader", "feedback", "spinner"],
    preview: LoaderPreview,
    htmlSnippet: `<div class="flex flex-col items-center gap-3 text-center">
  <span class="inline-flex h-10 w-10 animate-spin items-center justify-center rounded-full border-4 border-blue-100 border-t-blue-500"></span>
  <p class="text-sm text-gray-600">데이터를 불러오는 중입니다…</p>
</div>`,
    guidelines: buildGuidelines(
      "로더",
      "2초 이상 로딩이 지속되면 진행 상태나 취소 옵션을 함께 제공합니다.",
    ),
    accessibility: buildAccessibility(
      "aria-live 영역에 로딩 메시지를 제공하고 완료 시 즉시 업데이트합니다.",
    ),
  }),
  createDemo({
    id: "modal",
    name: "Modal",
    description: "사용자의 집중을 필요로 하는 오버레이 다이얼로그.",
    category: "Feedback & Overlays",
    tags: ["modal", "dialog", "overlay"],
    preview: ModalPreview,
    htmlSnippet: `<div role="dialog" aria-modal="true" class="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
  <h3 class="text-lg font-semibold text-gray-900">새로운 템플릿 저장</h3>
  <p class="mt-2 text-sm text-gray-600">모달 배경 대비를 70% 이상으로 유지합니다.</p>
  <div class="mt-4 flex gap-2">
    <button class="rounded-md bg-blue-500 px-4 py-2 text-sm font-semibold text-white">저장</button>
    <button class="rounded-md border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600">취소</button>
  </div>
</div>`,
    guidelines: buildGuidelines(
      "모달",
      "본문 스크롤을 잠그고, 헤더·본문·푸터를 명확히 분리합니다.",
    ),
    accessibility: buildAccessibility(
      "포커스 트랩을 적용하고 Esc 키로 닫을 수 있도록 합니다.",
    ),
  }),
];

export const componentDemos: ComponentDemo[] = [
  ...navigationComponents,
  ...formComponents,
  ...displayComponents,
  ...feedbackComponents,
];

export const navCategories: NavCategory[] = [
  {
    id: "navigation",
    title: "Navigation & Menus",
    items: [
      "accordion",
      "bento-menu",
      "breadcrumb",
      "dropdown",
      "hamburger-menu",
      "doner-menu",
      "kebab-menu",
      "meatballs-menu",
      "tab-bar",
      "sidebar",
    ],
  },
  {
    id: "forms",
    title: "Forms & Inputs",
    items: [
      "button",
      "checkbox",
      "form",
      "input-field",
      "picker",
      "radio-buttons",
      "search-field",
      "slider",
      "stepper",
      "toggle",
    ],
  },
  {
    id: "display",
    title: "Content & Display",
    items: [
      "card",
      "carousel",
      "comment",
      "feed",
      "icon-grid",
      "tag",
      "badge",
      "pagination",
      "progress-bar",
      "tooltip",
    ],
  },
  {
    id: "feedback",
    title: "Feedback & Overlays",
    items: ["loader", "modal"],
  },
];

export function useInitialComponentId() {
  return useMemo(() => componentDemos[0]?.id ?? null, []);
}

export const templates: TemplateMeta[] = [
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    description: "지표 카드, 피드, 필터를 결합한 데이터 대시보드 템플릿.",
    components: [
      "card",
      "feed",
      "tag",
      "pagination",
    ],
    manifest: {
      type: "template",
      name: "analytics-dashboard",
      frameworks: ["react", "tailwind", "vanilla"],
      themes: ["light", "dark", "tailwind"],
    },
  },
  {
    id: "checkout-flow",
    title: "Checkout Flow",
    description: "폼, 요약 카드, 토글을 포함한 결제 플로우 템플릿.",
    components: [
      "form",
      "card",
      "toggle",
      "progress-bar",
    ],
    manifest: {
      type: "template",
      name: "checkout-flow",
      frameworks: ["react", "vue", "vanilla"],
      themes: ["light", "material", "tailwind"],
    },
  },
  {
    id: "mobile-onboarding",
    title: "Mobile Onboarding",
    description: "탭 바, 캐러셀, 폼을 조합한 모바일 온보딩 시나리오.",
    components: [
      "carousel",
      "form",
      "tab-bar",
      "tooltip",
    ],
    manifest: {
      type: "template",
      name: "mobile-onboarding",
      frameworks: ["react", "vanilla"],
      themes: ["light", "tailwind"],
    },
  },
];

export const plugins: TemplateMeta[] = [
  {
    id: "toast-plugin",
    title: "Toast Notification",
    description: "상태 배지와 토스트 알림을 제공하는 플러그인.",
    components: ["badge", "loader", "tooltip"],
    manifest: {
      type: "plugin",
      name: "toast",
      frameworks: ["react", "vanilla"],
      themes: ["light", "dark"],
    },
  },
  {
    id: "command-palette",
    title: "Command Palette",
    description: "검색 필드와 키보드 단축키를 결합한 커맨드 팔레트.",
    components: ["search-field", "tag", "feed"],
    manifest: {
      type: "plugin",
      name: "command-palette",
      frameworks: ["react", "vue", "vanilla"],
      themes: ["light", "dark", "tailwind"],
    },
  },
  {
    id: "date-picker-plugin",
    title: "Date Picker",
    description: "날짜/시간 선택기를 독립 모듈로 제공하는 플러그인.",
    components: ["picker", "tooltip", "form"],
    manifest: {
      type: "plugin",
      name: "date-picker",
      frameworks: ["vanilla", "react"],
      themes: ["light", "material"],
    },
  },
];
