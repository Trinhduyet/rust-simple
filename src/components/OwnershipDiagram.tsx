import { ArrowRight, Check, Lock, ShieldCheck, X } from 'lucide-react'
import { useState } from 'react'

type DiagramTab = 'move' | 'borrow' | 'lifetime'

export function OwnershipDiagram() {
  const [tab, setTab] = useState<DiagramTab>('move')

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0F1623]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-[#131C2E]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-orange-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            Sơ đồ trực quan: Cơ chế bộ nhớ Rust
          </span>
        </div>

        <div className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
          {(
            [
              { id: 'move', label: '1. Move vs Copy' },
              { id: 'borrow', label: '2. Aliasing XOR Mutability' },
              { id: 'lifetime', label: "3. Lifetime ('a)" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                tab === item.id
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        {tab === 'move' && (
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
            {/* Stack frame */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#121B2B]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Stack Memory
                </span>
                <span className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  let s2 = s1;
                </span>
              </div>

              {/* s1 invalidated */}
              <div className="rounded-lg border border-dashed border-rose-300 bg-rose-50/70 p-3 opacity-75 dark:border-rose-500/40 dark:bg-rose-950/20">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-rose-700 line-through dark:text-rose-300">
                    s1: String
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300">
                    <X className="h-3 w-3" /> Moved (Vô hiệu)
                  </span>
                </div>
                <p className="mt-1 text-xs text-rose-800/80 dark:text-rose-300/80">
                  Compiler cấm dùng lại `s1` để tránh lỗi Double-Free.
                </p>
              </div>

              {/* s2 active owner */}
              <div className="rounded-lg border border-emerald-300 bg-emerald-50/80 p-3 dark:border-emerald-500/40 dark:bg-emerald-950/25">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    s2: String
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    <Check className="h-3 w-3" /> Owner duy nhất
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-1.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                  <div className="rounded bg-white/90 px-2 py-1 text-center dark:bg-slate-900">ptr: 0x7f4a</div>
                  <div className="rounded bg-white/90 px-2 py-1 text-center dark:bg-slate-900">len: 11</div>
                  <div className="rounded bg-white/90 px-2 py-1 text-center dark:bg-slate-900">cap: 11</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400">
                <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
              </div>
            </div>

            {/* Heap frame */}
            <div className="space-y-3 rounded-xl border border-orange-200/80 bg-orange-50/50 p-4 dark:border-orange-500/25 dark:bg-orange-950/15">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-300">
                  Heap Buffer (0x7f4a)
                </span>
                <span className="rounded bg-orange-500/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-orange-700 dark:text-orange-300">
                  Zero-Copy Move
                </span>
              </div>

              <div className="grid grid-cols-11 gap-1 font-mono text-xs font-semibold">
                {'SKU-RUST-01'.split('').map((ch, i) => (
                  <div
                    key={i}
                    className="flex h-8 items-center justify-center rounded border border-orange-300/80 bg-white text-slate-800 dark:border-orange-500/30 dark:bg-slate-900 dark:text-orange-200"
                  >
                    {ch}
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Không hề copy 11 byte trên Heap — chỉ chuyển con trỏ 24 byte trên Stack! Khi{' '}
                <code className="font-mono font-semibold text-slate-800 dark:text-slate-200">s2</code> rời khỏi scope, Rust tự chèn lệnh{' '}
                <code className="font-mono font-semibold text-orange-600 dark:text-orange-400">drop(s2)</code> giải phóng tức thì.
              </p>
            </div>
          </div>
        )}

        {tab === 'borrow' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/25 dark:bg-emerald-950/15">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  Shared Borrow: &amp;T (Đọc nhiều)
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  <Check className="h-3 w-3" /> Hợp lệ
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-md bg-white px-2.5 py-1.5 font-semibold text-slate-800 ring-1 ring-emerald-300 dark:bg-slate-900 dark:text-slate-200 dark:ring-emerald-500/40">
                  r1: &amp;note
                </span>
                <span className="rounded-md bg-white px-2.5 py-1.5 font-semibold text-slate-800 ring-1 ring-emerald-300 dark:bg-slate-900 dark:text-slate-200 dark:ring-emerald-500/40">
                  r2: &amp;note
                </span>
                <span className="rounded-md bg-white px-2.5 py-1.5 font-semibold text-slate-800 ring-1 ring-emerald-300 dark:bg-slate-900 dark:text-slate-200 dark:ring-emerald-500/40">
                  r3: &amp;note
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Cho phép <strong>vô số</strong> reference chỉ đọc cùng trỏ tới một dữ liệu. Vì không ai được sửa, dữ liệu tuyệt đối nhất quán.
              </p>
            </div>

            <div className="rounded-xl border border-orange-200 bg-orange-50/50 p-4 dark:border-orange-500/25 dark:bg-orange-950/15">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-orange-800 dark:text-orange-300">
                  Exclusive Borrow: &amp;mut T (Ghi duy nhất)
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/15 px-2 py-0.5 text-[11px] font-bold text-orange-700 dark:text-orange-300">
                  <Lock className="h-3 w-3" /> Độc quyền
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-md bg-white px-2.5 py-1.5 font-semibold text-orange-700 ring-1 ring-orange-300 dark:bg-slate-900 dark:text-orange-300 dark:ring-orange-500/40">
                  w1: &amp;mut note
                </span>
                <span className="rounded-md border border-dashed border-rose-300 bg-rose-50 px-2.5 py-1.5 text-rose-600 line-through dark:border-rose-500/40 dark:bg-rose-950/30 dark:text-rose-400">
                  r1 / w2 bị chặn
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Khi tồn tại một <code className="font-mono">&amp;mut T</code> đang hoạt động, <strong>không thể</strong> có thêm bất kỳ{' '}
                <code className="font-mono">&amp;T</code> hay <code className="font-mono">&amp;mut T</code> nào khác. Chặn đứng Iterator invalidation &amp; Data Race!
              </p>
            </div>
          </div>
        )}

        {tab === 'lifetime' && (
          <div className="space-y-3">
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Xét hàm{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800 dark:bg-slate-800 dark:text-orange-300">
                fn longest&lt;&apos;a&gt;(a: &amp;&apos;a str, b: &amp;&apos;a str) -&gt; &amp;&apos;a str
              </code>
              . Borrow Checker tính <code className="font-mono font-semibold">&apos;a</code> bằng phần <strong>giao ngắn nhất</strong> giữa hai input:
            </p>

            <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs dark:border-slate-800 dark:bg-[#121B2B]">
              <div className="flex items-center gap-3">
                <span className="w-24 shrink-0 text-slate-600 dark:text-slate-400">a (&apos;outer)</span>
                <div className="h-6 flex-1 rounded-md bg-sky-500/20 px-2.5 leading-6 text-sky-800 ring-1 ring-sky-500/40 dark:text-sky-300">
                  Sống từ dòng 1 ────────────────────────────► dòng 20
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 shrink-0 text-slate-600 dark:text-slate-400">b (&apos;inner)</span>
                <div className="flex flex-1 items-center gap-2">
                  <div className="h-6 w-2/3 rounded-md bg-violet-500/20 px-2.5 leading-6 text-violet-800 ring-1 ring-violet-500/40 dark:text-violet-300">
                    Sống từ dòng 4 ──────► dòng 12 (drop)
                  </div>
                  <span className="text-[11px] text-rose-500">✕ Đã bị giải phóng</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 shrink-0 font-bold text-orange-600 dark:text-orange-400">
                  result (&apos;a)
                </span>
                <div className="flex flex-1 items-center gap-2">
                  <div className="h-6 w-2/3 rounded-md bg-orange-500/20 px-2.5 font-semibold leading-6 text-orange-800 ring-1 ring-orange-500/50 dark:text-orange-300">
                    Chỉ hợp lệ tối đa tới dòng 12!
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
