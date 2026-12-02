import fs from 'node:fs'
import path from 'node:path'

interface DocCard {
  section: string
  rawHeader: string
  title: string
  isAdded: boolean
  hasSource: boolean
  relations: string
}

interface CodeTerm {
  section: string
  id: string
  name: string
  aliases: string[]
}

interface ReadmeSection {
  name: string
  file: string
  sectionId: string
  count: number
}

const ROOT = process.cwd()
const DOCS_DIR = path.join(ROOT, 'docs', 'terms')
const DATA_DIR = path.join(ROOT, 'src', 'terms', 'data')

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/\*[^*]*\*/g, '')
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9가-힣]+/g, ' ')
    .trim()
}

function candidateKeys(title: string): string[] {
  const cleaned = title.replace(/\s*\*[^*]+\*\s*$/g, '').trim()
  const keys = new Set<string>()
  const add = (s: string) => {
    const n = normalize(s)
    if (n) keys.add(n)
  }

  add(cleaned)
  const parenMatch = cleaned.match(/^(.+?)\s*\(([^)]+)\)\s*$/)
  if (parenMatch) {
    add(parenMatch[1])
    for (const part of parenMatch[2].split(/[\/,]/)) {
      add(part)
    }
  }
  return [...keys]
}

function parseReadme(): {
  sections: ReadmeSection[]
  declaredTotal: number | null
  excluded: { term: string; disposition: string; reason: string }[]
} {
  const readmePath = path.join(DOCS_DIR, 'README.md')
  const text = fs.readFileSync(readmePath, 'utf-8')
  const lines = text.split(/\r?\n/)

  const sections: ReadmeSection[] = []
  let inSectionTable = false
  let declaredTotal: number | null = null
  const excluded: { term: string; disposition: string; reason: string }[] = []
  let inExcludedTable = false

  for (const line of lines) {
    if (line.startsWith('## 섹션')) {
      inSectionTable = true
      inExcludedTable = false
      continue
    }
    if (line.startsWith('## 넣지 않은 것과 이유')) {
      inExcludedTable = true
      inSectionTable = false
      continue
    }
    if (line.startsWith('## ')) {
      inSectionTable = false
      inExcludedTable = false
    }

    if (inSectionTable && line.startsWith('|')) {
      const m = line.match(/^\|\s*([^|]+?)\s*\|\s*\[([^\]]+\.md)\]\([^)]+\)\s*\|\s*[^|]+\|\s*(\d+)\s*\|/)
      if (m) {
        const file = m[2].trim()
        sections.push({
          name: m[1].trim(),
          file,
          sectionId: file.replace(/\.md$/, ''),
          count: Number(m[3]),
        })
      }
    }

    if (declaredTotal === null) {
      const totalMatch = line.match(/^합계\s+(\d+)장\./)
      if (totalMatch) {
        declaredTotal = Number(totalMatch[1])
      }
    }

    if (inExcludedTable && line.startsWith('|')) {
      const cols = line
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim())
      if (cols.length >= 3 && cols[0] !== '용어' && !cols[0].startsWith('---')) {
        excluded.push({
          term: cols[0],
          disposition: cols[1],
          reason: cols[2],
        })
      }
    }
  }

  return { sections, declaredTotal, excluded }
}

function parseDocCards(sectionId: string, fileName: string): DocCard[] {
  const filePath = path.join(DOCS_DIR, fileName)
  if (!fs.existsSync(filePath)) return []
  const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/)

  const cards: DocCard[] = []
  let current: DocCard | null = null

  for (const line of lines) {
    if (line.startsWith('### ')) {
      if (current) cards.push(current)
      const rawHeader = line.slice(4).trim()
      const title = rawHeader.replace(/\s*\*[^*]+\*\s*$/g, '').trim()
      current = {
        section: sectionId,
        rawHeader,
        title,
        isAdded: /\*\(추가\)\*/.test(rawHeader),
        hasSource: false,
        relations: '',
      }
      continue
    }
    if (!current) continue
    if (/^\s*-\s*\*\*출처\*\*:/.test(line)) {
      current.hasSource = true
    } else if (/^\s*-\s*\*\*관계\*\*:/.test(line)) {
      current.relations = line.replace(/^\s*-\s*\*\*관계\*\*:\s*/, '').trim()
    }
  }
  if (current) cards.push(current)

  return cards
}

