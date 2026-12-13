import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { MediConnectProvider } from "@/lib/store/MediConnectStore";
import { RegisterSW } from "@/components/pwa/RegisterSW";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediConnect — Doctor Discovery & Hospital Management",
  description:
    "Find verified doctors and nearby clinics, book appointments in minutes, and manage healthcare seamlessly.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MediConnect",
  },
  icons: {
    icon: "/logo-mark.svg",
    apple: "/logo-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="spatial-canvas min-h-screen antialiased">
        <RegisterSW />
        <ThemeProvider>
          <MediConnectProvider>{children}</MediConnectProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
