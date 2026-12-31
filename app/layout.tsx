
import "./globals.css";

export const metadata = {
  title: "OSBERT BOT",
  description: "Your WhatsApp Automation Platform"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
