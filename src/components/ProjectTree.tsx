import { ArrowLeftRight, FileCode2, FolderOpen, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { PROJECT_TREE } from '../data/rustContent'
import { RichText } from './RichText'

export function ProjectTree() {
  const [selectedPath, setSelectedPath] = useState<string>('order-api/src/error.rs')
  const selectedNode =
    PROJECT_TREE.find((n) => n.path === selectedPath) ?? PROJECT_TREE[0]

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Interactive Tree Pane */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-[#0F1623]">
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/80 px-4 py-2.5 dark:border-slate-800 dark:bg-[#131C2E]">
          <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
            Cây thư mục Single-Crate theo Feature
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Nhấn từng file để xem vai trò
          </span>
        </div>

        <div className="divide-y divide-slate-100/70 p-2 font-mono text-xs dark:divide-slate-800/40">
          {PROJECT_TREE.map((node) => {
            const isSelected = node.path === selectedNode.path
            return (
              <button
                key={node.path}
                type="button"
                onClick={() => setSelectedPath(node.path)}
                style={{ paddingLeft: `${node.indent * 18 + 10}px` }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg py-2 pr-3 text-left transition ${
                  isSelected
                    ? 'bg-orange-500/12 font-semibold text-orange-700 ring-1 ring-orange-500/30 dark:bg-orange-500/15 dark:text-orange-300'
                    : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  {node.type === 'folder' ? (
                    <FolderOpen
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-orange-500' : 'text-amber-500/90'
                      }`}
                    />
                  ) : (
                    <FileCode2
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-orange-500' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    />
                  )}
                  <span className="truncate">{node.name}</span>
                </span>
                {node.highlight && (
                  <span className="shrink-0 rounded bg-orange-500/10 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                    Có code bên dưới
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Inspector Pane */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5 dark:border-slate-800 dark:bg-[#0F1623]">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/12 px-2.5 py-0.5 text-[11px] font-bold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
              <Sparkles className="h-3 w-3" /> Chi tiết thành phần
            </span>
          </div>

          <div>
            <p className="font-mono text-sm font-bold text-slate-900 dark:text-white">
              {selectedNode.path}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <RichText text={selectedNode.description} />
            </p>
          </div>

          <div className="rounded-xl border border-violet-200/80 bg-violet-50/70 p-3.5 dark:border-violet-500/25 dark:bg-violet-950/20">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Tương đương trong C# / ASP.NET Core
            </p>
            <p className="mt-1 font-mono text-xs font-medium text-violet-950 dark:text-violet-200">
              {selectedNode.dotnetEquivalent}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-[#111928] dark:text-slate-400">
          <strong className="text-slate-800 dark:text-slate-200">Tại sao chọn Single-Crate theo Feature?</strong>{' '}
          Giảm ma sát chia quá nhiều crate (khác với thói quen tách 5–6 `.csproj` Clean Architecture ở .NET). Bạn vẫn đảm bảo đóng gói bằng{' '}
          <code className="font-mono">pub(crate)</code> và chỉ tách Cargo Workspace khi team &gt; 5 người hoặc cần chia sẻ crate cho nhiều microservice.
        </div>
      </div>
    </div>
  )
}
