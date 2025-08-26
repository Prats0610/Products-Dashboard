"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-800 text-white px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <Link href="/products" className="hover:underline">
          Products
        </Link>
        <Link href="/suppliers" className="hover:underline">
          Suppliers
        </Link>
        <Link href="/services" className="hover:underline">
          Services
        </Link>
        <Link href="/marketplace" className="hover:underline">
          RFQ Marketplace
        </Link>
      </div>
      <div className="flex gap-4">
        <button className="px-3 py-1 rounded bg-white text-blue-800">
          Register
        </button>
        <button className="px-3 py-1 rounded border border-white">Login</button>
      </div>
    </nav>
  );
}
