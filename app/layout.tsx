import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Remoka — Stay in the game",
  description: "Track your Roblox online streak, explore your activity, and compete with the community.",
  applicationName: "Remoka",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#09090b", colorScheme: "dark light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
