export type ProductStatus = 'active' | 'out-of-stock' | 'archived'
export type Category =
  | 'Respirators'
  | 'Helmets'
  | 'Gloves'
  | 'Safety Glasses'
  | 'Hearing Protection'
  | 'Hi-Vis'
  | 'Footwear'

export interface Product {
  id: string
  name: string
  price: number
  stock: number
  category: Category
  status: ProductStatus
  vendor: string
  description: string
  createdAt: string // ISO datestring
  image: string
}

export interface ListResponse {
  data: Product[]
  total: number
  page: number
  limit: number
  facets: {
    categories: Record<string, number>
    statuses: Record<string, number>
  }
}
