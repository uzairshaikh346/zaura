import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
});


export const metadata: Metadata = {
  title: "Zaura - Premium Jewellery Store | Exquisite Designs & Timeless Elegance",
  description: "Discover Zaura's exquisite collection of premium jewellery. From diamond rings to gold necklaces, experience timeless elegance with certified authentic pieces. Cash on Delivery available across Pakistan.",
  keywords: [
    "premium jewellery",
    "diamond rings",
    "gold necklaces",
    "jewellery store Pakistan",
    "luxury jewellery",
    "authentic jewellery",
    "bridal jewellery",
    "earrings",
    "bracelets",
    "cash on delivery",
    "Zaura jewellery"
  ],
  authors: [{ name: "Zaura Jewellers" }],
  creator: "Zaura",
  publisher: "Zaura Jewellers",
  icons: {
    icon: ["/favicon.ico?v=4"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <ToastProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <CartSidebar />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
