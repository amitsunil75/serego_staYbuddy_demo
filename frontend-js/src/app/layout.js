import { DM_Sans, Poppins } from "next/font/google";
import { ToastContainer } from "@/components/ui/Toast";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "StayBuddy — Hotel Front Office",
  description: "Hotel Front Office Administration Panel — JavaScript scaffold with Zustand",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${poppins.variable} h-full`}>
      <body className="min-h-full antialiased">
        <ToastContainer />
        {children}
      </body>
    </html>
  );
}
