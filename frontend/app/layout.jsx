import "./tokens.css";
import "./globals.css";

export const metadata = {
  title: "Case Notes",
  description: "A small detective-themed notes app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="ds-case-notes">{children}</body>
    </html>
  );
}
