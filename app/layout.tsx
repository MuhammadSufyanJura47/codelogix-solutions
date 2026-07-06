import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://codelogixsolutions.vercel.app"),
  title: {
    default: "CODELOGIX Solutions | Affordable Online Tech Courses",
    template: "%s | CODELOGIX Solutions",
  },
  description:
    "CODELOGIX Solutions offers affordable online tech courses, practical projects, certificates, and free online internship opportunities.",
  keywords: [
    "CODELOGIX Solutions",
    "online courses Pakistan",
    "affordable tech courses",
    "online internship",
    "web development course",
    "programming courses",
    "AI courses",
    "graphic design course",
  ],
  authors: [{ name: "CODELOGIX Solutions" }],
  creator: "CODELOGIX Solutions",
  publisher: "CODELOGIX Solutions",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CODELOGIX Solutions",
    description:
      "Affordable online tech courses with practical learning and free internship opportunities.",
    url: "/",
    siteName: "CODELOGIX Solutions",
    images: [
      {
        url: "/codelogix-logo.png",
        width: 1200,
        height: 630,
        alt: "CODELOGIX Solutions Logo",
      },
    ],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CODELOGIX Solutions",
    description:
      "Affordable online tech courses with practical learning and free internship opportunities.",
    images: ["/codelogix-logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/codelogix-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}