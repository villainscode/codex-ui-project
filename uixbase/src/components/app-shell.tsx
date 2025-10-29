"use client";

import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { Monitor, Smartphone, Tablet, Star, StarOff, Search } from "lucide-react";
import clsx from "clsx";
import { componentDemos, navCategories } from "@/data/component-demos";
import { useAppStore } from "@/lib/store";
import type { ComponentDemo, ThemeId, ViewportId } from "@/lib/types";
import { CodeBlock } from "./code-block";

const themeOptions: { id: ThemeId; label: string; description: string }[] = [
  { id: "tailwind", label: "Tailwind", description: "Utility-first tokens" },
  { id: "material", label: "Material", description: "Elevation & surfaces" },
  { id: "vanilla", label: "Vanilla", description: "Plain CSS variables" },
];

const viewportOptions: {
  id: ViewportId;
  label: string;
  icon: ComponentType<{ className?: string }>;
  description: string;
  width: number;
}[] = [
  { id: "desktop", label: "Desktop", icon: Monitor, description: "1440px", width: 1280 },
  { id: "tablet", label: "Tablet", icon: Tablet, description: "834px", width: 834 },
  { id: "mobile", label: "Mobile", icon: Smartphone, description: "390px", width: 390 },
];

const viewportClassMap: Record<ViewportId, string> = {
  desktop: "max-w-[1100px]",
  tablet: "max-w-[834px]",
  mobile: "max-w-[420px]",
};

function useSelectedDemo(): ComponentDemo | undefined {
  const selectedComponentId = useAppStore((state) => state.selectedComponentId);
  return useMemo(
    () => componentDemos.find((item) => item.id === selectedComponentId),
    [selectedComponentId],
  );
}

