import { Product } from "@/types";

let _products: Product[] | null = null;

export async function db() {
  if (!_products) {
    // fetch from DummyJSON (100 products with images, stock, etc.)
    const res = await fetch("https://dummyjson.com/products?limit=100");
    const json = await res.json();

    _products = json.products.map((p: any) => ({
      id: String(p.id),
      name: p.title,
      price: p.price,
      stock: p.stock,
      category: p.category,
      status: p.stock === 0 ? "out-of-stock" : "active",
      vendor: p.brand || "Unknown Vendor",
      description: p.description,
      createdAt: new Date().toISOString(),
      image: Array.isArray(p.images) ? p.images[0] : p.thumbnail,
    }));
  }
  return _products!;
}

export function setDb(next: Product[]) {
  _products = next;
}
