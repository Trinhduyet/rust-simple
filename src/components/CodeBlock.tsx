import { Check, Copy, FileCode2, Terminal } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { CodeLanguage } from '../types/content'
import { highlightCode, LANGUAGE_META } from '../utils/highlight'
import { RichText } from './RichText'

interface CodeBlockProps {
  code: string
  language: CodeLanguage
  title?: string
  filename?: string
  caption?: string
  compact?: boolean
}

export function CodeBlock({
  code,
  language,
  title,
  filename,
  caption,
  compact = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const highlighted = useMemo(
    () => highlightCode(code.trimEnd(), language),
    [code, language],
  )
  const lines = useMemo(() => code.trimEnd().split('\n'), [code])
  const meta = LANGUAGE_META[language]

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trimEnd())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea')
      textarea.value = code.trimEnd()
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <div className="group overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0F1623]">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/90 px-4 py-2.5 dark:border-slate-800 dark:bg-[#131C2E]">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
            {language === 'bash' ? (
              <Terminal className="h-4 w-4" />
            ) : (
              <FileCode2 className="h-4 w-4" />
            )}
          </span>
          {filename && (
            <span className="truncate font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
              {filename}
            </span>
          )}
          {title && !filename && (
            <span className="truncate text-xs font-medium text-slate-700 dark:text-slate-200">
              {title}
            </span>
          )}
          {title && filename && (
            <span className="hidden truncate text-xs text-slate-500 sm:inline dark:text-slate-400">
              — {title}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${meta.badgeClass}`}
          >
            {meta.label}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700 dark:hover:text-white"
            aria-label="Sao chép đoạn mã"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Đã sao chép</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="relative overflow-x-auto">
        <div className={`flex min-w-full font-mono text-[13px] leading-6 ${compact ? 'py-3' : 'py-4'}`}>
          <div
            aria-hidden="true"
            className="select-none border-r border-slate-100 pr-3 pl-4 text-right text-xs leading-6 text-slate-400 dark:border-slate-800/80 dark:text-slate-600"
          >
            {lines.map((_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>
          <pre className="flex-1 overflow-x-visible px-4">
            <code
              className={`hljs language-${language}`}
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
          </pre>
        </div>
      </div>

      {caption && (
        <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-2 text-xs text-slate-600 dark:border-slate-800/80 dark:bg-[#0D1320] dark:text-slate-400">
          <RichText text={caption} />
        </div>
      )}
    </div>
  )
}
