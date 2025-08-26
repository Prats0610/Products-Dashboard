'use client'
import { useEffect, useMemo, useState } from 'react'

type Props = {
  defaultSearch?: string
  defaultSortBy?: string
  defaultSortOrder?: 'asc'|'desc'
  onChange: (next: {search?: string, sortBy?: string, sortOrder?: 'asc'|'desc'}) => void
}

export default function SearchSortBar({ defaultSearch, defaultSortBy='createdAt', defaultSortOrder='desc', onChange }: Props) {
  const [q, setQ] = useState(defaultSearch ?? '')
  const [sortBy, setSortBy] = useState(defaultSortBy)
  const [sortOrder, setSortOrder] = useState<'asc'|'desc'>(defaultSortOrder)

  // debounce search
  useEffect(()=>{
    const id = setTimeout(()=>onChange({ search: q, sortBy, sortOrder }), 400)
    return ()=>clearTimeout(id)
  }, [q, sortBy, sortOrder, onChange])

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
      <input
        value={q}
        onChange={e=>setQ(e.target.value)}
        placeholder="Search by name or vendor..."
        className="w-full sm:w-96 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2"
      />
      <div className="flex gap-2">
        <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="rounded-lg border border-gray-300 dark:border-gray-700 px-2 py-2 bg-white dark:bg-gray-900">
          <option value="createdAt">Newest</option>
          <option value="price">Price</option>
          <option value="stock">Stock</option>
          <option value="name">Name</option>
        </select>
        <select value={sortOrder} onChange={e=>setSortOrder(e.target.value as any)} className="rounded-lg border border-gray-300 dark:border-gray-700 px-2 py-2 bg-white dark:bg-gray-900">
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>
    </div>
  )
}
