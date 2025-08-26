"use client";
import { useEffect, useState } from "react";
import StatusBadge from "./StatusBadge";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/types";

export default function ProductModal({
  id,
  onClose,
}: {
  id: string | null;
  onClose: () => void;
}) {
  const [data, setData] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!id) return;
    setData(null);
    setError(null);
    fetch(`/api/products/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error((await res.json()).error || "Failed");
        return res.json();
      })
      .then(setData)
      .catch((e) => setError(e.message));
  }, [id]);

  return (
    <AnimatePresence>
      {id && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl max-w-2xl w-full overflow-hidden"
          >
            <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-800">
              <h3 className="text-lg font-semibold">Product Details</h3>
              <button className="btn-outline" onClick={onClose}>
                Close
              </button>
            </div>
            <div className="p-4">
              {!data && !error && <div className="skeleton h-40 w-full" />}
              {error && <div className="text-red-600">{error}</div>}
              {data && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <img
                    src={data.image}
                    alt={data.name}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <div className="space-y-2">
                    <h4 className="text-xl font-semibold">{data.name}</h4>
                    <StatusBadge status={data.status} />
                    <div className="text-2xl font-bold">
                      ₹ {data.price.toFixed(2)}
                    </div>
                    <div className="text-sm text-gray-500">
                      Vendor: {data.vendor}
                    </div>
                    <div className="text-sm text-gray-500">
                      Category: {data.category}
                    </div>
                    <div className="text-sm text-gray-500">
                      Stock: {data.stock}
                    </div>
                    <p className="mt-2">{data.description}</p>
                    <div className="text-xs text-gray-400">
                      Created: {new Date(data.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
