"use client";
import Link from "next/link";

type BreadcrumbsProps = {
  category?: string;
};

export default function Breadcrumbs({ category }: BreadcrumbsProps) {
  return (
    <nav className="text-sm text-gray-600 dark:text-gray-300 mb-4">
      <ol className="flex space-x-2">
        <li>
          <Link href="/" className="hover:underline">
            Home
          </Link>
        </li>
        <li>/</li>
        <li>
          <Link href="/products" className="hover:underline">
            Products
          </Link>
        </li>
        {category && (
          <>
            <li>/</li>
            <li className="capitalize">{category}</li>
          </>
        )}
      </ol>
    </nav>
  );
}
