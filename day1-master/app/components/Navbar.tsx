"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-gray-800 text-white px-8 py-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold">
        MyShop
      </Link>

      <ul className="flex gap-6 text-lg">
        <li>
          <Link
            href="/"
            className={`hover:text-pink-4000 ${
              pathname === "/" && "text-pink-400 font-semibold"
            }`}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            href="/about"
            className={`hover:text-pink-400 ${
              pathname === "/about" && "text-pink-400 font-semibold"
            }`}
          >
            About
          </Link>
        </li>

        <li>
          <Link
            href="/contact"
            className={`hover:text-pink-400 ${
              pathname === "/contact" && "text-pink-400 font-semibold"
            }`}
          >
            Contact
          </Link>
        </li>

        <li>
          <Link
            href="/products"
            className={`hover:text-pink-400 ${
              pathname === "/products" && "text-pink-400 font-semibold"
            }`}
          >
            Products
          </Link>
        </li>

        <li>
          <Link
            href="/login"
            className={`hover:text-pink-400 ${
              pathname === "/login" && "text-pink-400 font-semibold"
            }`}
          >
            Login
          </Link>
        </li>
            <li>
          <Link
            href="/Users"
            className={`hover:text-pink-400 ${
              pathname === "/Users" && "text-pink-400 font-semibold"
            }`}
          >
            ISR
          </Link>
        </li>

      </ul>
    </nav>
  );
}
