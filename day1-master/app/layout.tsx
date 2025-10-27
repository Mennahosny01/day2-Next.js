import "./globals.css";
import { Tajawal } from "next/font/google";
import ClientLayout from "./ClientLayout"; 

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
});

export const metadata = {
  title: "My Website",
  description: "Simple Next.js site",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`min-h-screen flex flex-col ${tajawal.className}`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
