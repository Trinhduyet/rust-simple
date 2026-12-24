import { BookOpen, ChevronRight, X } from 'lucide-react'
import { NAV_PARTS } from '../data/rustContent'

interface SidebarProps {
  activeId: string
  mobileOpen: boolean
  onCloseMobile: () => void
  onNavigate: (id: string) => void
}

export function Sidebar({
  activeId,
  mobileOpen,
  onCloseMobile,
  onNavigate,
}: SidebarProps) {
  const renderNavContent = () => (
    <nav className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4 lg:hidden dark:border-slate-800">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-orange-500" />
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            Mục lục học tập
          </span>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="cursor-pointer rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          aria-label="Đóng mục lục"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto px-4 py-5">
        {NAV_PARTS.map((part) => {
          const isPartActive =
            activeId === part.id || part.items.some((item) => item.id === activeId)
          return (
            <div key={part.id} className="space-y-1.5">
              <button
                type="button"
                onClick={() => onNavigate(part.id)}
                className="group flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1 text-left transition hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
              >
                <div>
                  <span
                    className={`block text-[10px] font-extrabold tracking-widest uppercase ${
                      isPartActive
                        ? 'text-orange-600 dark:text-orange-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {part.badge}
                  </span>
                  <span className="text-xs font-bold text-slate-900 group-hover:text-orange-600 dark:text-slate-100 dark:group-hover:text-orange-400">
                    {part.title}
                  </span>
                </div>
                <ChevronRight
                  className={`h-3.5 w-3.5 transition ${
                    isPartActive
                      ? 'translate-x-0.5 text-orange-500'
                      : 'text-slate-400 opacity-0 group-hover:opacity-100'
                  }`}
                />
              </button>

              <ul className="space-y-0.5 border-l border-slate-200/90 pl-2.5 ml-2 dark:border-slate-800">
                {part.items.map((item) => {
                  const active = activeId === item.id
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onNavigate(item.id)}
                        className={`relative flex w-full cursor-pointer items-center rounded-md px-2.5 py-1.5 text-left text-[13px] transition ${
                          active
                            ? 'bg-orange-500/10 font-semibold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
                        }`}
                      >
                        {active && (
                          <span className="absolute top-1.5 bottom-1.5 -left-[11px] w-0.5 rounded-full bg-orange-500" />
                        )}
                        <span className="truncate">{item.shortTitle ?? item.title}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>

      {/* Sidebar Footer Hint */}
      <div className="border-t border-slate-200/80 px-5 py-3.5 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <div className="flex items-center justify-between">
          <span>Rust 2024 · Axum 0.8</span>
          <span className="rounded bg-violet-500/10 px-1.5 py-0.5 font-mono font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
            C# → Rust
          </span>
        </div>
      </div>
    </nav>
  )

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)] lg:w-72 lg:shrink-0 lg:border-r lg:border-slate-200/80 lg:bg-white/70 lg:backdrop-blur-sm dark:lg:border-slate-800/90 dark:lg:bg-[#0D1320]/80">
        {renderNavContent()}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="fixed inset-y-0 left-0 z-10 w-80 max-w-[85vw] border-r border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0D1320]">
            {renderNavContent()}
          </aside>
        </div>
      )}
    </>
  )
}