export function AppShell() {
  const {
    selectedComponentId,
    setSelectedComponentId,
    searchTerm,
    setSearchTerm,
    theme,
    setTheme,
    viewport,
    setViewport,
    pinnedComponents,
    togglePinnedComponent,
  } = useAppStore();

  useEffect(() => {
    if (!selectedComponentId && componentDemos.length) {
      setSelectedComponentId(componentDemos[0].id);
    }
  }, [selectedComponentId, setSelectedComponentId]);

  const filtered = useMemo(() => {
    if (!searchTerm.trim()) {
      return componentDemos;
    }
    const query = searchTerm.trim().toLowerCase();
    return componentDemos.filter((demo) =>
      [demo.name, demo.description, demo.category, ...demo.tags]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [searchTerm]);

  const selectedDemo = useSelectedDemo();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-50 text-gray-900">
      <aside className="hidden w-[320px] shrink-0 border-r border-gray-200 bg-white lg:flex lg:flex-col">
        <div className="border-b border-gray-200 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            UIXBase
          </p>
          <h1 className="text-xl font-semibold text-gray-900">Component Library</h1>
          <p className="mt-1 text-xs text-gray-500">
            Build once, preview everywhere—guided by Toss design language.
          </p>
        </div>
        <div className="border-b border-gray-100 px-6 py-4">
          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search components"
              aria-label="Search components"
              className="h-6 w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-6">
            {navCategories.map((category) => {
              const items = filtered.filter((demo) =>
                category.items.includes(demo.id),
              );
              if (!items.length) return null;
              return (
                <div key={category.id} className="space-y-3">
                  <p className="px-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    {category.title}
                  </p>
                  <ul className="space-y-1">
                    {items.map((demo) => {
                      const isActive = demo.id === selectedComponentId;
                      const pinned = pinnedComponents.includes(demo.id);
                      return (
                        <li key={demo.id}>
                          <button
                            onClick={() => setSelectedComponentId(demo.id)}
                            className={clsx(
                              "group flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition",
                              isActive
                                ? "bg-brand-light text-brand-primary shadow-inner"
                                : "text-gray-600 hover:bg-gray-100",
                            )}
                          >
                            <span className="flex-1 truncate font-medium">
                              {demo.name}
                            </span>
                            <span
                              onClick={(event) => {
                                event.stopPropagation();
                                togglePinnedComponent(demo.id);
                              }}
                              className={clsx(
                                "rounded-md p-1 transition",
                                pinned
                                  ? "text-brand-primary"
                                  : "text-gray-400 hover:text-gray-600",
                              )}
                              aria-label={
                                pinned ? "Unpin component" : "Pin component"
                              }
                            >
                              {pinned ? (
                                <Star className="h-4 w-4" />
                              ) : (
                                <StarOff className="h-4 w-4" />
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </nav>
      </aside>

      <main className="flex flex-1 flex-col overflow-hidden">
        <header className="flex flex-col gap-4 border-b border-gray-200 bg-white/80 px-6 py-4 backdrop-blur lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Preview
            </p>
            <h2 className="text-2xl font-semibold text-gray-900">
              {selectedDemo?.name ?? "Select a component"}
            </h2>
            {selectedDemo && (
              <p className="max-w-2xl text-sm text-gray-600">
                {selectedDemo.description}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <fieldset className="flex rounded-lg border border-gray-200 bg-gray-50 p-1">
              {themeOptions.map((option) => {
                const isActive = theme === option.id;
                return (
                  <button
                    key={option.id}
                    className={clsx(
                      "rounded-md px-3 py-1.5 text-sm font-medium transition",
                      isActive ? "bg-white text-brand-primary shadow-sm" : "text-gray-600 hover:text-gray-900",
                    )}
                    onClick={() => setTheme(option.id)}
                    aria-pressed={isActive}
                  >
                    {option.label}
                  </button>
                );
              })}
            </fieldset>
            <fieldset className="flex rounded-lg border border-gray-200 bg-gray-50 p-1">
              {viewportOptions.map((option) => {
                const isActive = viewport === option.id;
                return (
                  <button
                    key={option.id}
                    className={clsx(
                      "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition",
                      isActive ? "bg-white text-brand-primary shadow-sm" : "text-gray-600 hover:text-gray-900",
                    )}
                    onClick={() => setViewport(option.id)}
                    title={option.description}
                    aria-pressed={isActive}
                  >
                    <option.icon className="h-4 w-4" />
                    {option.label}
                  </button>
                );
              })}
            </fieldset>
          </div>
        </header>

        <section className="flex flex-1 flex-col gap-6 overflow-y-auto bg-gray-50 px-6 py-6">
          {selectedDemo ? (
            <article className="space-y-6">
              <ComponentPreviewCard demo={selectedDemo} theme={theme} viewport={viewport} />
              <UsagePanel demo={selectedDemo} />
              <CodePanel demo={selectedDemo} />
              <GuidelinePanel demo={selectedDemo} />
            </article>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white/60 py-24 text-center">
              <p className="text-lg font-semibold text-gray-700">
                Select a component to explore its preview and code.
              </p>
              <p className="mt-2 max-w-md text-sm text-gray-500">
                Browse categories on the left to discover Toss-inspired interface
                elements, templates, and plugins.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function ComponentPreviewCard({
  demo,
  theme,
  viewport,
}: {
  demo: ComponentDemo;
  theme: ThemeId;
  viewport: ViewportId;
}) {
  const frameWidth = viewportOptions.find((item) => item.id === viewport)?.width ?? 1280;
  return (
    <div
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card"
      data-component={demo.id}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Live preview</h3>
          <p className="text-sm text-gray-500">
            Responsive frame simulating {viewport} viewport ({frameWidth}px).
          </p>
        </div>
        <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-primary">
          {theme.toUpperCase()} Theme
        </span>
      </div>
      <div className="flex justify-center">
        <div
          className={clsx(
            "w-full rounded-xl border border-gray-200 bg-gray-50 p-6",
            viewportClassMap[viewport],
          )}
          data-preview-surface
        >
          <div
            className="rounded-[calc(var(--radius-lg)-4px)] bg-white p-6 shadow-card"
            data-framework={theme}
          >
            <demo.preview theme={theme} />
          </div>
        </div>
      </div>
    </div>
  );
}

function CodePanel({ demo }: { demo: ComponentDemo }) {
  const { codeFramework, setCodeFramework } = useAppStore();
  const frameworks = useMemo(() => {
    const unique = Array.from(
      new Set(["shared", ...demo.frameworks]),
    ) as ("shared" | ThemeId)[];
    return unique;
  }, [demo.frameworks]);
  const samples = demo.code.filter((sample) =>
    sample.framework === codeFramework ||
    (codeFramework === "shared" && sample.framework === "shared"),
  );

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Code playground</h3>
          <p className="text-sm text-gray-500">
            Switch frameworks to inspect HTML, CSS variables, or React snippets.
          </p>
        </div>
        <div className="flex gap-2">
          {frameworks.map((id) => (
            <button
              key={id}
              onClick={() => setCodeFramework(id)}
              className={clsx(
                "rounded-md border px-3 py-1 text-sm font-medium transition",
                codeFramework === id
                  ? "border-brand-primary bg-brand-light text-brand-primary"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300",
              )}
              aria-pressed={codeFramework === id}
            >
              {id === "shared" ? "Shared" : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <CodeSampleList samples={samples.length ? samples : demo.code} />
    </div>
  );
}

function CodeSampleList({
  samples,
}: {
  samples: ComponentDemo["code"];
}) {
  return (
    <div className="grid gap-4">
      {samples.map((sample) => (
        <div key={sample.id} className="overflow-hidden rounded-xl border border-gray-200">
          <header className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <span>
              {sample.label} · {sample.language.toUpperCase()}
            </span>
            <CopyButton value={sample.value} />
          </header>
          <CodeBlock value={sample.value} language={sample.language} />
        </div>
      ))}
    </div>
  );
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch (error) {
          console.error("Copy failed", error);
        }
      }}
      className="rounded-md border border-gray-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gray-600 transition hover:border-brand-primary hover:text-brand-primary"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function GuidelinePanel({ demo }: { demo: ComponentDemo }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
        <h3 className="text-lg font-semibold text-gray-900">
          Design principles
        </h3>
        <ul className="mt-4 space-y-3 text-sm text-gray-600">
          {demo.designGuidelines.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
        <h3 className="text-lg font-semibold text-gray-900">
          Accessibility
        </h3>
        <ul className="mt-4 space-y-3 text-sm text-gray-600">
          {demo.accessibilityNotes.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-success" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function UsagePanel({ demo }: { demo: ComponentDemo }) {
  const { usage } = demo;
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Usage Tutorial</h3>
          <p className="text-sm text-gray-600">{usage.intro}</p>
        </div>
      </header>
      <ol className="space-y-3 text-sm text-gray-700">
        {usage.steps.map((step, index) => (
          <li key={step} className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-light text-xs font-semibold text-brand-primary">
              {index + 1}
            </span>
            <span dangerouslySetInnerHTML={{ __html: step }} />
          </li>
        ))}
      </ol>
      {(usage.note || usage.resources?.length) && (
        <div className="mt-5 grid gap-4 lg:grid-cols-[2fr,1fr]">
          {usage.note && (
            <div className="rounded-lg bg-brand-light/60 p-4 text-sm text-gray-700">
              <strong className="text-brand-primary">TIP.</strong> {usage.note}
            </div>
          )}
          {usage.resources && usage.resources.length > 0 && (
            <ul className="space-y-2 rounded-lg border border-gray-200 p-4 text-sm text-gray-600">
              {usage.resources.map((resource) => (
                <li key={resource.href} className="flex flex-col">
                  <a
                    href={resource.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-brand-primary hover:underline"
                  >
                    {resource.label}
                  </a>
                  {resource.description && <span>{resource.description}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
