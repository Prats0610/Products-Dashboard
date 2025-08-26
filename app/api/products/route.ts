import { listQuerySchema, applyListQuery, createProduct } from "@/lib/api";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const parse = listQuerySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parse.success) {
    return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
  }
  const data = await applyListQuery(parse.data);
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const required = [
      "name",
      "price",
      "stock",
      "category",
      "status",
      "vendor",
      "description",
      "image",
    ];
    for (const k of required)
      if (!(k in body)) {
        return NextResponse.json(
          { error: `Missing field ${k}` },
          { status: 400 }
        );
      }

    const created = await createProduct(body);
    return NextResponse.json(created, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}
