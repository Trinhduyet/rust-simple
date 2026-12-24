import type { ReactNode } from 'react'

interface SectionHeaderProps {
  id: string
  badge: string
  title: string
  description: string
  icon: ReactNode
}

export function SectionHeader({
  id,
  badge,
  title,
  description,
  icon,
}: SectionHeaderProps) {
  return (
    <div
      id={id}
      className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-slate-50/70 to-orange-50/40 p-6 shadow-xs dark:border-slate-800 dark:from-[#111928] dark:via-[#0F1623] dark:to-orange-950/20"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-sm shadow-orange-500/20">
          {icon}
        </div>
        <div className="space-y-1.5">
          <span className="inline-flex items-center rounded-full bg-orange-500/12 px-2.5 py-0.5 text-[11px] font-extrabold tracking-widest text-orange-700 uppercase dark:bg-orange-500/15 dark:text-orange-300">
            {badge}
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {title}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
