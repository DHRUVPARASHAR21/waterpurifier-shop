import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-blue-600">
        WaterPurifier Store
      </Link>

      <div className="flex gap-6 text-gray-700 font-medium">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/quote">Get Quote</Link>
        <Link href="/service">Service Request</Link>
      </div>
    </nav>
  );
}
