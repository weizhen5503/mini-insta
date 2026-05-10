"use client";

import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { createAppTheme } from "./createAppTheme";

function readDocumentTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function MuiProviders({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = React.useState<"light" | "dark">(readDocumentTheme);

  React.useEffect(() => {
    setMode(readDocumentTheme());
    const el = document.documentElement;
    const observer = new MutationObserver(() => {
      setMode(readDocumentTheme());
    });
    observer.observe(el, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const theme = React.useMemo(() => createAppTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