function parseCodeTerms(sectionId: string): CodeTerm[] {
  const filePath = path.join(DATA_DIR, `${sectionId}.ts`)
  if (!fs.existsSync(filePath)) return []
  const text = fs.readFileSync(filePath, 'utf-8')
  const lines = text.split(/\r?\n/)

  const terms: CodeTerm[] = []
  let id = ''
  let name = ''
  let aliases: string[] = []

  const flushIfReady = () => {
    if (id && name) {
      terms.push({ section: sectionId, id, name, aliases })
      id = ''
      name = ''
      aliases = []
    }
  }

  for (const line of lines) {
    const idMatch = line.match(/^\s*id:\s*["']([^"']+)["']/)
    if (idMatch) {
      id = idMatch[1]
      continue
    }
    const nameMatch = line.match(/^\s*name:\s*["']([^"']+)["']/)
    if (nameMatch) {
      name = nameMatch[1]
      continue
    }
    const aliasesMatch = line.match(/^\s*aliases:\s*\[([^\]]*)\]/)
    if (aliasesMatch) {
      aliases = [...aliasesMatch[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1])
      continue
    }
    if (/^\s*definition:\s*/.test(line)) {
      flushIfReady()
    }
  }
  flushIfReady()

  return terms
}

function buildCodeIndex(terms: CodeTerm[]): Map<string, CodeTerm> {
  const index = new Map<string, CodeTerm>()
  for (const term of terms) {
    for (const key of [term.id, term.name, ...term.aliases]) {
      const n = normalize(key)
      if (n && !index.has(n)) {
        index.set(n, term)
      }
    }
  }
  return index
}

function isImplemented(card: DocCard, codeIndex: Map<string, CodeTerm>): CodeTerm | undefined {
  for (const key of candidateKeys(card.title)) {
    const hit = codeIndex.get(key)
    if (hit) return hit
  }
  return undefined
}

function runSummaryAndValidate(
  sections: ReadmeSection[],
  declaredTotal: number | null,
  docsBySection: Map<string, DocCard[]>,
  codeBySection: Map<string, CodeTerm[]>,
): void {
  const errors: string[] = []
  const warnings: string[] = []
  let totalDocs = 0
  let totalCode = 0
  let totalMissing = 0

  console.log('section  | docs | code | missing')
  console.log('---------+------+------+--------')

  for (const sec of sections) {
    const docCards = docsBySection.get(sec.sectionId) ?? []
    const codeTerms = codeBySection.get(sec.sectionId) ?? []
    const codeIndex = buildCodeIndex(codeTerms)

    let missingCount = 0
    for (const card of docCards) {
      if (!isImplemented(card, codeIndex)) {
        missingCount++
      }
      if (sec.sectionId === 'style' && card.hasSource) {
        errors.push(`style.md must not have 출처: "${card.rawHeader}"`)
      }
      if (sec.sectionId !== 'style' && card.isAdded && !card.hasSource) {
        if (sec.sectionId === 'edit' || sec.sectionId === 'look') {
          warnings.push(`${sec.file} added card missing 출처: "${card.rawHeader}"`)
        } else {
          errors.push(`${sec.file} added card missing 출처: "${card.rawHeader}"`)
        }
      }
    }

    if (docCards.length !== sec.count) {
      errors.push(`README.md count mismatch for ${sec.file}: table=${sec.count}, actual=${docCards.length}`)
    }

    totalDocs += docCards.length
    totalCode += codeTerms.length
    totalMissing += missingCount

    console.log(
      `${sec.sectionId.padEnd(8)} | ${String(docCards.length).padStart(4)} | ${String(codeTerms.length).padStart(4)} | ${String(missingCount).padStart(7)}`,
    )
  }

  console.log('---------+------+------+--------')
  console.log(
    `${'TOTAL'.padEnd(8)} | ${String(totalDocs).padStart(4)} | ${String(totalCode).padStart(4)} | ${String(totalMissing).padStart(7)}`,
  )

  if (declaredTotal !== null && declaredTotal !== totalDocs) {
    errors.push(`README.md total mismatch: declared=${declaredTotal}, actual=${totalDocs}`)
  }

  if (warnings.length > 0) {
    console.log('\nWarnings:')
    for (const warn of warnings) {
      console.log(`- ${warn}`)
    }
  }

  if (errors.length > 0) {
    console.error('\nValidation errors:')
    for (const err of errors) {
      console.error(`- ${err}`)
    }
    process.exitCode = 1
  } else {
    console.log('\nValidation OK.')
  }
}

