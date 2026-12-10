// import { DM_Sans, Fraunces, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google";
// import { cn } from "@/lib/utils";
import { CustomToaster } from "@/components/ui/Toast";
import "./globals.css";

/*
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});
*/

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Daymark - Task & Daily Work Tracker",
  description:
    "Organize daily tasks, track priorities and due dates, and monitor progress with Daymark.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      /*
      className={`h-full antialiased ${dmSans.variable} ${fraunces.variable} ${geistMono.variable}`}
      */
      className={`h-full antialiased ${inter.variable}`}
    >
      <body className="min-h-full bg-white text-[#03045E]">
        <CustomToaster />
        {children}
      </body>
    </html>
  );
}
