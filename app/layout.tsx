import { whatsapp } from "./shop";
import { CartProvider } from "./products/[slug]/Checkout";
import { Phone } from "lucide-react";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";

export const metadata = {
  title: "Twistyy.craft | Handmade Forever Flowers",
  description:
    "Discover handmade pipe-cleaner flowers, keychains and bespoke bouquets.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
        <a
          className="chat"
          href={whatsapp()}
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Phone size={21} fill="currentColor" /> <span>WhatsApp</span>
        </a>
      </body>
    </html>
  );
}
