"use client";
import { useEffect, useState } from "react";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSuppliers() {
      try {
        // DummyJSON gives "users" which we map to suppliers
        const res = await fetch("https://dummyjson.com/users?limit=10");
        const json = await res.json();
        const mapped = json.users.map((u: any) => ({
          id: u.id,
          name: `${u.firstName} ${u.lastName}`,
          location: u.address.city,
          products: Math.floor(Math.random() * 200), // fake product count
        }));
        setSuppliers(mapped);
      } catch (err) {
        console.error("Failed to fetch suppliers", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSuppliers();
  }, []);

  if (loading) return <p className="text-center py-6">Loading suppliers...</p>;

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">Suppliers</h2>
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Location</th>
              <th className="px-4 py-2 text-left">Products</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((s) => (
              <tr
                key={s.id}
                className="border-t border-gray-200 dark:border-gray-700"
              >
                <td className="px-4 py-2">{s.name}</td>
                <td className="px-4 py-2">{s.location}</td>
                <td className="px-4 py-2">{s.products}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
