import "@fontsource/anton/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";
import "@fontsource/caveat/700.css";
import "./globals.css";

export const metadata = {
  title: "Ayush Chaudhary — Portfolio",
  description: "Ayush Chaudhary — AI & ML Engineer in the making. B.Tech CSE (AI & ML) at SRM IST.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
