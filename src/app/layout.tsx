// app/layout.tsx

import "./globals.css";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import { Providers } from "./Providers"; // ✅ Import the client wrapper

export const metadata = {
  title: "hulu_guzo_admin",
  description:
    "The Hulu Guzo Admin App empowers administrators to efficiently manage, monitor, and oversee regional bus services across all regions of Ethiopia",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow pb-3">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
