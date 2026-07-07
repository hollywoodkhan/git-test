import "./globals.css";

export const metadata = {
  title: "Vercel Next Sample",
  description: "A small Next.js app for testing Vercel deployments",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
