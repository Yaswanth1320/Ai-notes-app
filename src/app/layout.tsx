import type { Metadata } from "next";
import "../styles/globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import { Comfortaa } from "next/font/google";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import NoteProvider from "@/providers/NoteProvider";

const comfortaa = Comfortaa({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Notes App",
  description: "A simple AI-powered notes application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${comfortaa.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div>
            <Navbar />
            <NoteProvider>
              <main className="overflow-hidden">
                <SidebarProvider>
                  <AppSidebar />
                  {children}
                </SidebarProvider>
              </main>
              <Toaster
                style={{
                  fontFamily: comfortaa.style.fontFamily,
                  padding: "4px 16px",
                }}
              />
            </NoteProvider>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
