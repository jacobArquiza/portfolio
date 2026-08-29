import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "Jacob Arquiza",
  description: "Jacob Arquiza's portfolio",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="cupcake"
    >
      <body>{children}</body>
    </html>
  );
}