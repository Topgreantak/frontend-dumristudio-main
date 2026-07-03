import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { Header } from "@/components/Header";
import { ThemeScript } from "@/components/ThemeScript";

const prompt = Prompt({ subsets: ["latin", "thai"], weight: ["300", "400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "DumriStudio — ดำริห์สตูดิโอ",
  description: "บทความ เว็บบอร์ด ข่าวสาร และผลงานของ DumriStudio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="th">
        <body className={prompt.className}>
          <ThemeScript />
          <Header />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
