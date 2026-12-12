import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/syne";
import "./globals.css";
import { professionalTitle } from "@/lib/profile";
import { siteUrl } from "@/lib/site";

const title = "Christovel Clever Slat | " + professionalTitle;
const description = "Portfolio of Christovel Clever Slat, a software engineer and full-stack developer in Manado, Indonesia. Explore web and mobile projects, technical skills, and work experience.";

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
