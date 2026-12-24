import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Cpu,
  Layers,
  Menu,
  Moon,
  Rocket,
  Sparkles,
  Sun,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Callout } from './components/Callout'
import { CodeBlock } from './components/CodeBlock'
import { ComparisonTable } from './components/ComparisonTable'
import { ConceptCardGrid } from './components/ConceptCardGrid'
import { DeployTabs } from './components/DeployTabs'
import { OwnershipDiagram } from './components/OwnershipDiagram'
import { ProjectTree } from './components/ProjectTree'
import { RichText } from './components/RichText'
import { SectionHeader } from './components/SectionHeader'
import { Sidebar } from './components/Sidebar'
import { SideBySideCode } from './components/SideBySideCode'
import {
  ADVANCED_TOPICS,
  FUNDAMENTAL_MINDMAP,
  FUNDAMENTAL_TOPICS,
  NAV_PARTS,
  PROJECT_CODE_STEPS,
  SIDE_BY_SIDE_EXAMPLES,
} from './data/rustContent'

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
    }
    return false
  })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('f1-variables')
  const [scrollProgress, setScrollProgress] = useState(0)

  const allSectionIds = useMemo(
    () =>
      NAV_PARTS.flatMap((part) => [part.id, ...part.items.map((item) => item.id)]),
    [],
  )

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      localStorage.setItem('rust-hub-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('rust-hub-theme', 'light')
    }
  }, [darkMode])

  // Reading progress bar + reliable scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0)

      const offset = 128
      let current = allSectionIds[0]
      for (const id of allSectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= offset) {
          current = id
        } else {
          break
        }
      }
      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [allSectionIds])

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveId(id)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0B0F17] dark:text-slate-100">
      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0B0F17]/85">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label="Mở mục lục"
            >
              <Menu className="h-5 w-5" />
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="flex items-center gap-2.5"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-violet-600 font-mono text-sm font-extrabold text-white shadow-sm">
                Rs
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Rust Learning Hub
                </span>
                <span className="hidden text-[11px] font-medium text-slate-500 sm:block dark:text-slate-400">
                  Lộ trình dành riêng cho C# / .NET Developers
                </span>
              </div>
            </a>
          </div>

          {/* Quick Part Links */}
          <div className="hidden items-center gap-1 xl:flex">
            {NAV_PARTS.map((part) => {
              const isPartActive =
                activeId === part.id || part.items.some((i) => i.id === activeId)
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => scrollToSection(part.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    isPartActive
                      ? 'bg-orange-500/12 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white'
                  }`}
                >
                  {part.title}
                </button>
              )
            })}
          </div>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSection('c1-comparison-table')}
              className="hidden cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-100 sm:inline-flex dark:border-violet-500/30 dark:bg-violet-950/30 dark:text-violet-300 dark:hover:bg-violet-950/50"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              <span>C# vs Rust</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label="Chuyển đổi giao diện Sáng / Tối"
            >
              {darkMode ? (
                <>
                  <Sun className="h-4 w-4 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-slate-600" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Scroll Progress Line */}
        <div className="h-[2px] w-full bg-slate-200/50 dark:bg-slate-800/70">
          <div
            className="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-violet-500 transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Main Layout: Fixed Left Sidebar + Content */}
      <div className="mx-auto flex max-w-[1440px]">
        <Sidebar
          activeId={activeId}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onNavigate={scrollToSection}
        />

        <main id="top" className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl space-y-16">
            {/* HERO SECTION */}
            <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#0F1623]">
              <div className="bg-hero-grid pointer-events-none absolute inset-0 opacity-70" />
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl dark:bg-orange-500/10" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/10" />

              <div className="relative space-y-6">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                  <span>Interactive Learning Hub · Static Site chuẩn Cloudflare Pages</span>
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15] dark:text-white">
                    Làm chủ <span className="text-orange-600 dark:text-orange-400">Rust</span> theo góc nhìn của lập trình viên{' '}
                    <span className="text-violet-600 dark:text-violet-400">C# / .NET</span>
                  </h1>
                  <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    Tài liệu tra cứu trực diện, không hàn lâm: đi thẳng từ Ownership, Borrow Checker, Traits &amp; Tokio Async đến đối chiếu 12 khía cạnh với .NET và xây dựng hoàn chỉnh một Production REST API bằng <strong>Axum + SQLx</strong> triển khai trên Docker &amp; Cloudflare Workers.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('part-1')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-orange-500 dark:hover:bg-orange-400"
                  >
                    <span>Bắt đầu từ Phần 1</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('part-3')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <ArrowLeftRight className="h-4 w-4 text-violet-500" />
                    <span>Bảng so sánh C# vs Rust</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('part-4')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Rocket className="h-4 w-4 text-orange-500" />
                    <span>Project API Production</span>
                  </button>
                </div>

                {/* Quick Metric Strip */}
                <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
                  {[
                    { value: '4 Phần', label: 'Từ nền tảng đến Deploy' },
                    { value: '12 Khía cạnh', label: 'Bảng ánh xạ C# ↔ Rust' },
                    { value: 'Zero GC', label: 'RAM ~15MB · Binary ~25MB' },
                    { value: 'Docker + Edge', label: 'Axum & Cloudflare Workers' },
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200/80 bg-white/80 p-3 backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/60"
                    >
                      <div className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ============================================================ */}
            {/* PHẦN 1: RUST FUNDAMENTALS                                    */}
            {/* ============================================================ */}
            <section className="space-y-10">
              <SectionHeader
                id="part-1"
                badge="PHẦN 1 · CƠ BẢN"
                title="Rust Fundamentals — Nền tảng bắt buộc"
                description="5 mảnh ghép cốt lõi tạo nên sự an toàn bộ nhớ tuyệt đối của Rust. Mỗi chủ đề đi kèm bản đồ tư duy, cầu nối chuyển đổi từ C#/.NET và mã nguồn ngắn có thể chạy ngay."
                icon={<BookOpen className="h-6 w-6" />}
              />

              {/* Visual Mindmap Overview */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0F1623]">
                <p className="mb-3.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Sơ đồ tư duy 5 trụ cột nền tảng (Nhấn để đi tới mục tương ứng)
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {FUNDAMENTAL_MINDMAP.map((node) => (
                    <button
                      key={node.step}
                      type="button"
                      onClick={() => scrollToSection(node.targetId)}
                      className="group flex cursor-pointer flex-col rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 text-left transition hover:-translate-y-0.5 hover:border-orange-400/70 hover:bg-orange-50/40 dark:border-slate-800 dark:bg-[#121B2B] dark:hover:border-orange-500/50 dark:hover:bg-orange-950/20"
                    >
                      <span className="font-mono text-xs font-extrabold text-orange-600 dark:text-orange-400">
                        {node.step}
                      </span>
                      <span className="mt-1 text-xs font-bold text-slate-900 group-hover:text-orange-700 dark:text-white dark:group-hover:text-orange-300">
                        {node.title}
                      </span>
                      <span className="mt-1.5 text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-400">
                        <RichText text={node.desc} />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Part 1 Topics */}
              <div className="space-y-12">
                {FUNDAMENTAL_TOPICS.map((topic) => (
                  <article
                    key={topic.id}
                    id={topic.id}
                    className="space-y-5 border-b border-slate-200/80 pb-12 last:border-b-0 last:pb-0 dark:border-slate-800/80"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-lg bg-orange-500/12 px-2.5 py-1 font-mono text-xs font-bold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                          {topic.number}
                        </span>
                        <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                          <RichText text={topic.title} />
                        </h3>
                      </div>
                      <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                        <RichText text={topic.summary} />
                      </p>
                      <div className="flex items-start gap-2.5 rounded-xl border border-violet-200/80 bg-violet-50/60 px-4 py-3 text-sm text-violet-950/85 dark:border-violet-500/25 dark:bg-violet-950/20 dark:text-violet-200/90">
                        <ArrowLeftRight className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                        <span>
                          <strong className="font-semibold">Góc nhìn C#/.NET:</strong>{' '}
                          <RichText text={topic.dotnetBridge} />
                        </span>
                      </div>
                    </div>

                    <ConceptCardGrid cards={topic.keyPoints} />

                    {topic.hasOwnershipDiagram && <OwnershipDiagram />}

                    <CodeBlock
                      title={topic.code.title}
                      filename={topic.code.filename}
                      language={topic.code.language}
                      code={topic.code.code}
                      caption={topic.code.caption}
                    />

                    {topic.secondaryCode && (
                      <CodeBlock
                        title={topic.secondaryCode.title}
                        filename={topic.secondaryCode.filename}
                        language={topic.secondaryCode.language}
                        code={topic.secondaryCode.code}
                        compact
                      />
                    )}

                    {topic.callout && <Callout callout={topic.callout} />}
                  </article>
                ))}
              </div>
            </section>

            {/* ============================================================ */}
            {/* PHẦN 2: RUST ADVANCED                                        */}
            {/* ============================================================ */}
            <section className="space-y-10">
              <SectionHeader
                id="part-2"
                badge="PHẦN 2 · NÂNG CAO"
                title="Rust Advanced — Dùng cho hệ thống thực tế"
                description="Vượt qua cú pháp cơ bản để thiết kế hệ thống Backend chịu tải cao: đa hình không chi phí thừa, đa luồng không Data Race, Async Runtime và chuẩn Error Handling cho Production."
                icon={<Cpu className="h-6 w-6" />}
              />

              <div className="space-y-12">
                {ADVANCED_TOPICS.map((topic) => (
                  <article
                    key={topic.id}
                    id={topic.id}
                    className="space-y-5 border-b border-slate-200/80 pb-12 last:border-b-0 last:pb-0 dark:border-slate-800/80"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 font-mono text-xs font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                          {topic.number}
                        </span>
                        <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                          <RichText text={topic.title} />
                        </h3>
                      </div>
                      <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                        <RichText text={topic.summary} />
                      </p>
                      <div className="flex items-start gap-2.5 rounded-xl border border-violet-200/80 bg-violet-50/60 px-4 py-3 text-sm text-violet-950/85 dark:border-violet-500/25 dark:bg-violet-950/20 dark:text-violet-200/90">
                        <ArrowLeftRight className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                        <span>
                          <strong className="font-semibold">Ánh xạ từ C#/.NET:</strong>{' '}
                          <RichText text={topic.dotnetBridge} />
                        </span>
                      </div>
                    </div>

                    <ConceptCardGrid cards={topic.concepts} />

                    {topic.dispatchTable && (
                      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-[#0F1623]">
                        <div className="border-b border-slate-200/80 bg-slate-50/80 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-[#131C2E] dark:text-slate-300">
                          So sánh nhanh: Static Dispatch (Generics) vs Dynamic Dispatch (dyn Trait)
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-[13px]">
                            <thead>
                              <tr className="border-b border-slate-200/80 bg-slate-50/40 text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
                                <th className="px-4 py-2.5 font-bold">Tiêu chí</th>
                                <th className="px-4 py-2.5 font-bold text-orange-700 dark:text-orange-300">
                                  Static Dispatch (Generics)
                                </th>
                                <th className="px-4 py-2.5 font-bold text-violet-700 dark:text-violet-300">
                                  Dynamic Dispatch (dyn Trait)
                                </th>
                                <th className="px-4 py-2.5 font-bold">Ghi chú .NET</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                              {topic.dispatchTable.map((row, idx) => (
                                <tr key={idx}>
                                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                                    {row.criterion}
                                  </td>
                                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                                    {row.staticDispatch}
                                  </td>
                                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                                    {row.dynamicDispatch}
                                  </td>
                                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                                    {row.dotnetNote}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    <CodeBlock
                      title={topic.code.title}
                      filename={topic.code.filename}
                      language={topic.code.language}
                      code={topic.code.code}
                      caption={topic.code.caption}
                    />

                    {topic.callout && <Callout callout={topic.callout} />}
                  </article>
                ))}
              </div>
            </section>

            {/* ============================================================ */}
            {/* PHẦN 3: BẢNG SO SÁNH TƯ DUY RUST VS C# / .NET                */}
            {/* ============================================================ */}
            <section className="space-y-10">
              <SectionHeader
                id="part-3"
                badge="PHẦN 3 · ĐIỂM NHẤN CHUYỂN ĐỔI TƯ DUY"
                title="Bảng so sánh tư duy: Rust vs C# / .NET"
                description="Đừng dịch code C# sang Rust theo kiểu từng dòng (word-by-word). Hãy dùng bảng lọc 12 khía cạnh cốt lõi và 2 ví dụ code song song dưới đây để chuyển đổi mô hình tư duy một cách tự nhiên."
                icon={<Layers className="h-6 w-6" />}
              />

              <ComparisonTable />

              <div className="space-y-8 pt-2">
                {SIDE_BY_SIDE_EXAMPLES.map((example) => (
                  <SideBySideCode key={example.id} example={example} />
                ))}
              </div>
            </section>

            {/* ============================================================ */}
            {/* PHẦN 4: TRIỂN KHAI PROJECT API THỰC TẾ (END-TO-END)          */}
            {/* ============================================================ */}
            <section className="space-y-10">
              <SectionHeader
                id="part-4"
                badge="PHẦN 4 · END-TO-END PRODUCTION"
                title="Triển khai Project API thực tế (Axum + SQLx + Deploy)"
                description="Hướng dẫn từng bước xây dựng một REST API chuẩn production với kiến trúc Single-Crate theo Feature, JWT Auth, Validation, compile-time SQL, Structured Logging, Graceful Shutdown và 2 phương án triển khai thực tế."
                icon={<Rocket className="h-6 w-6" />}
              />

              {/* 4.1 Architecture Tree */}
              <div id="p1-architecture" className="space-y-4">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-bold text-orange-600 dark:text-orange-400">
                    4.1 · KIẾN TRÚC DỰ ÁN
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Cây thư mục Single-Crate theo Feature (Vertical Slice)
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Nhấn vào bất kỳ thư mục hoặc file nào bên trái để xem chức năng và đối chiếu với cấu trúc ASP.NET Core quen thuộc.
                  </p>
                </div>
                <ProjectTree />
              </div>

              {/* 4.2 Core Building Blocks */}
              <div id="p2-core-building-blocks" className="space-y-6">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-bold text-orange-600 dark:text-orange-400">
                    4.2 · CÁC MẢNH GHÉP CỐT LÕI
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Mã nguồn chuẩn Production từng bước (Đầy đủ, không rút gọn)
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Mỗi bước đều đầy đủ import, kiểu dữ liệu và best practices sẵn sàng đưa vào dự án thật.
                  </p>
                </div>

                {/* Quick Step Anchor Bar */}
                <div className="flex flex-wrap gap-2">
                  {PROJECT_CODE_STEPS.map((step) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => scrollToSection(step.id)}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-orange-400 hover:text-orange-600 dark:border-slate-800 dark:bg-[#0F1623] dark:text-slate-300 dark:hover:border-orange-500/60 dark:hover:text-orange-300"
                    >
                      {step.stepNumber}: {step.filename}
                    </button>
                  ))}
                </div>

                <div className="space-y-8">
                  {PROJECT_CODE_STEPS.map((step) => (
                    <article
                      key={step.id}
                      id={step.id}
                      className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#0F1623]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="rounded-md bg-orange-500 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
                            {step.stepNumber}
                          </span>
                          <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                            <RichText text={step.title} />
                          </h4>
                        </div>
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {step.filename}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        <RichText text={step.summary} />
                      </p>

                      <div className="flex items-start gap-2 rounded-xl border border-violet-200/80 bg-violet-50/60 px-3.5 py-2.5 text-xs text-violet-950/90 dark:border-violet-500/25 dark:bg-violet-950/20 dark:text-violet-200">
                        <ArrowLeftRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500" />
                        <span>
                          <strong>Đối chiếu .NET:</strong>{' '}
                          <RichText text={step.dotnetComparison} />
                        </span>
                      </div>

                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {step.highlights.map((hl, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 rounded-xl border border-slate-200/70 bg-slate-50/70 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-[#121B2B] dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            <span>
                              <RichText text={hl} />
                            </span>
                          </li>
                        ))}
                      </ul>

                      <CodeBlock
                        filename={step.filename}
                        language={step.language}
                        code={step.code}
                      />
                    </article>
                  ))}
                </div>
              </div>

              {/* 4.3 Deployment Tabs */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-bold text-orange-600 dark:text-orange-400">
                    4.3 · TRIỂN KHAI THỰC TẾ
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Hai phương án Deploy chuẩn Production (Docker vs Cloudflare Edge)
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    <RichText text="Chuyển đổi giữa hai tab để xem đầy đủ Dockerfile tối ưu cache với `cargo-chef` hoặc cấu hình Serverless WASM + Cloudflare D1." />
                  </p>
                </div>
                <DeployTabs />
              </div>
            </section>

            {/* Footer */}
            <footer className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 pb-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
              <div>
                <p className="font-semibold text-slate-700 dark:text-slate-300">
                  Rust Interactive Learning Hub — Thiết kế cho C# / .NET Engineers
                </p>
                <p className="mt-0.5">
                  Dữ liệu bài học được tách riêng trong{' '}
                  <code className="font-mono text-slate-700 dark:text-slate-300">
                    src/data/rustContent.ts
                  </code>{' '}
                  · Sẵn sàng build tĩnh lên Cloudflare Pages.
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Lên đầu trang</span>
              </button>
            </footer>
          </div>
        </main>
      </div>
    </div>
  )
}
