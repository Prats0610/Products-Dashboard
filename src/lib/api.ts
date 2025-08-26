import { z } from "zod";
import { db, setDb } from "./db";
import { Product } from "@/types";

// Query schema validation
export const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(["createdAt", "price", "stock", "name"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  category: z.string().optional(),
  status: z.string().optional(),
  search: z.string().optional(),
});

// Apply filtering, sorting, pagination, and facet counts
export async function applyListQuery(params: z.infer<typeof listQuerySchema>) {
  const products = await db();
  let filtered = products.slice();

  // filtering
  filtered = filtered.filter((p) => {
    const okCat = params.category ? p.category === params.category : true;
    const okStatus = params.status ? p.status === params.status : true;
    const okSearch = params.search
      ? p.name.toLowerCase().includes(params.search.toLowerCase()) ||
        p.vendor.toLowerCase().includes(params.search.toLowerCase())
      : true;
    return okCat && okStatus && okSearch;
  });

  // facet counts
  const facets = {
    categories: {} as Record<string, number>,
    statuses: {} as Record<string, number>,
  };
  for (const p of filtered) {
    facets.categories[p.category] = (facets.categories[p.category] ?? 0) + 1;
    facets.statuses[p.status] = (facets.statuses[p.status] ?? 0) + 1;
  }

  // sorting
  filtered.sort((a, b) => {
    const key = params.sortBy;
    const va = a[key as keyof Product] as unknown as string | number;
    const vb = b[key as keyof Product] as unknown as string | number;
    if (va < vb) return params.sortOrder === "asc" ? -1 : 1;
    if (va > vb) return params.sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // pagination
  const start = (params.page - 1) * params.limit;
  const data = filtered.slice(start, start + params.limit);

  return {
    data,
    total: filtered.length,
    page: params.page,
    limit: params.limit,
    facets,
  };
}

// Get by ID
export async function getById(id: string) {
  const products = await db();
  const item = products.find((p) => p.id === id);
  return item || null;
}

// Create new product (adds to in-memory store)
export async function createProduct(input: Omit<Product, "id" | "createdAt">) {
  const products = await db();
  const nextId = (
    products.reduce((m, p) => Math.max(m, Number(p.id)), 0) + 1
  ).toString();
  const newP: Product = {
    ...input,
    id: nextId,
    createdAt: new Date().toISOString(),
  };
  setDb([newP, ...products]);
  return newP;
}

// Update product
export async function updateProduct(
  id: string,
  partial: Partial<Omit<Product, "id">>
) {
  const products = await db();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated: Product = { ...products[idx], ...partial };
  products[idx] = updated;
  setDb(products.slice());
  return updated;
}

// Delete product
export async function deleteProduct(id: string) {
  const products = await db();
  const next = products.filter((p) => p.id !== id);
  const removed = next.length !== products.length;
  if (removed) setDb(next);
  return removed;
}
