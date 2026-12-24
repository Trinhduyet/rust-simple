import { Fragment } from 'react'

interface RichTextProps {
  text: string
}

/**
 * Renders lightweight inline markdown (`code`, **bold**, *italic*) cleanly
 * without pulling in a full markdown runtime parser.
 */
export function RichText({ text }: RichTextProps) {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g)

  return (
    <>
      {tokens.map((token, idx) => {
        if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
          return (
            <code
              key={idx}
              className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-orange-700 ring-1 ring-slate-200/80 dark:bg-slate-800/90 dark:text-orange-300 dark:ring-slate-700/80"
            >
              {token.slice(1, -1)}
            </code>
          )
        }
        if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
              {token.slice(2, -2)}
            </strong>
          )
        }
        if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
          return (
            <em key={idx} className="italic">
              {token.slice(1, -1)}
            </em>
          )
        }
        return <Fragment key={idx}>{token}</Fragment>
      })}
    </>
  )
}