function runMissing(
  targetSection: string | undefined,
  sections: ReadmeSection[],
  docsBySection: Map<string, DocCard[]>,
  codeBySection: Map<string, CodeTerm[]>,
): void {
  const filtered = targetSection
    ? sections.filter((s) => s.sectionId === targetSection.toLowerCase())
    : sections

  if (filtered.length === 0) {
    console.error(`Unknown section: ${targetSection}`)
    process.exitCode = 1
    return
  }

  for (const sec of filtered) {
    const docCards = docsBySection.get(sec.sectionId) ?? []
    const codeIndex = buildCodeIndex(codeBySection.get(sec.sectionId) ?? [])
    const missing = docCards.filter((c) => !isImplemented(c, codeIndex))
    console.log(`\n[${sec.sectionId}] missing (${missing.length}/${docCards.length}):`)
    for (const card of missing) {
      console.log(`- ${card.title}`)
    }
  }
}

function runFind(
  query: string,
  sections: ReadmeSection[],
  docsBySection: Map<string, DocCard[]>,
  codeBySection: Map<string, CodeTerm[]>,
  excluded: { term: string; disposition: string; reason: string }[],
): void {
  const qNorm = normalize(query)
  const qLower = query.toLowerCase()
  let hits = 0

  for (const sec of sections) {
    const docCards = docsBySection.get(sec.sectionId) ?? []
    const codeTerms = codeBySection.get(sec.sectionId) ?? []
    const codeIndex = buildCodeIndex(codeTerms)

    for (const card of docCards) {
      const titleMatch =
        normalize(card.title).includes(qNorm) || card.title.toLowerCase().includes(qLower)
      const relMatch = card.relations.toLowerCase().includes(qLower)
      if (titleMatch || relMatch) {
        const impl = isImplemented(card, codeIndex)
        const tag = impl ? '[code+doc]' : '[doc-only]'
        const via = !titleMatch && relMatch ? ' (via 관계)' : ''
        console.log(`${tag} ${sec.sectionId}: ${card.title}${via}`)
        hits++
      }
    }

    for (const term of codeTerms) {
      const inAliases = term.aliases.some((a) => normalize(a).includes(qNorm))
      const inName = normalize(term.name).includes(qNorm)
      if (inAliases && !inName) {
        console.log(`[code+doc] ${sec.sectionId}: ${term.name} (alias match: ${term.aliases.join(', ')})`)
        hits++
      }
    }
  }

  for (const ex of excluded) {
    if (normalize(ex.term).includes(qNorm) || ex.term.toLowerCase().includes(qLower)) {
      console.log(`[excluded] ${ex.term} -> ${ex.disposition} (${ex.reason})`)
      hits++
    }
  }

  if (hits === 0) {
    console.log(`[not-found] "${query}"`)
  }
}

function main(): void {
  const args = process.argv.slice(2)
  const { sections, declaredTotal, excluded } = parseReadme()

  const docsBySection = new Map<string, DocCard[]>()
  const codeBySection = new Map<string, CodeTerm[]>()

  for (const sec of sections) {
    docsBySection.set(sec.sectionId, parseDocCards(sec.sectionId, sec.file))
    codeBySection.set(sec.sectionId, parseCodeTerms(sec.sectionId))
  }

  if (args[0] === '--missing') {
    runMissing(args[1], sections, docsBySection, codeBySection)
  } else if (args[0] === '--find') {
    const query = args.slice(1).join(' ').trim()
    if (!query) {
      console.error('Usage: node scripts/check-terms.ts --find <query>')
      process.exitCode = 1
      return
    }
    runFind(query, sections, docsBySection, codeBySection, excluded)
  } else {
    runSummaryAndValidate(sections, declaredTotal, docsBySection, codeBySection)
  }
}

main()
