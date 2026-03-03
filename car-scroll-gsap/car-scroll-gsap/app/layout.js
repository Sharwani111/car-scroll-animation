import "./globals.css";   

export const metadata = {
  title: "Car Scroll Animation",
  description: "GSAP Scroll Animation with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}