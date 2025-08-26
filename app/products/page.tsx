"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Filters from "@/components/Filters";
import Breadcrumbs from "@/components/BreadCrumbs";
import Carousel from "@/components/Carousal";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import CategoryDonut from "@/components/CategoryDonut";
import Pagination from "@/components/Pagination";
import ProductTable from "@/components/ProductsTable";
import SuppliersPage from "app/suppliers/page";
import ErrorBoundary from "@/components/ErrorBoundary";

type ProductItem = {
  id: string;
  [key: string]: any;
};

export default function ProductsPage() {
  const [data, setData] = useState<any>(null);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [order, setOrder] = useState("desc");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"products" | "suppliers">(
    "products"
  );

  useEffect(() => {
    if (activeTab !== "products") return;
    const fetchData = async () => {
      const params = new URLSearchParams({
        page: page.toString(),
        pageSize: "9",
        search,
        category,
        status,
        sort,
        order,
      });
      const res = await fetch(`/api/products?${params.toString()}`);
      const json = await res.json();
      setData({
        items: json.data,
        total: json.total,
        page: json.page,
        limit: json.limit,
        totalPages: Math.ceil(json.total / json.limit),
        facets: json.facets,
      });
    };
    fetchData();
  }, [page, search, category, status, sort, order]);
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  if (!data) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="container mx-auto px-4 py-6">
      <Breadcrumbs category={category} />

      <Carousel />
      <ErrorBoundary>
        <div className="flex gap-4 border-b mb-6">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 -mb-px border-b-2 ${
              activeTab === "products"
                ? "border-blue-600 text-blue-600 font-semibold"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab("suppliers")}
            className={`px-4 py-2 -mb-px border-b-2 ${
              activeTab === "suppliers"
                ? "border-blue-600 text-blue-600 font-semibold"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Suppliers
          </button>
        </div>
        {activeTab === "products" ? (
          <>
            <div className="flex flex-wrap items-center justify-between my-8 gap-3">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border px-3 py-2 rounded-lg w-full md:w-1/2 dark:bg-gray-800 dark:text-white"
              />
              <div className="flex gap-2">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="border px-3 py-2 rounded-lg dark:bg-gray-800 dark:text-white"
                >
                  <option value="newest">Newest</option>
                  <option value="price">Price</option>
                  <option value="stock">Stock</option>
                </select>
                <select
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                  className="border px-3 py-2 rounded-lg dark:bg-gray-800 dark:text-white"
                >
                  <option value="desc">Desc</option>
                  <option value="asc">Asc</option>
                </select>
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setViewMode("cards")}
                    className={`px-3 py-2 rounded-lg ${
                      viewMode === "cards"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 dark:bg-gray-700"
                    }`}
                  >
                    Card View
                  </button>
                  <button
                    onClick={() => setViewMode("table")}
                    className={`px-3 py-2 rounded-lg ${
                      viewMode === "table"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 dark:bg-gray-700"
                    }`}
                  >
                    Table View
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Sidebar */}
              <div className="md:col-span-1 space-y-6">
                <Filters
                  categories={data.facets.categories}
                  statuses={data.facets.statuses}
                  selectedCategory={category}
                  selectedStatus={status}
                  onCategoryChange={setCategory}
                  onStatusChange={setStatus}
                  total={data.total}
                />
                <CategoryDonut categories={data.facets.categories} />
              </div>

              {/* Products Section */}
              <div className="md:col-span-3">
                <div className="flex flex-wrap gap-2 mb-4">
                  {category && (
                    <span
                      onClick={() => setCategory("")}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full cursor-pointer"
                    >
                      {category} ✕
                    </span>
                  )}
                  {status && (
                    <span
                      onClick={() => setStatus("")}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded-full cursor-pointer"
                    >
                      {status} ✕
                    </span>
                  )}
                  {(category || status) && (
                    <button
                      onClick={() => {
                        setCategory("");
                        setStatus("");
                      }}
                      className="px-3 py-1 text-sm text-gray-500 underline"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {/* Product Grid */}
                {viewMode === "cards" ? (
                  <motion.div
                    initial="hidden"
                    animate="show"
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: { staggerChildren: 0.1 },
                      },
                    }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center"
                  >
                    {data?.items?.map((item: ProductItem) => (
                      <motion.div
                        key={item.id}
                        variants={{
                          hidden: { opacity: 0 },
                          show: { opacity: 1 },
                        }}
                        className="w-full max-w-sm"
                      >
                        <ProductCard
                          item={item}
                          onView={() => setSelectedId(item.id)}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <ProductTable products={data.items} />
                )}
              </div>
            </div>

            {/* Product Modal */}
            <ProductModal id={selectedId} onClose={() => setSelectedId(null)} />
            <Pagination
              page={page}
              limit={data.limit}
              total={data.total}
              onChange={setPage}
            />
          </>
        ) : (
          <SuppliersPage />
        )}
      </ErrorBoundary>
    </div>
  );
}
