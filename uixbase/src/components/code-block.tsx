"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";

const MonacoEditor = dynamic(async () => (await import("@monaco-editor/react")).default, {
  ssr: false,
  loading: () => (
    <div className="flex h-[240px] items-center justify-center bg-gray-900 text-xs text-gray-400">
      Loading editor…
    </div>
  ),
});

const languageMap: Record<string, string> = {
  html: "html",
  css: "css",
  jsx: "javascript",
  tsx: "typescript",
  vue: "html",
  json: "json",
};

export function CodeBlock({
  value,
  language,
}: {
  value: string;
  language: string;
}) {
  const editorLanguage = useMemo(() => languageMap[language] ?? "typescript", [language]);

  return (
    <MonacoEditor
      height={280}
      defaultLanguage={editorLanguage}
      theme="vs-dark"
      value={value}
      options={{
        readOnly: true,
        minimap: { enabled: false },
        fontSize: 13,
        lineHeight: 20,
        fontFamily: "var(--font-mono)",
        scrollBeyondLastLine: false,
        automaticLayout: true,
      }}
    />
  );
}
