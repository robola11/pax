import type { Metadata } from "next";
import { Inder, Inter} from "next/font/google";
import "./globals.css";
import NavContainer from "@/components/Helper/Home/Navbar/NavContainer";
import Footer from "@/components/Helper/Home/Footer/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";


const font = Inter({
  weight:["100","200","300","400", "500", "600","700", "800"],
  subsets: ['latin']

})

export const metadata: Metadata = {
  title: "Pax Legal Consult",
  description: "Barristers & Solicitors",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className} antialiased bg-[#1f242c]`}
      >
        <NavContainer />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
