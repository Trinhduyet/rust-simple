import { Filter, Search, Sparkles, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { COMPARISON_CATEGORIES, COMPARISON_ROWS } from '../data/rustContent'
import type { ComparisonCategory } from '../types/content'
import { RichText } from './RichText'

const CATEGORY_COLORS: Record<Exclude<ComparisonCategory, 'Tất cả'>, string> = {
  'Bộ nhớ':
    'bg-rose-500/10 text-rose-700 ring-rose-500/25 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/30',
  'OOP & Kiểu dữ liệu':
    'bg-violet-500/10 text-violet-700 ring-violet-500/25 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/30',
  'Async & Đa luồng':
    'bg-sky-500/10 text-sky-700 ring-sky-500/25 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/30',
  'Web API & DI':
    'bg-orange-500/10 text-orange-700 ring-orange-500/25 dark:bg-orange-500/15 dark:text-orange-300 dark:ring-orange-400/30',
  'Build & Deploy':
    'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/30',
}

export function ComparisonTable() {
  const [selectedCategory, setSelectedCategory] = useState<ComparisonCategory>('Tất cả')
  const [query, setQuery] = useState('')

  const categoryCounts = useMemo(() => {
    const counts: Record<ComparisonCategory, number> = {
      'Tất cả': COMPARISON_ROWS.length,
      'Bộ nhớ': 0,
      'OOP & Kiểu dữ liệu': 0,
      'Async & Đa luồng': 0,
      'Web API & DI': 0,
      'Build & Deploy': 0,
    }
    for (const row of COMPARISON_ROWS) {
      counts[row.category] += 1
    }
    return counts
  }, [])

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return COMPARISON_ROWS.filter((row) => {
      const matchCat = selectedCategory === 'Tất cả' || row.category === selectedCategory
      if (!matchCat) return false
      if (!normalized) return true
      return (
        row.aspect.toLowerCase().includes(normalized) ||
        row.csharp.toLowerCase().includes(normalized) ||
        row.rust.toLowerCase().includes(normalized) ||
        row.mindsetNote.toLowerCase().includes(normalized) ||
        (row.miniExample?.toLowerCase().includes(normalized) ?? false)
      )
    })
  }, [selectedCategory, query])

  return (
    <div id="c1-comparison-table" className="space-y-4">
      {/* Controls: Category Filter Pills + Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#0F1623]">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Filter className="h-3.5 w-3.5 text-orange-500" />
            <span>Lọc nhanh theo nhóm kiến thức</span>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm nhanh: GC, LINQ, Axum, SQLx..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-orange-400 dark:focus:bg-slate-900"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {COMPARISON_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white shadow-xs dark:bg-orange-500 dark:text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 dark:bg-slate-800/90 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200/90 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
        <span>
          Đang hiển thị <strong className="text-slate-900 dark:text-white">{filteredRows.length}</strong> /{' '}
          {COMPARISON_ROWS.length} khía cạnh so sánh
        </span>
        {(selectedCategory !== 'Tất cả' || query) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Tất cả')
              setQuery('')
            }}
            className="cursor-pointer font-semibold text-orange-600 hover:underline dark:text-orange-400"
          >
            Đặt lại bộ lọc
          </button>
        )}
      </div>

      {filteredRows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-[#0F1623]">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Không tìm thấy mục nào khớp với "{query}"
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Thử từ khóa khác như <code className="font-mono">Ownership</code>,{' '}
            <code className="font-mono">Tokio</code>, <code className="font-mono">DI</code> hoặc chọn nhóm "Tất cả".
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:block dark:border-slate-800 dark:bg-[#0F1623]">
            <table className="w-full table-fixed border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 text-xs font-bold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-[#131C2E] dark:text-slate-300">
                  <th className="w-[18%] px-4 py-3.5">Khía cạnh</th>
                  <th className="w-[23%] px-4 py-3.5 text-violet-700 dark:text-violet-300">
                    C# / .NET
                  </th>
                  <th className="w-[23%] px-4 py-3.5 text-orange-700 dark:text-orange-300">
                    Rust
                  </th>
                  <th className="w-[36%] px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <span>Ví dụ / Ghi chú chuyển đổi tư duy</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {filteredRows.map((row) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/30"
                  >
                    <td className="break-words px-4 py-4">
                      <div className="font-bold text-slate-900 dark:text-white">{row.aspect}</div>
                      <span
                        className={`mt-1.5 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${CATEGORY_COLORS[row.category]}`}
                      >
                        {row.category}
                      </span>
                    </td>
                    <td className="break-words px-4 py-4 leading-relaxed text-slate-700 dark:text-slate-300">
                      <RichText text={row.csharp} />
                    </td>
                    <td className="break-words px-4 py-4 leading-relaxed text-slate-800 dark:text-slate-200">
                      <RichText text={row.rust} />
                    </td>
                    <td className="min-w-0 break-words px-4 py-4">
                      <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                        <RichText text={row.mindsetNote} />
                      </p>
                      {row.miniExample && (
                        <div className="mt-2 max-w-full overflow-x-auto rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] whitespace-pre-wrap break-all text-slate-700 dark:border-slate-700/80 dark:bg-[#0B101B] dark:text-slate-300">
                          {row.miniExample}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile & Tablet Cards */}
          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {filteredRows.map((row) => (
              <div
                key={row.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0F1623]"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-[#131C2E]">
                  <h4 className="font-bold text-slate-900 dark:text-white">{row.aspect}</h4>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${CATEGORY_COLORS[row.category]}`}
                  >
                    {row.category}
                  </span>
                </div>
                <div className="grid grid-cols-1 divide-y divide-slate-200/70 sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-slate-800">
                  <div className="p-4">
                    <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                      C# / .NET
                    </p>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <RichText text={row.csharp} />
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                      Rust
                    </p>
                    <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      <RichText text={row.rust} />
                    </p>
                  </div>
                </div>
                <div className="border-t border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-[#111928]">
                  <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    <Sparkles className="h-3.5 w-3.5" /> Chuyển đổi tư duy
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <RichText text={row.mindsetNote} />
                  </p>
                  {row.miniExample && (
                    <div className="mt-2 overflow-x-auto rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-[#0B101B] dark:text-slate-300">
                      {row.miniExample}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
