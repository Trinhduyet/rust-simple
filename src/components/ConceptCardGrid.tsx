import { ArrowLeftRight } from 'lucide-react'
import type { ConceptCard } from '../types/content'
import { RichText } from './RichText'

interface ConceptCardGridProps {
  cards: ConceptCard[]
}

const ACCENT_MAP = {
  orange:
    'bg-orange-500/12 text-orange-700 ring-orange-500/25 dark:bg-orange-500/15 dark:text-orange-300 dark:ring-orange-400/30',
  violet:
    'bg-violet-500/12 text-violet-700 ring-violet-500/25 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/30',
  emerald:
    'bg-emerald-500/12 text-emerald-700 ring-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/30',
  sky: 'bg-sky-500/12 text-sky-700 ring-sky-500/25 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/30',
  amber:
    'bg-amber-500/12 text-amber-700 ring-amber-500/25 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/30',
  rose: 'bg-rose-500/12 text-rose-700 ring-rose-500/25 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/30',
}

export function ConceptCardGrid({ cards }: ConceptCardGridProps) {
  const cols = cards.length === 2 ? 'md:grid-cols-2' : cards.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'

  return (
    <div className={`grid grid-cols-1 gap-3.5 ${cols}`}>
      {cards.map((card, idx) => {
        const badgeStyle = ACCENT_MAP[card.accent ?? 'orange']
        return (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs transition hover:border-slate-300 dark:border-slate-800 dark:bg-[#0F1623] dark:hover:border-slate-700"
          >
            <div>
              <span
                className={`inline-flex rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ring-1 ${badgeStyle}`}
              >
                {card.label}
              </span>
              <h4 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                <RichText text={card.title} />
              </h4>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                <RichText text={card.description} />
              </p>
            </div>

            {card.dotnetAnalog && (
              <div className="mt-3.5 flex items-start gap-1.5 border-t border-slate-100 pt-2.5 text-xs text-violet-700 dark:border-slate-800/80 dark:text-violet-300">
                <ArrowLeftRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500" />
                <span>
                  <RichText text={card.dotnetAnalog} />
                </span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
