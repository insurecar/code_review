import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Git Review",
  description: "AI code review for your GitHub pull requests.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
