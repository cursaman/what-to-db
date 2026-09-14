import type { Metadata } from "next";
import { Noto_Sans_KR, Space_Grotesk } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "what-to-db | Supabase로 시작하는 데이터베이스",
  description:
    "홈페이지를 만들며 배우는 초보자용 데이터베이스 수업. Supabase 회원가입을 직접 구현해보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body className={`${notoSansKr.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
