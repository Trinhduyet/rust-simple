import { CheckCircle2, Cloud, Container, Cpu } from 'lucide-react'
import { useState } from 'react'
import { DEPLOY_TABS } from '../data/rustContent'
import { CodeBlock } from './CodeBlock'
import { RichText } from './RichText'

export function DeployTabs() {
  const [activeId, setActiveId] = useState<'docker' | 'cloudflare'>('docker')
  const current = DEPLOY_TABS.find((t) => t.id === activeId) ?? DEPLOY_TABS[0]

  return (
    <div id="p3-deployment" className="space-y-5">
      {/* Tab Switcher */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DEPLOY_TABS.map((tab) => {
          const active = tab.id === activeId
          const Icon = tab.id === 'docker' ? Container : Cloud
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`group flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-orange-500 bg-orange-50/70 shadow-sm ring-1 ring-orange-500/30 dark:border-orange-400/80 dark:bg-orange-950/25'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0F1623] dark:hover:border-slate-700'
              }`}
            >
              <div
                className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                  active
                    ? 'bg-orange-500 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span
                  className={`inline-flex rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                    active
                      ? 'bg-orange-500/15 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {tab.badge}
                </span>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {tab.label}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Tab Content */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#0F1623]">
        <div className="space-y-3">
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <RichText text={current.tagline} />
          </p>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 lg:col-span-7 dark:border-slate-800 dark:bg-[#121B2B]">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Phù hợp nhất khi
              </p>
              <ul className="space-y-1.5">
                {current.bestFor.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>
                      <RichText text={point} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-sky-200/80 bg-sky-50/70 p-4 lg:col-span-5 dark:border-sky-500/25 dark:bg-sky-950/20">
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                <Cpu className="h-3.5 w-3.5" /> Lưu ý kiến trúc
              </p>
              <p className="text-sm leading-relaxed text-sky-950/85 dark:text-slate-300">
                <RichText text={current.architectureNote} />
              </p>
            </div>
          </div>
        </div>

        {/* Config / Source Files */}
        <div className="space-y-4">
          {current.files.map((file, idx) => (
            <CodeBlock
              key={`${current.id}-file-${idx}`}
              title={file.title}
              filename={file.filename}
              language={file.language}
              code={file.code}
            />
          ))}
        </div>

        {/* Deploy Commands */}
        <CodeBlock
          title={current.commands.title}
          filename={current.commands.filename}
          language={current.commands.language}
          code={current.commands.code}
        />
      </div>
    </div>
  )
}
