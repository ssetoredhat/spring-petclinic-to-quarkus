import type { Metadata } from "next";
import { Varela_Round, Montserrat } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/petclinic.scss";
import "./globals.css";
import Layout from "@/components/layout/Layout";
import Providers from "./providers";

const varelaRound = Varela_Round({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-varela-round",
});

const montserrat = Montserrat({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "PetClinic :: a Spring Framework demonstration",
  description: "Spring PetClinic Sample Application with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${varelaRound.variable} ${montserrat.variable}`}>
      <body>
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}
