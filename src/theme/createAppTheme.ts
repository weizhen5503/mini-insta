import { createTheme } from "@mui/material/styles";

export function createAppTheme(mode: "light" | "dark") {
  const isLight = mode === "light";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isLight ? "#18181b" : "#fafafa",
        contrastText: isLight ? "#ffffff" : "#09090b",
      },
      secondary: {
        main: isLight ? "#0284c7" : "#38bdf8",
      },
      background: {
        default: isLight ? "#fafafa" : "#09090b",
        paper: isLight ? "#ffffff" : "#0f0f12",
      },
      divider: isLight ? "#e4e4e7" : "#27272a",
      text: {
        primary: isLight ? "#18181b" : "#fafafa",
        secondary: isLight ? "#71717a" : "#a1a1aa",
      },
      error: {
        main: isLight ? "#dc2626" : "#fca5a5",
      },
    },
    typography: {
      fontFamily:
        'var(--font-sans), ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
  });
}

