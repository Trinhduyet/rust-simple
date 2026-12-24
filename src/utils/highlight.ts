import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import csharp from 'highlight.js/lib/languages/csharp'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import ini from 'highlight.js/lib/languages/ini'
import json from 'highlight.js/lib/languages/json'
import rust from 'highlight.js/lib/languages/rust'
import sql from 'highlight.js/lib/languages/sql'
import type { CodeLanguage } from '../types/content'

hljs.registerLanguage('rust', rust)
hljs.registerLanguage('csharp', csharp)
hljs.registerLanguage('toml', ini)
hljs.registerLanguage('dockerfile', dockerfile)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('json', json)
hljs.registerLanguage('sql', sql)

export function highlightCode(code: string, language: CodeLanguage): string {
  try {
    return hljs.highlight(code, { language, ignoreIllegals: true }).value
  } catch {
    return code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
  }
}

export const LANGUAGE_META: Record<
  CodeLanguage,
  { label: string; badgeClass: string }
> = {
  rust: {
    label: 'Rust',
    badgeClass:
      'bg-orange-500/12 text-orange-700 ring-1 ring-orange-500/25 dark:bg-orange-500/15 dark:text-orange-300 dark:ring-orange-400/30',
  },
  csharp: {
    label: 'C# / .NET',
    badgeClass:
      'bg-violet-500/12 text-violet-700 ring-1 ring-violet-500/25 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/30',
  },
  toml: {
    label: 'TOML',
    badgeClass:
      'bg-amber-500/12 text-amber-700 ring-1 ring-amber-500/25 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/30',
  },
  dockerfile: {
    label: 'Dockerfile',
    badgeClass:
      'bg-sky-500/12 text-sky-700 ring-1 ring-sky-500/25 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/30',
  },
  bash: {
    label: 'Shell',
    badgeClass:
      'bg-emerald-500/12 text-emerald-700 ring-1 ring-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/30',
  },
  json: {
    label: 'JSON',
    badgeClass:
      'bg-slate-500/12 text-slate-700 ring-1 ring-slate-500/25 dark:bg-slate-500/15 dark:text-slate-300 dark:ring-slate-400/30',
  },
  sql: {
    label: 'SQL',
    badgeClass:
      'bg-cyan-500/12 text-cyan-700 ring-1 ring-cyan-500/25 dark:bg-cyan-500/15 dark:text-cyan-300 dark:ring-cyan-400/30',
  },
}
