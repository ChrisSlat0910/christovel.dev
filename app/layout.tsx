import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/syne";
import "./globals.css";
import { siteUrl } from "@/lib/site";

const title = "Christovel Slat | Frontend-Focused Developer";
const description = "Christovel Slat builds web applications with React, Next.js, and TypeScript. Explore selected marketplace, tourism, and mobile projects.";

export const metadata: Metadata = {
  title,
  description,
  ...(siteUrl && {
    metadataBase: siteUrl,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      title,
      description,
      url: "/",
      images: [{ url: "/Profesional_1.jpeg", alt: "Christovel Slat" }],
    },
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
