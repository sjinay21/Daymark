import { Inter } from "next/font/google";

import { CustomToaster } from "@/components/ui/Toast";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", });

export const metadata = {
  title: "Daymark - Task & Daily Work Tracker",
  description:
    "Organize daily tasks, track priorities and due dates, and monitor progress with Daymark.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable}`}>
      <body className="min-h-full bg-white text-[#03045E]">
        <CustomToaster />
        {children}
      </body>
    </html>
  );
}
