"use client";
import { Product } from "@/types";
import StatusBadge from "./StatusBadge";

export default function ProductTable({ products }: { products: Product[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200 dark:border-gray-700 rounded-lg">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Price</th>
            <th className="px-4 py-2 text-left">Stock</th>
            <th className="px-4 py-2 text-left">Category</th>
            <th className="px-4 py-2 text-left">Status</th>
            <th className="px-4 py-2 text-left">Vendor</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr
              key={p.id}
              className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <td className="px-4 py-2">{p.name}</td>
              <td className="px-4 py-2">₹ {p.price}</td>
              <td className="px-4 py-2">{p.stock}</td>
              <td className="px-4 py-2 capitalize">{p.category}</td>
              <td className="px-4 py-2">
                <StatusBadge status={p.status} />
              </td>
              <td className="px-4 py-2">{p.vendor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
