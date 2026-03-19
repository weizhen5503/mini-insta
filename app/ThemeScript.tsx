export function ThemeScript() {
  // Runs before React hydration to avoid theme flash.
  const code = `
(() => {
  try {
    const stored = localStorage.getItem("theme"); // "light" | "dark" | "system" | null
    const theme = stored ?? "system";
    const root = document.documentElement;
    const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolved = theme === "system" ? (systemDark ? "dark" : "light") : theme;
    root.dataset.theme = resolved;
  } catch {}
})();
`.trim();

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

