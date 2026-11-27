import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AuthProvider } from "@/components/providers/AuthProvider";
import type { Metadata } from "next";
import { Figtree, Syne } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Gather — Find the night. Book the seat.",
    template: "%s · Gather",
  },
  description:
    "Browse events, book tickets, and manage gatherings. A client-side event booking portfolio app.",
  openGraph: {
    title: "Gather",
    description: "Find the night. Book the seat.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <AuthProvider>
          <Suspense
            fallback={
              <div className="h-16 border-b border-line bg-paper/90" />
            }
          >
            <Header />
          </Suspense>
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
