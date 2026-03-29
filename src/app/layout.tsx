import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "sush-V1",
  description: "A real-time voice agent digital twin built with Gemini Multimodal Live API. Conduct interviews with the AI version of Sushanth Shetty.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable}`}>
      <body className="bg-[#0a0a0b] text-[#f0f0f0] antialiased" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
        {children}
      </body>
    </html>
  );
}
