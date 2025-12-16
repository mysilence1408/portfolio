import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ScrollToTop from "./utils/ScrollToTop";
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://naeemkomeilipoor.com"),
  title: {
    default: "Naeem Komeilipoor - Entrepreneur, Innovator, Scientist, Artist",
    template:
      "%s - Naeem Komeilipoor - Entrepreneur, Innovator, Scientist, Artist",
  },
  description:
    "Discover my work and latest projects, showcasing creativity and innovation across various fields. Explore insights into arts, technology, and entrepreneurship. Join me on this journey of exploration and inspiration!",
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Suspense>
          <ScrollToTop>{children}</ScrollToTop>
        </Suspense>
      </body>
    </html>
  );
}
