import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import ThemeProvider from "@/components/ThemeProvider";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import IntroAnimation from "@/components/IntroAnimation";

export const metadata: Metadata = {
  title: "Prathamesh Thakur | Full Stack Developer",
  description:
    "Portfolio of Prathamesh Thakur — Aspiring Full Stack Developer skilled in MERN stack, Java, Python, and AI-powered development. Open to internships and opportunities.",
  keywords: [
    "Prathamesh Thakur",
    "Full Stack Developer",
    "MERN Stack",
    "React Developer",
    "Portfolio",
    "WCE Sangli",
  ],
  authors: [{ name: "Prathamesh Thakur" }],
  openGraph: {
    title: "Prathamesh Thakur | Full Stack Developer",
    description: "Next-gen portfolio showcasing projects, skills, and AI-powered interactions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="animated-gradient min-h-screen">
        <ThemeProvider>
          <IntroAnimation />
          <CustomCursor />
          <ScrollProgress />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#0f172a",
                color: "#e2e8f0",
                border: "1px solid rgba(34,211,238,0.3)",
              },
            }}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
