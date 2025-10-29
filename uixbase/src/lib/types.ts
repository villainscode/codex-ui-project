import type { ComponentType } from "react";

export type ThemeId = "tailwind" | "material" | "vanilla";
export type ViewportId = "desktop" | "tablet" | "mobile";

export interface CodeSample {
  id: string;
  label: string;
  language: "html" | "css" | "tsx" | "jsx" | "vue" | "json";
  framework: ThemeId | "shared";
  value: string;
}

export interface ComponentPreviewProps {
  theme: ThemeId;
}

export interface ComponentDemo {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  status?: "new" | "updated" | "beta";
  preview: ComponentType<ComponentPreviewProps>;
  code: CodeSample[];
  frameworks: ThemeId[];
  designGuidelines: string[];
  accessibilityNotes: string[];
  relatedIds?: string[];
  templateUsage?: string[];
  pluginUsage?: string[];
  usage: UsageGuide;
}

export interface UsageGuide {
  intro: string;
  steps: string[];
  resources?: Array<{
    label: string;
    href: string;
    description?: string;
  }>;
  note?: string;
}

export interface NavCategory {
  id: string;
  title: string;
  items: string[]; // references ComponentDemo ids
}

export interface TemplateMeta {
  id: string;
  title: string;
  description: string;
  components: string[];
  manifest: {
    type: "template" | "plugin";
    name: string;
    frameworks: (ThemeId | "react" | "vue" | "svelte")[];
    themes: (ThemeId | "dark" | "light")[];
  };
}
