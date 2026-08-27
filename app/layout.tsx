import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Louenes | Unlimited Design Subscription",
  description:
    "Unlimited design subscription for founders and fast-moving teams who need brand, website, and product design on repeat.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
