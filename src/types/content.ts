export type CodeLanguage =
  | 'rust'
  | 'csharp'
  | 'toml'
  | 'dockerfile'
  | 'bash'
  | 'json'
  | 'sql'

export interface NavItem {
  id: string
  title: string
  shortTitle?: string
}

export interface NavPart {
  id: string
  badge: string
  title: string
  subtitle: string
  items: NavItem[]
}

export interface ConceptCard {
  label: string
  title: string
  description: string
  dotnetAnalog?: string
  accent?: 'orange' | 'violet' | 'emerald' | 'sky' | 'amber' | 'rose'
}

export interface CalloutData {
  type: 'tip' | 'warning' | 'dotnet' | 'rule'
  title: string
  content: string
}

export interface CodeSnippet {
  title: string
  filename?: string
  language: CodeLanguage
  code: string
  caption?: string
}

export interface FundamentalTopic {
  id: string
  number: string
  title: string
  summary: string
  dotnetBridge: string
  keyPoints: ConceptCard[]
  code: CodeSnippet
  secondaryCode?: CodeSnippet
  callout?: CalloutData
  hasOwnershipDiagram?: boolean
}

export interface DispatchRow {
  criterion: string
  staticDispatch: string
  dynamicDispatch: string
  dotnetNote: string
}

export interface AdvancedTopic {
  id: string
  number: string
  title: string
  summary: string
  dotnetBridge: string
  concepts: ConceptCard[]
  code: CodeSnippet
  secondaryCode?: CodeSnippet
  callout?: CalloutData
  dispatchTable?: DispatchRow[]
}

export type ComparisonCategory =
  | 'Tất cả'
  | 'Bộ nhớ'
  | 'OOP & Kiểu dữ liệu'
  | 'Async & Đa luồng'
  | 'Web API & DI'
  | 'Build & Deploy'

export interface ComparisonRow {
  id: string
  aspect: string
  category: Exclude<ComparisonCategory, 'Tất cả'>
  csharp: string
  rust: string
  mindsetNote: string
  miniExample?: string
}

export interface SideBySideExample {
  id: string
  badge: string
  title: string
  subtitle: string
  takeaways: string[]
  csharp: {
    label: string
    filename: string
    code: string
  }
  rust: {
    label: string
    filename: string
    code: string
  }
}

export interface ProjectTreeNode {
  path: string
  name: string
  type: 'folder' | 'file'
  indent: number
  description: string
  dotnetEquivalent: string
  highlight?: boolean
}

export interface ProjectCodeStep {
  id: string
  stepNumber: string
  title: string
  filename: string
  language: CodeLanguage
  summary: string
  dotnetComparison: string
  highlights: string[]
  code: string
}

export interface DeployTab {
  id: 'docker' | 'cloudflare'
  label: string
  badge: string
  tagline: string
  bestFor: string[]
  architectureNote: string
  files: CodeSnippet[]
  commands: CodeSnippet
}
