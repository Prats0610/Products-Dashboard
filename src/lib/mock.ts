import { Product, Category, ProductStatus } from "../types";

const categories: Category[] = [
  "Respirators",
  "Helmets",
  "Gloves",
  "Safety Glasses",
  "Hearing Protection",
  "Hi-Vis",
  "Footwear",
];
const vendors = [
  "3M",
  "Honeywell",
  "Uvex",
  "MSA",
  "Ansell",
  "Kimberly-Clark",
  "Dräger",
  "Caterpillar",
];

const imgs: Record<Category, string> = {
  Respirators:
    "https://images.unsplash.com/photo-1585779034823-7e9ac8faec70?q=80&w=800&auto=format&fit=crop",
  Helmets:
    "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=800&auto=format&fit=crop",
  Gloves:
    "https://images.unsplash.com/photo-1593638164278-8a85eaa68c74?q=80&w=800&auto=format&fit=crop",
  "Safety Glasses":
    "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=800&auto=format&fit=crop",
  "Hearing Protection":
    "https://images.unsplash.com/photo-1594834749743-b01cede0a4e6?q=80&w=800&auto=format&fit=crop",
  "Hi-Vis":
    "https://images.unsplash.com/photo-1576186726116-6c1f4e1bdb75?q=80&w=800&auto=format&fit=crop",
  Footwear:
    "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=800&auto=format&fit=crop",
};

const rand = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T>(arr: T[]) => arr[rand(0, arr.length - 1)];

function titleFor(cat: Category) {
  const map = {
    Respirators: "Half Face Respirator",
    Helmets: "Safety Helmet",
    Gloves: "Nitrile Coated Gloves",
    "Safety Glasses": "Anti-fog Safety Glasses",
    "Hearing Protection": "Earmuff Hearing Protector",
    "Hi-Vis": "Hi-Vis Reflective Jacket",
    Footwear: "Steel Toe Safety Shoes",
  } as const;
  return map[cat];
}

export function seedProducts(count = 80): Product[] {
  const now = Date.now();
  const items: Product[] = [];
  for (let i = 0; i < count; i++) {
    const category = pick(categories);
    const status: ProductStatus = pick(["active", "out-of-stock", "archived"]);
    const createdAt = new Date(
      now - rand(0, 1000 * 60 * 60 * 24 * 120)
    ).toISOString();
    const vendor = pick(vendors);
    items.push({
      id: (i + 1).toString(),
      name: `${vendor} ${titleFor(category)} ${rand(100, 999)}`,
      price: parseFloat((rand(1999, 19999) / 100).toFixed(2)),
      stock: rand(0, 300),
      category,
      status,
      vendor,
      description: `High quality ${category} from ${vendor}.`,
      createdAt,
      image: imgs[category],
    });
  }
  // newest first default
  return items.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
