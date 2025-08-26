'use client'
type Props = {
  page: number
  limit: number
  total: number
  onChange: (page: number) => void
}
export default function Pagination({ page, limit, total, onChange }: Props) {
  const totalPages = Math.max(1, Math.ceil(total/limit))
  return (
    <div className="flex items-center justify-between py-3">
      <div className="text-sm text-gray-500">Showing {(page-1)*limit+1}–{Math.min(page*limit, total)} of {total}</div>
      <div className="flex gap-2">
        <button className="btn-outline" disabled={page<=1} onClick={()=>onChange(page-1)}>Prev</button>
        <span className="px-2 py-2">{page} / {totalPages}</span>
        <button className="btn-outline" disabled={page>=totalPages} onClick={()=>onChange(page+1)}>Next</button>
      </div>
    </div>
  )
}
