import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import "./globals.css";
import { ThemeScript } from "./ThemeScript";
import { MuiProviders } from "@app/theme/MuiProviders";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Mini Instagram",
  description: "A polished mini Instagram experience",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${inter.variable} ${playfair.variable}`}>
        <AppRouterCacheProvider options={{ key: "mui" }}>
          <MuiProviders>{children}</MuiProviders>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
