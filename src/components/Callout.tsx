import { AlertTriangle, ArrowLeftRight, Lightbulb, ShieldAlert } from 'lucide-react'
import type { CalloutData } from '../types/content'
import { RichText } from './RichText'

interface CalloutProps {
  callout: CalloutData
}

const CALLOUT_STYLES = {
  dotnet: {
    container:
      'border-violet-200/90 bg-violet-50/70 dark:border-violet-500/25 dark:bg-violet-950/25',
    iconBg: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
    title: 'text-violet-900 dark:text-violet-200',
    body: 'text-violet-950/80 dark:text-slate-300',
    Icon: ArrowLeftRight,
  },
  rule: {
    container:
      'border-rose-200/90 bg-rose-50/70 dark:border-rose-500/25 dark:bg-rose-950/25',
    iconBg: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
    title: 'text-rose-900 dark:text-rose-200',
    body: 'text-rose-950/80 dark:text-slate-300',
    Icon: ShieldAlert,
  },
  warning: {
    container:
      'border-amber-200/90 bg-amber-50/70 dark:border-amber-500/25 dark:bg-amber-950/25',
    iconBg: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
    title: 'text-amber-900 dark:text-amber-200',
    body: 'text-amber-950/80 dark:text-slate-300',
    Icon: AlertTriangle,
  },
  tip: {
    container:
      'border-emerald-200/90 bg-emerald-50/70 dark:border-emerald-500/25 dark:bg-emerald-950/25',
    iconBg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    title: 'text-emerald-900 dark:text-emerald-200',
    body: 'text-emerald-950/80 dark:text-slate-300',
    Icon: Lightbulb,
  },
}

export function Callout({ callout }: CalloutProps) {
  const style = CALLOUT_STYLES[callout.type]
  const Icon = style.Icon

  return (
    <div className={`flex gap-3.5 rounded-xl border p-4 ${style.container}`}>
      <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${style.iconBg}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 space-y-1">
        <p className={`text-sm font-bold ${style.title}`}>
          <RichText text={callout.title} />
        </p>
        <p className={`text-sm leading-relaxed ${style.body}`}>
          <RichText text={callout.content} />
        </p>
      </div>
    </div>
  )
}
