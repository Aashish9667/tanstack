import Providers from "./providers";
import "./globals.css";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="max-w-[1200px] mx-auto px-6 py-8">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
