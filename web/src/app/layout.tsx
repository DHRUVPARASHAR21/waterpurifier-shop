import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Water Purifier Store",
  description: "Buy RO Water Purifiers, filter cartridges and more",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-6xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
