import { Check, CheckCircle2, Columns2, Copy, Layers } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { SideBySideExample } from '../types/content'
import { highlightCode } from '../utils/highlight'
import { RichText } from './RichText'

interface SideBySideCodeProps {
  example: SideBySideExample
}

export function SideBySideCode({ example }: SideBySideCodeProps) {
  const [viewMode, setViewMode] = useState<'split' | 'tabs'>('split')
  const [activeTab, setActiveTab] = useState<'csharp' | 'rust'>('rust')
  const [copiedPane, setCopiedPane] = useState<'csharp' | 'rust' | null>(null)

  const csharpHtml = useMemo(
    () => highlightCode(example.csharp.code.trimEnd(), 'csharp'),
    [example.csharp.code],
  )
  const rustHtml = useMemo(
    () => highlightCode(example.rust.code.trimEnd(), 'rust'),
    [example.rust.code],
  )

  const csharpLines = useMemo(() => example.csharp.code.trimEnd().split('\n'), [example.csharp.code])
  const rustLines = useMemo(() => example.rust.code.trimEnd().split('\n'), [example.rust.code])

  const copyText = async (pane: 'csharp' | 'rust', text: string) => {
    try {
      await navigator.clipboard.writeText(text.trimEnd())
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text.trimEnd()
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopiedPane(pane)
    window.setTimeout(() => setCopiedPane(null), 1800)
  }

  const renderPane = (pane: 'csharp' | 'rust') => {
    const isRust = pane === 'rust'
    const data = isRust ? example.rust : example.csharp
    const html = isRust ? rustHtml : csharpHtml
    const lines = isRust ? rustLines : csharpLines

    return (
      <div className="flex min-w-0 flex-col overflow-hidden bg-white dark:bg-[#0F1623]">
        <div
          className={`flex items-center justify-between gap-2 border-b px-4 py-2.5 ${
            isRust
              ? 'border-orange-200/70 bg-orange-50/70 dark:border-orange-500/20 dark:bg-orange-950/20'
              : 'border-violet-200/70 bg-violet-50/70 dark:border-violet-500/20 dark:bg-violet-950/20'
          }`}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                isRust ? 'bg-orange-500' : 'bg-violet-500'
              }`}
            />
            <span
              className={`text-xs font-semibold ${
                isRust
                  ? 'text-orange-800 dark:text-orange-300'
                  : 'text-violet-800 dark:text-violet-300'
              }`}
            >
              {data.label}
            </span>
            <span className="rounded bg-white/75 px-1.5 py-0.5 font-mono text-[11px] text-slate-600 ring-1 ring-slate-200/80 dark:bg-slate-900/70 dark:text-slate-300 dark:ring-slate-700/80">
              {data.filename}
            </span>
          </div>

          <button
            type="button"
            onClick={() => copyText(pane, data.code)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-slate-200/90 bg-white/90 px-2 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            {copiedPane === pane ? (
              <>
                <Check className="h-3 w-3 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Đã copy</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="flex-1 overflow-x-auto py-3.5 font-mono text-[12.5px] leading-6">
          <div className="flex min-w-full">
            <div
              aria-hidden="true"
              className="select-none border-r border-slate-100 pr-2.5 pl-3 text-right text-[11px] leading-6 text-slate-400 dark:border-slate-800/80 dark:text-slate-600"
            >
              {lines.map((_, idx) => (
                <div key={idx}>{idx + 1}</div>
              ))}
            </div>
            <pre className="flex-1 px-3.5">
              <code
                className={`hljs language-${pane}`}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </pre>
          </div>
        </div>
      </div>
    )
  }

  return (
    <article
      id={example.id}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0F1623]"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 bg-slate-50/70 p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#131C2E]">
        <div className="space-y-1">
          <span className="inline-flex items-center rounded-full bg-gradient-to-r from-violet-500/15 to-orange-500/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-slate-800 ring-1 ring-slate-300/60 dark:text-slate-200 dark:ring-slate-700">
            {example.badge}
          </span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            <RichText text={example.title} />
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            <RichText text={example.subtitle} />
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="inline-flex shrink-0 self-start rounded-lg border border-slate-200 bg-white p-1 sm:self-center dark:border-slate-700 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === 'split'
                ? 'bg-slate-900 text-white shadow-xs dark:bg-orange-500 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            <span>Song song</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('tabs')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === 'tabs'
                ? 'bg-slate-900 text-white shadow-xs dark:bg-orange-500 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Chuyển Tab</span>
          </button>
        </div>
      </div>

      {/* Tab Selector Bar when in Tab mode */}
      {viewMode === 'tabs' && (
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 pt-2 dark:border-slate-800 dark:bg-[#0D1320]">
          <button
            type="button"
            onClick={() => setActiveTab('csharp')}
            className={`cursor-pointer border-b-2 px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'csharp'
                ? 'border-violet-500 text-violet-700 dark:text-violet-300'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {example.csharp.label}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rust')}
            className={`cursor-pointer border-b-2 px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'rust'
                ? 'border-orange-500 text-orange-700 dark:text-orange-300'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {example.rust.label}
          </button>
        </div>
      )}

      {/* Code Panes */}
      {viewMode === 'split' ? (
        <div className="grid grid-cols-1 divide-y divide-slate-200 xl:grid-cols-2 xl:divide-x xl:divide-y-0 dark:divide-slate-800">
          {renderPane('csharp')}
          {renderPane('rust')}
        </div>
      ) : (
        <div>{renderPane(activeTab)}</div>
      )}

      {/* Takeaways */}
      <div className="border-t border-slate-200/80 bg-slate-50/70 p-4 sm:px-5 dark:border-slate-800 dark:bg-[#111928]">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Điểm cốt lõi cần rút ra
        </p>
        <ul className="space-y-1.5">
          {example.takeaways.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
