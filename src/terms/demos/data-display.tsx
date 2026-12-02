import { TokenList } from "@terms/components/TokenList"
import { Card, CardTitle } from "@terms/components/ui/card"
import { Checkbox } from "@terms/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@terms/components/ui/popover"
import { Table, TableBody, TableCell, TableRow } from "@terms/components/ui/table"

import { lazy, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { CheckIcon, ChevronRightIcon, EllipsisIcon, EllipsisVerticalIcon, GripVerticalIcon, InfoIcon, LightbulbIcon, LinkIcon, ListFilterIcon, MenuIcon, SlidersHorizontalIcon, SparklesIcon, TriangleAlertIcon } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@terms/components/ui/accordion'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@terms/components/ui/carousel'
import { useReducedMotion } from '@terms/lib/motion'
import { AccountTable, CompareColumns, OrderTable, TypesetPreview, type AccountRow, type AccountSort } from '@terms/components/DataPreviews'
import { previewPicture } from '@terms/components/preview-picture'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@terms/components/ui/avatar'
import { Badge } from '@terms/components/ui/badge'
import { Button } from '@terms/components/ui/button'
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockLine, CodeBlockTitle } from '@terms/components/ui/code-block'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@terms/components/ui/collapsible'
import { Input } from '@terms/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@terms/components/ui/input-group'
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@terms/components/ui/item'
import { Kbd } from '@terms/components/ui/kbd'
import { Tooltip, TooltipContent, TooltipTrigger } from '@terms/components/ui/tooltip'
import { useHighlightedCode } from '@terms/hooks/use-highlighted-code'


const questions = [
  ['무료로 시작할 수 있나요?', '개인 플랜은 무료입니다.'],
  ['팀원을 초대할 수 있나요?', '팀 메뉴에서 초대 링크를 만들 수 있습니다.'],
  ['언제든 취소할 수 있나요?', '설정에서 구독을 종료할 수 있습니다.'],
]

export function AccordionDemo() {
  const [multiple, setMultiple] = useState(false)
  const [open, setOpen] = useState<string[]>([])
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2">열림 방식
        <select value={String(multiple)} onChange={(event) => {
          const next = event.currentTarget.value === 'true'
          setMultiple(next)
          if (!next) setOpen((items) => items.slice(-1))
        }}>
          <option value="false">하나만 열림</option><option value="true">여러 개 열림</option>
        </select>
      </label>
      <Accordion multiple={multiple} value={open} onValueChange={setOpen}>
        {questions.map(([question, answer]) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger className="gap-2 [&>[data-slot=accordion-trigger-icon]]:hidden!">
              {question}
              <ChevronRightIcon aria-hidden className="ml-auto size-4 shrink-0 transition-transform group-aria-expanded/accordion-trigger:rotate-90" />
            </AccordionTrigger>
            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

const reviews = ['팀이 같은 화면에서 진행 상황을 확인해요.', '아이디어를 정리하는 시간이 줄었어요.', '새 팀원에게 작업 흐름을 보여 주기 쉬워요.', '리뷰할 내용을 한곳에서 찾을 수 있어요.', '진행 중인 과제를 놓치지 않게 됐어요.']

export function CarouselDemo() {
  const reduced = useReducedMotion()
  return (
    <Carousel aria-label="고객 리뷰" aria-roledescription="Carousel" tabIndex={0} className="mx-9"
      opts={reduced ? { duration: 0, watchDrag: false } : undefined}>
      <CarouselContent className="touch-pan-y touch-pinch-zoom">
        {reviews.map((review, index) => (
          <CarouselItem key={review} aria-roledescription="리뷰" aria-label={`${index + 1} / ${reviews.length}`}>
            <div className="min-h-[5.5rem] rounded-lg border bg-white p-3">
              <p className="mb-1 text-xs font-semibold text-indigo-800">리뷰 {index + 1} / {reviews.length}</p>
              <p>{review}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-9" aria-label="이전 리뷰" />
      <CarouselNext className="-right-9" aria-label="다음 리뷰" />
    </Carousel>
  )
}

export function CollapsibleDemo() {
  return (
    <CompareColumns>
      <Collapsible className="rounded border bg-white p-2">
        <CollapsibleTrigger render={<Button variant="outline" className="group w-full justify-between" />}>
          고급 설정<ChevronRightIcon aria-hidden className="group-aria-expanded:rotate-90" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2">자동 저장 주기 · 5분</CollapsibleContent>
      </Collapsible>
      <Accordion aria-label="여러 설정 항목">
        {['계정 설정', '알림 설정'].map((item) =>
          <AccordionItem key={item} value={item}><AccordionTrigger>{item}</AccordionTrigger><AccordionContent>{item} 상세 옵션</AccordionContent></AccordionItem>)}
      </Accordion>
    </CompareColumns>
  )
}

export function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="space-y-1">
        <Avatar><AvatarImage src={previewPicture} alt="산과 해" /><AvatarFallback>민</AvatarFallback></Avatar>
        <p>이미지</p>
      </div>
      <div className="space-y-1">
        <Avatar aria-label="서윤"><AvatarImage src="data:image/png;base64,AAAA" alt="" /><AvatarFallback>서</AvatarFallback></Avatar>
        <p>실패 · 이니셜</p>
      </div>
      <div className="space-y-1">
        <AvatarGroup aria-label="팀원 6명">
          {['정','민','윤'].map((name) => <Avatar key={name}><AvatarFallback>{name}</AvatarFallback></Avatar>)}
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
        <p>겹친 그룹</p>
      </div>
    </div>
  )
}

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">✓ 성공</Badge>
      <Badge variant="secondary">! 경고</Badge>
      <Badge variant="destructive">× 오류</Badge>
      <Badge variant="outline">○ 베타</Badge>
    </div>
  )
}

export function KbdDemo() {
  const [saved, setSaved] = useState(false)
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setSaved(true)}>저장 <Kbd>Ctrl+S</Kbd></Button>
        <Tooltip><TooltipTrigger render={<Button variant="outline" />}>단축키 도움말</TooltipTrigger>
          <TooltipContent>취소 <Kbd>Esc</Kbd></TooltipContent>
        </Tooltip>
      </div>
      <InputGroup><InputGroupInput aria-label="문서 검색" placeholder="문서 검색" />
        <InputGroupAddon align="inline-end"><Kbd>⌘K</Kbd></InputGroupAddon>
      </InputGroup>
      {saved && <output>✓ 예시 문서를 저장했습니다.</output>}
    </div>
  )
}

const services = [['문서','문서와 노트를 공유합니다.'],['저장소','코드 변경을 가져옵니다.'],['일정','회의 일정을 가져옵니다.']]

export function ItemDemo() {
  const [variant, setVariant] = useState<'default' | 'outline' | 'muted'>('outline')
  const [small, setSmall] = useState(false)
  const [disconnected, setDisconnected] = useState<string[]>([])
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <label>스타일 <select value={variant} onChange={(event) => setVariant(event.target.value as typeof variant)}>
          <option value="default">기본</option><option value="outline">외곽선</option><option value="muted">흐림</option>
        </select></label>
        <label><input type="checkbox" checked={small} onChange={(event) => setSmall(event.target.checked)} /> 작은 크기</label>
      </div>
      <ul className="space-y-1">
        {services.map(([name, description]) => name && (
          <li key={name}>
            <Item variant={variant} size={small ? 'sm' : 'default'}>
              <ItemMedia variant="icon"><LinkIcon aria-hidden /></ItemMedia>
              <ItemContent className="min-w-0"><ItemTitle>{name}</ItemTitle><ItemDescription>{description}</ItemDescription></ItemContent>
              <ItemActions>
                <Button size="sm" variant="outline" aria-label={`${name} ${disconnected.includes(name) ? '다시 연결' : '연결 해제'}`}
                  onClick={() => setDisconnected((items) => items.includes(name) ? items.filter((item) => item !== name) : [...items, name])}>
                  {disconnected.includes(name) ? '다시 연결' : '연결 해제'}
                </Button>
              </ItemActions>
            </Item>
          </li>
        ))}
      </ul>
    </div>
  )
}

const users: AccountRow[] = [
  '지우','민서','서준','예진','도윤','나연','윤서','지안','재민','하준',
  '현우','서연','지원','준우','아린','민준','하린','유진','시우','예준',
].map((name, index) => ({ id: index + 1, name, email: `team${index + 1}@example.com`, date: `2026-11-${String(21 - index).padStart(2, '0')}` }))

export function DataTableDemo() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<AccountSort>({ field: 'name', direction: 'ascending' })
  const [selected, setSelected] = useState<ReadonlySet<number>>(() => new Set())
  const rows = users.filter(({ name, email }) => `${name} ${email}`.includes(query.trim().toLowerCase()))
    .toSorted((left, right) => left[sort.field].localeCompare(right[sort.field], 'ko') * (sort.direction === 'ascending' ? 1 : -1))
  return (
    <div className="space-y-2">
      <Input type="search" aria-label="사용자 이름 또는 이메일 검색" placeholder="이름 또는 이메일 검색" value={query} onChange={(event) => setQuery(event.target.value)} />
      <output className="block">{rows.length}명 표시 · {selected.size}명 선택</output>
      <AccountTable rows={rows} sort={sort} selected={selected} onSort={(field) =>
        setSort({ field, direction: sort.field === field && sort.direction === 'ascending' ? 'descending' : 'ascending' })}
      onSelect={(id, checked) => {
        const next = new Set(selected)
        if (checked) next.add(id)
        else next.delete(id)
        setSelected(next)
      }} />
    </div>
  )
}

const SalesChart = lazy(() => import('@terms/components/SalesChart'))

export function ChartDemo() {
  const [kind, setKind] = useState<'bar' | 'line' | 'area'>('bar')
  return (
    <div className="space-y-2">
      <label>차트 종류 <select value={kind} onChange={(event) => setKind(event.target.value as typeof kind)}>
        <option value="bar">막대</option><option value="line">선</option><option value="area">영역</option>
      </select></label>
      <SalesChart kind={kind} />
    </div>
  )
}

const codeSamples = {
  tsx: { title: 'panel.tsx', text: 'export function Panel() {\n  return <section>요약</section>\n}' },
  bash: { title: '터미널', text: '$ pnpm build\n✓ built in 213ms\n$ pnpm check\nsim ok: 92 trips' },
  diff: { title: 'heading.diff', text: '-<h2>제목</h2>\n+<h2>프로젝트 요약</h2>' },
}

export function CodeBlockDemo() {
  const [language, setLanguage] = useState<keyof typeof codeSamples>('tsx')
  const { title, text } = codeSamples[language]
  const highlights = useHighlightedCode(text, language)
  return (
    <div className="space-y-2">
      <label>코드 예시 <select value={language} onChange={(event) => setLanguage(event.target.value as typeof language)}>
        <option value="tsx">TSX</option><option value="bash">터미널</option><option value="diff">diff</option>
      </select></label>
      <CodeBlock className="bg-white">
        <CodeBlockHeader><CodeBlockTitle>{title}</CodeBlockTitle>
          <CodeBlockActions><CodeBlockCopyButton value={text} /></CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent wrap lineNumbers className="overflow-x-auto">
          {highlights.map((line, index) => (
            <CodeBlockLine key={index} variant={language === 'diff' ? (index === 0 ? 'removed' : 'added') : 'default'}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
        <p className="hidden px-3 pb-2 group-has-[[data-copied]]/code-block:block">✓ 복사됨</p>
      </CodeBlock>
    </div>
  )
}

export function TypographyDemo() {
  const [styled, setStyled] = useState(false)
  const [large, setLarge] = useState(false)
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-3">
        <label><input type="checkbox" checked={styled} onChange={(event) => setStyled(event.target.checked)} /> Typeset 적용</label>
        <label><input type="checkbox" disabled={!styled} checked={large} onChange={(event) => setLarge(event.target.checked)} /> 큰 글자와 넓은 줄 간격</label>
      </div>
      <TypesetPreview styled={styled} large={large} />
    </div>
  )
}

export { OrderTable }

const documents = [['회의록','오늘의 회의 안건과 담당자'], ['가이드','팀 온보딩에 필요한 절차']]

export function ClickableCardDemo() {
  const [selected, setSelected] = useState('')
  return <div className="space-y-2">
    <div className="grid grid-cols-2 gap-2">
      {documents.map(([name]) => <a key={name} aria-label={`${name} 상세 보기`} href="#demo-document" className="rounded-lg" onClick={(event) => {
        event.preventDefault()
        setSelected(name ?? '')
        document.getElementById('demo-document')?.focus()
      }}><Card className="p-2"><CardTitle>{name} ↗</CardTitle></Card></a>)}
    </div>
    <p id="demo-document" tabIndex={-1} className="rounded border bg-white p-2">{documents.find(([name]) => name === selected)?.[1] ?? '카드를 선택하세요.'}</p>
  </div>
}

export function TokenDemo() {
  const initial = ['업데이트', '디자인', '기능']
  const [tokens, setTokens] = useState(initial)
  return <div className="space-y-2">
    <TokenList tokens={tokens} remove={(token) => setTokens(tokens.filter((item) => item !== token))} />
    <Button variant="outline" size="sm" onClick={() => setTokens(initial)}>다시 채우기</Button>
  </div>
}

export function DescriptionListDemo() {
  const [columns, setColumns] = useState(false)
  return <div className="space-y-2">
    <label><input type="checkbox" checked={columns} onChange={(event) => setColumns(event.target.checked)} /> 두 열로 보기</label>
    <dl className={`grid gap-x-3 gap-y-1 rounded border bg-white p-3 ${columns ? 'grid-cols-[max-content_1fr]' : ''}`}>
      <dt className="font-semibold">작성자</dt><dd>민서</dd>
      <dt className="font-semibold">수정일</dt><dd>11월 22일</dd>
      <dt className="font-semibold">공개 여부</dt><dd>팀 공개</dd>
    </dl>
  </div>
}

const treeRoot = '프로젝트'
const treeChildren = ['회의록.txt', '계획.md']
const treeLast = '안내.md'

export function TreeViewDemo() {
  const [expanded, setExpanded] = useState(true)
  const [focused, setFocused] = useState(treeRoot)
  const [opened, setOpened] = useState('')
  const nodes = useRef<Record<string, HTMLLIElement | null>>({})
  const visible = [treeRoot, ...(expanded ? treeChildren : []), treeLast]

  function item(name: string) {
    return {
      tabIndex: focused === name ? 0 : -1,
      ref: (node: HTMLLIElement | null) => { nodes.current[name] = node },
      onFocus: (event: React.FocusEvent<HTMLLIElement>) => { if (event.target === event.currentTarget) setFocused(name) },
      onClick: (event: React.MouseEvent<HTMLLIElement>) => {
        event.stopPropagation()
        nodes.current[name]?.focus()
        if (name === treeRoot) setExpanded(!expanded)
        else setOpened(name)
      },
      onKeyDown: (event: React.KeyboardEvent<HTMLLIElement>) => {
        if (event.target !== event.currentTarget) return
        const index = visible.indexOf(name)
        let next: string | undefined
        switch (event.key) {
          case 'ArrowDown': next = visible[index + 1]; break
          case 'ArrowUp': next = visible[index - 1]; break
          case 'Home': next = treeRoot; break
          case 'End': next = treeLast; break
          case 'ArrowRight': if (name === treeRoot) { if (expanded) next = treeChildren[0]; else setExpanded(true) }; break
          case 'ArrowLeft': if (name === treeRoot) setExpanded(false); else if (treeChildren.includes(name)) next = treeRoot; break
          case 'Enter':
          case ' ': if (name === treeRoot) setExpanded(!expanded); else setOpened(name); break
          default: return
        }
        event.preventDefault()
        event.stopPropagation()
        if (next) nodes.current[next]?.focus()
      },
    }
  }

  return <div className="space-y-2">
    <ul role="tree" aria-label="파일 트리" className="rounded border bg-white p-2">
      <li role="treeitem" aria-label={treeRoot} aria-expanded={expanded} {...item(treeRoot)} className="cursor-pointer rounded p-1">
        {expanded ? '▾' : '▸'} {treeRoot}
        {expanded && <fieldset className="border-s ps-3"><ul role="presentation">
          {treeChildren.map((name) => <li role="treeitem" aria-current={opened === name ? 'true' : undefined} key={name} {...item(name)} className="cursor-pointer rounded p-1">{name}</li>)}
        </ul></fieldset>}
      </li>
      <li role="treeitem" aria-current={opened === treeLast ? 'true' : undefined} {...item(treeLast)} className="cursor-pointer rounded p-1">{treeLast}</li>
    </ul>
    <output className="block">{opened ? `열린 파일 · ${opened}` : '열린 파일 없음'}</output>
  </div>
}

const tags = ['태그 A','태그 B','태그 C','태그 D']

export function OverflowListDemo() {
  const [width, setWidth] = useState(165)
  const frame = useRef<HTMLDivElement>(null)
  const [actual, setActual] = useState(width)
  useEffect(() => {
    const node = frame.current
    if (!node) return
    const resize = new ResizeObserver(([entry]) => { if (entry) setActual(entry.contentRect.width) })
    resize.observe(node)
    return () => resize.disconnect()
  }, [])
  const shown = actual >= 240 ? tags.length : Math.max(0, Math.floor((actual - 46) / 60))
  const hidden = tags.slice(shown)
  return <div className="space-y-2">
    <label className="flex flex-wrap items-center gap-2">목록 너비 <input type="range" min={90} max={300} value={width} onChange={(event) => setWidth(event.currentTarget.valueAsNumber)} /> <output>{width}px</output></label>
    <div ref={frame} style={{ width }} className="flex max-w-full items-center gap-1 rounded border bg-white p-1">
      {tags.slice(0, shown).map((tag) => <Badge key={tag} variant="outline" className="w-14 shrink-0">{tag}</Badge>)}
      {hidden.length > 0 && <Popover>
        <PopoverTrigger render={<Button size="xs" variant="outline" aria-label={`숨겨진 태그 ${hidden.length}개`} />}>+{hidden.length}</PopoverTrigger>
        <PopoverContent className="w-40"><PopoverTitle>나머지 태그</PopoverTitle><ul>{hidden.map((tag) => <li key={tag}>{tag}</li>)}</ul></PopoverContent>
      </Popover>}
    </div>
  </div>
}

const timestamp = new Date('2026-11-22T09:25:00+09:00')
const referenceTime = new Date('2026-11-22T09:30:00+09:00')
const exactTime = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' })
const relativeTime = new Intl.RelativeTimeFormat('ko-KR')

export function TimestampDemo() {
  const [relative, setRelative] = useState(true)
  return <div className="space-y-2">
    <label><input type="checkbox" checked={relative} onChange={(event) => setRelative(event.target.checked)} /> 상대 시간 사용</label>
    <p>작성 · <time dateTime={timestamp.toISOString()}>
      {relative ? relativeTime.format((timestamp.getTime() - referenceTime.getTime()) / 60000, 'minute') : exactTime.format(timestamp)}
    </time></p>
    <p className="text-slate-600">기준 · {exactTime.format(referenceTime)}</p>
  </div>
}

const messages = ['회의 안건', '디자인 검토', '팀 공지']

export function BulkActionBarDemo() {
  const [rows, setRows] = useState(messages)
  const [selected, setSelected] = useState<string[]>([])
  const [archived, setArchived] = useState(0)
  return <div className="space-y-2">
    {selected.length > 0 && <div className="flex flex-wrap items-center gap-2 rounded border bg-indigo-50 p-2">
      <output>{selected.length}건 선택</output>
      <Button size="sm" onClick={() => {
        setRows(rows.filter((row) => !selected.includes(row)))
        setArchived(selected.length)
        setSelected([])
      }}>선택한 행 보관</Button>
    </div>}
    <Table><TableBody>{rows.map((row) => <TableRow key={row}>
      <TableCell><Checkbox aria-label={`${row} 선택`} checked={selected.includes(row)} onCheckedChange={(checked) =>
        setSelected((previous) => checked ? [...previous, row] : previous.filter((item) => item !== row))} /></TableCell>
      <TableCell>{row}</TableCell>
    </TableRow>)}</TableBody></Table>
    {archived > 0 && <output className="block">✓ {archived}건 보관됨</output>}
    <Button variant="outline" size="sm" onClick={() => { setRows(messages); setSelected([]); setArchived(0) }}>목록 복원</Button>
  </div>
}

// ---- Before-After Slider ----
export function BeforeAfterSliderDemo() {
  const [pos, setPos] = useState(50)
  const frame = useRef<HTMLDivElement>(null)
  function fromPointer(event: PointerEvent<HTMLElement>) {
    const rect = frame.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    setPos(Math.max(0, Math.min(100, Math.round(((event.clientX - rect.left) / rect.width) * 100))))
  }
  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const step = event.shiftKey ? 10 : 2
    const next = event.key === 'ArrowLeft' ? pos - step : event.key === 'ArrowRight' ? pos + step : event.key === 'Home' ? 0 : event.key === 'End' ? 100 : null
    if (next === null) return
    event.preventDefault()
    setPos(Math.max(0, Math.min(100, next)))
  }
  return <div className="space-y-2">
    <div ref={frame} className="relative aspect-video max-w-md touch-pan-y overflow-hidden rounded-lg border select-none"
      onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); fromPointer(event) }}
      onPointerMove={(event) => { if (event.buttons) fromPointer(event) }}>
      <img src={previewPicture} alt="" draggable={false} className="absolute inset-0 size-full object-cover" style={{ filter: 'saturate(1.5) contrast(1.1)' }} />
      <img src={previewPicture} alt="" draggable={false} className="absolute inset-0 size-full object-cover"
        style={{ filter: 'grayscale(1) brightness(0.85)', clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="absolute top-2 left-2 rounded bg-slate-900 px-2 py-0.5 font-semibold text-white">보정 전</span>
      <span className="absolute top-2 right-2 rounded bg-indigo-700 px-2 py-0.5 font-semibold text-white">보정 후</span>
      <div role="slider" tabIndex={0} aria-label="보정 전후 비교 위치" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pos}
        aria-valuetext={`보정 전 ${pos}%`} onKeyDown={onKeyDown}
        className="absolute inset-y-0 flex w-8 -translate-x-1/2 cursor-ew-resize items-center justify-center outline-none focus-visible:[&>span]:ring-2 focus-visible:[&>span]:ring-indigo-700"
        style={{ left: `${pos}%` }}>
        <span aria-hidden className="absolute inset-y-0 w-0.5 bg-white shadow" />
        <span aria-hidden className="relative flex size-8 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-white">↔</span>
      </div>
    </div>
    <output className="block">보정 전 {pos}% · 보정 후 {100 - pos}%</output>
  </div>
}

// ---- Diff Viewer ----
const oldCode = ['function greet(name) {', "  const msg = 'Hello ' + name", '  console.log(msg)', '  return msg', '}']
const newCode = ["function greet(name, punctuation = '!') {", '  const msg = `Hello ${name}${punctuation}`', '  console.log(msg)', '  return msg.trim()', '}']

type DiffOp = { type: 'same' | 'del' | 'add'; text: string }

function diffLines(a: string[], b: string[]): DiffOp[] {
  const n = a.length
  const m = b.length
  const w = m + 1
  const table = new Array<number>((n + 1) * w).fill(0)
  const get = (i: number, j: number) => table[i * w + j] ?? 0
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      table[i * w + j] = a[i] === b[j] ? get(i + 1, j + 1) + 1 : Math.max(get(i + 1, j), get(i, j + 1))
    }
  }
  const ops: DiffOp[] = []
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (a[i] === b[j]) { ops.push({ type: 'same', text: a[i] ?? '' }); i++; j++ }
    else if (get(i + 1, j) >= get(i, j + 1)) { ops.push({ type: 'del', text: a[i] ?? '' }); i++ }
    else { ops.push({ type: 'add', text: b[j] ?? '' }); j++ }
  }
  while (i < n) ops.push({ type: 'del', text: a[i++] ?? '' })
  while (j < m) ops.push({ type: 'add', text: b[j++] ?? '' })
  return ops
}

function splitRows(ops: DiffOp[]) {
  const rows: { left?: DiffOp; right?: DiffOp }[] = []
  let dels: DiffOp[] = []
  let adds: DiffOp[] = []
  const flush = () => {
    for (let k = 0; k < Math.max(dels.length, adds.length); k++) rows.push({ left: dels[k], right: adds[k] })
    dels = []
    adds = []
  }
  for (const op of ops) {
    if (op.type === 'del') dels.push(op)
    else if (op.type === 'add') adds.push(op)
    else { flush(); rows.push({ left: op, right: op }) }
  }
  flush()
  return rows
}

function DiffLine({ op }: { op?: DiffOp }) {
  if (!op) return <div className="min-h-6 bg-slate-100" aria-hidden />
  const tone = op.type === 'del' ? 'bg-red-100 text-red-950' : op.type === 'add' ? 'bg-green-100 text-green-950' : ''
  const sign = op.type === 'del' ? '-' : op.type === 'add' ? '+' : ' '
  const text = op.type === 'del' ? <del>{op.text}</del> : op.type === 'add' ? <ins className="no-underline">{op.text}</ins> : op.text
  return <div className={`flex min-h-6 gap-2 px-2 ${tone}`}><span aria-hidden className="w-3 shrink-0 select-none">{sign}</span><span className="whitespace-pre">{text}</span></div>
}

export function DiffViewerDemo() {
  const [mode, setMode] = useState<'split' | 'unified'>('split')
  const ops = diffLines(oldCode, newCode)
  const added = ops.filter((op) => op.type === 'add').length
  const removed = ops.filter((op) => op.type === 'del').length
  return <div className="space-y-2">
    <div className="flex flex-wrap items-center gap-2">
      {(['split', 'unified'] as const).map((value) => <Button key={value} size="sm" variant={mode === value ? 'default' : 'outline'} aria-pressed={mode === value} onClick={() => setMode(value)}>{value === 'split' ? 'Split' : 'Unified'}</Button>)}
      <output className="block">+{added} / -{removed}</output>
    </div>
    <div className="overflow-x-auto rounded-lg border bg-white font-mono" role="group" aria-label={`변경 비교 (${mode})`}>
      {mode === 'unified'
        ? ops.map((op, index) => <DiffLine key={index} op={op} />)
        : <div className="grid min-w-[36rem] grid-cols-2 divide-x">
          <div aria-label="변경 전">{splitRows(ops).map((row, index) => <DiffLine key={index} op={row.left} />)}</div>
          <div aria-label="변경 후">{splitRows(ops).map((row, index) => <DiffLine key={index} op={row.right} />)}</div>
        </div>}
    </div>
  </div>
}

// ---- Marquee Selection ----
const marqueeItems = ['메모', '사진', '문서', '영상', '음악', '지도', '일정', '연락처', '설정']

export function MarqueeSelectionDemo() {
  const [selected, setSelected] = useState<string[]>([])
  const [box, setBox] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null)
  const area = useRef<HTMLDivElement>(null)
  function point(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }
  function hit(next: { x1: number; y1: number; x2: number; y2: number }) {
    const root = area.current
    if (!root) return
    const base = root.getBoundingClientRect()
    const left = Math.min(next.x1, next.x2)
    const right = Math.max(next.x1, next.x2)
    const top = Math.min(next.y1, next.y2)
    const bottom = Math.max(next.y1, next.y2)
    const ids = [...root.querySelectorAll<HTMLElement>('[data-item]')].filter((element) => {
      const rect = element.getBoundingClientRect()
      return rect.left - base.left < right && rect.right - base.left > left && rect.top - base.top < bottom && rect.bottom - base.top > top
    }).map((element) => element.dataset.item ?? '')
    setSelected(ids)
  }
  return <div className="space-y-2">
    <div ref={area} className="relative grid max-w-md touch-none grid-cols-3 gap-6 rounded-lg border bg-white p-6 select-none"
      onPointerDown={(event) => {
        if (event.target !== event.currentTarget) return
        const p = point(event)
        event.currentTarget.setPointerCapture(event.pointerId)
        const next = { x1: p.x, y1: p.y, x2: p.x, y2: p.y }
        setBox(next)
        setSelected([])
      }}
      onPointerMove={(event) => {
        if (!box) return
        const p = point(event)
        const next = { ...box, x2: p.x, y2: p.y }
        setBox(next)
        hit(next)
      }}
      onPointerUp={() => setBox(null)} onPointerCancel={() => setBox(null)}>
      {marqueeItems.map((item) => {
        const on = selected.includes(item)
        return <button key={item} type="button" data-item={item} aria-pressed={on}
          onClick={() => setSelected((list) => list.includes(item) ? list.filter((value) => value !== item) : [...list, item])}
          className={`rounded-md border-2 px-2 py-4 font-medium ${on ? 'border-indigo-700 bg-indigo-100 text-indigo-950' : 'border-slate-300 bg-white'}`}>
          {on && <span aria-hidden>✓ </span>}{item}
        </button>
      })}
      {box && <div aria-hidden className="pointer-events-none absolute border border-indigo-700 bg-indigo-500/20"
        style={{ left: Math.min(box.x1, box.x2), top: Math.min(box.y1, box.y2), width: Math.abs(box.x2 - box.x1), height: Math.abs(box.y2 - box.y1) }} />}
    </div>
    <output className="block">{selected.length}개 선택{selected.length > 0 && ` · ${selected.join(', ')}`}</output>
    <p>카드 사이 빈 공간에서 드래그하세요. 키보드는 카드를 하나씩 누르면 선택됩니다.</p>
  </div>
}

// ---- Minimap ----
const worldW = 1200
const worldH = 800
const miniScale = 0.1
const worldNodes = [
  [60, 60, '입력'], [360, 40, '검증'], [700, 90, '변환'], [980, 40, '저장'],
  [100, 340, '캐시'], [440, 300, '라우터'], [780, 360, '큐'], [1000, 300, '알림'],
  [200, 620, '로그'], [560, 600, '모니터'], [900, 620, '백업'],
] as const

export function MinimapDemo() {
  const scroller = useRef<HTMLDivElement>(null)
  const [view, setView] = useState({ x: 0, y: 0, w: 320, h: 200 })
  function sync() {
    const element = scroller.current
    if (element) setView({ x: element.scrollLeft, y: element.scrollTop, w: element.clientWidth, h: element.clientHeight })
  }
  useEffect(sync, [])
  function jump(event: PointerEvent<HTMLElement>) {
    const element = scroller.current
    if (!element) return
    const rect = event.currentTarget.getBoundingClientRect()
    element.scrollTo({ left: (event.clientX - rect.left) / miniScale - element.clientWidth / 2, top: (event.clientY - rect.top) / miniScale - element.clientHeight / 2 })
  }
  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const d = { ArrowLeft: [-80, 0], ArrowRight: [80, 0], ArrowUp: [0, -80], ArrowDown: [0, 80] }[event.key]
    if (!d) return
    event.preventDefault()
    scroller.current?.scrollBy(d[0] ?? 0, d[1] ?? 0)
  }
  return <div className="space-y-2">
    <div className="relative max-w-md">
      <div ref={scroller} tabIndex={0} aria-label="노드 캔버스" onScroll={sync} className="h-52 overflow-auto rounded-lg border bg-slate-50">
        <svg width={worldW} height={worldH} viewBox={`0 0 ${worldW} ${worldH}`} role="img" aria-label="노드 11개가 있는 큰 캔버스">
          {worldNodes.map(([x, y, label]) => <g key={label}>
            <rect x={x} y={y} width={150} height={70} rx={10} fill="#e0e7ff" stroke="#4338ca" strokeWidth={2} />
            <text x={x + 75} y={y + 42} textAnchor="middle" fontSize={22} fill="#1e1b4b">{label}</text>
          </g>)}
        </svg>
      </div>
      <div role="group" aria-label="Minimap. 방향키로 이동" tabIndex={0} onKeyDown={onKeyDown}
        onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); jump(event) }}
        onPointerMove={(event) => { if (event.buttons) jump(event) }}
        className="absolute right-4 bottom-4 cursor-crosshair touch-none rounded border-2 border-slate-700 bg-white/90 shadow focus-visible:outline-2 focus-visible:outline-indigo-700"
        style={{ width: worldW * miniScale, height: worldH * miniScale }}>
        <svg width={worldW * miniScale} height={worldH * miniScale} aria-hidden>
          {worldNodes.map(([x, y, label]) => <rect key={label} x={x * miniScale} y={y * miniScale} width={15} height={7} fill="#6366f1" />)}
          <rect data-testid="minimap-viewport" x={view.x * miniScale} y={view.y * miniScale} width={view.w * miniScale} height={view.h * miniScale} fill="rgba(67,56,202,0.15)" stroke="#4338ca" strokeWidth={2} />
        </svg>
      </div>
    </div>
    <output className="block">보는 위치 x {Math.round(view.x)}, y {Math.round(view.y)} (전체 {worldW}×{worldH})</output>
  </div>
}

// ---- Virtualized List ----
const virtualTotal = 10000
const virtualRow = 40
const virtualView = 240
const virtualOver = 3

export function VirtualizedListDemo() {
  const [top, setTop] = useState(0)
  const scroller = useRef<HTMLDivElement>(null)
  const start = Math.max(0, Math.floor(top / virtualRow) - virtualOver)
  const end = Math.min(virtualTotal, Math.ceil((top + virtualView) / virtualRow) + virtualOver)
  const rows = []
  for (let index = start; index < end; index++) rows.push(<div key={index} className="flex items-center border-b px-3" style={{ height: virtualRow }}>#{index + 1} 로그 항목</div>)
  return <div className="space-y-2">
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" variant="outline" onClick={() => scroller.current?.scrollTo({ top: 0 })}>처음으로</Button>
      <Button size="sm" variant="outline" onClick={() => scroller.current?.scrollTo({ top: (virtualTotal / 2) * virtualRow })}>5,000번째로</Button>
      <Button size="sm" variant="outline" onClick={() => scroller.current?.scrollTo({ top: virtualTotal * virtualRow })}>끝으로</Button>
    </div>
    <div ref={scroller} tabIndex={0} aria-label="10,000개 로그 목록" onScroll={(event) => setTop(event.currentTarget.scrollTop)}
      className="max-w-md overflow-auto rounded-lg border bg-white" style={{ height: virtualView }}>
      <div className="relative" style={{ height: virtualTotal * virtualRow }}>
        <div className="absolute inset-x-0 top-0" style={{ transform: `translateY(${start * virtualRow}px)` }}>{rows}</div>
      </div>
    </div>
    <output className="block">전체 {virtualTotal.toLocaleString()}개 · 실제 DOM {end - start}개 · 전체 높이 {(virtualTotal * virtualRow).toLocaleString()}px · scrollTop {Math.round(top).toLocaleString()}px</output>
  </div>
}

// ---- Sortable List ----
const sortableRow = 48

export function SortableListDemo() {
  const [items, setItems] = useState(['디자인 검토', 'API 연동', '테스트 작성', '배포 준비'])
  const [grabbed, setGrabbed] = useState<string | null>(null)
  const [note, setNote] = useState('손잡이를 끌거나, 손잡이에서 Space를 눌러 집은 뒤 ↑↓로 옮기세요.')
  const drag = useRef<{ item: string; startY: number; startIndex: number } | null>(null)
  const [dragging, setDragging] = useState<string | null>(null)
  function move(item: string, to: number) {
    const from = items.indexOf(item)
    const target = Math.max(0, Math.min(items.length - 1, to))
    if (from < 0 || from === target) return from
    const next = [...items]
    next.splice(from, 1)
    next.splice(target, 0, item)
    setItems(next)
    return target
  }
  return <div className="space-y-2">
    <ul aria-label="우선순위 목록" className="max-w-sm overflow-hidden rounded-lg border bg-white">
      {items.map((item, index) => {
        const held = grabbed === item || dragging === item
        return <li key={item} className={`flex items-center gap-2 border-b px-2 last:border-b-0 ${held ? 'bg-indigo-100 text-indigo-950' : ''}`} style={{ height: sortableRow }}>
          <button type="button" aria-label={`${item} 순서 변경`} aria-pressed={grabbed === item}
            className="flex size-8 cursor-grab touch-none items-center justify-center rounded text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-700"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId)
              drag.current = { item, startY: event.clientY, startIndex: index }
              setDragging(item)
            }}
            onPointerMove={(event) => {
              const d = drag.current
              if (d) move(d.item, d.startIndex + Math.round((event.clientY - d.startY) / sortableRow))
            }}
            onPointerUp={() => {
              const d = drag.current
              drag.current = null
              setDragging(null)
              if (d) setNote(`${d.item}: ${items.indexOf(d.item) + 1}번째에 놓음`)
            }}
            onPointerCancel={() => { drag.current = null; setDragging(null) }}
            onClick={(event) => {
              if (event.detail !== 0) return
              setGrabbed(grabbed === item ? null : item)
              setNote(grabbed === item ? `${item}: ${index + 1}번째에 놓음` : `${item}: 잡았습니다. ↑↓로 이동, Space로 놓기`)
            }}
            onBlur={() => { if (grabbed === item) setGrabbed(null) }}
            onKeyDown={(event) => {
              if (grabbed !== item) return
              if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault()
                const to = move(item, index + (event.key === 'ArrowUp' ? -1 : 1))
                setNote(`${item}: ${to + 1}번째로 이동 (전체 ${items.length}개)`)
              } else if (event.key === 'Escape') {
                setGrabbed(null)
                setNote(`${item}: 놓았습니다`)
              }
            }}>
            <GripVerticalIcon aria-hidden className="size-4" />
          </button>
          <span className="font-medium">{index + 1}. {item}</span>
        </li>
      })}
    </ul>
    <output className="block" aria-live="polite">{note}</output>
  </div>
}

// ---- Kanban Board ----
const kanbanColumns = ['할 일', '진행 중', '완료'] as const
type KanbanColumn = (typeof kanbanColumns)[number]
const kanbanSeed: { id: string; title: string; column: KanbanColumn }[] = [
  { id: 'a', title: '로그인 화면', column: '할 일' },
  { id: 'b', title: '결제 API', column: '할 일' },
  { id: 'c', title: '알림 설정', column: '진행 중' },
  { id: 'd', title: '온보딩', column: '완료' },
]

export function KanbanBoardDemo() {
  const [cards, setCards] = useState(kanbanSeed)
  const [note, setNote] = useState('카드를 다른 열로 끌어 놓거나 카드의 이동 버튼을 누르세요.')
  const [over, setOver] = useState<KanbanColumn | null>(null)
  function moveTo(id: string, column: KanbanColumn) {
    const card = cards.find((item) => item.id === id)
    if (!card || card.column === column) return
    setCards(cards.map((item) => item.id === id ? { ...item, column } : item))
    setNote(`${card.title}: ${card.column} → ${column}`)
  }
  return <div className="space-y-2">
    <div className="grid gap-2 sm:grid-cols-3">
      {kanbanColumns.map((column, columnIndex) => {
        const list = cards.filter((card) => card.column === column)
        return <section key={column} aria-label={`${column} 열`}
          onDragOver={(event) => { event.preventDefault(); setOver(column) }}
          onDragLeave={() => setOver((current) => current === column ? null : current)}
          onDrop={(event) => { event.preventDefault(); setOver(null); moveTo(event.dataTransfer.getData('text/plain'), column) }}
          className={`min-h-32 space-y-2 rounded-lg border-2 p-2 ${over === column ? 'border-indigo-700 bg-indigo-50' : 'border-slate-200 bg-slate-50'}`}>
          <h4 className="flex items-center justify-between font-semibold">{column}<span className="rounded-full bg-slate-200 px-2 text-slate-900">{list.length}</span></h4>
          {list.map((card) => <div key={card.id} draggable onDragStart={(event) => event.dataTransfer.setData('text/plain', card.id)}
            className="cursor-grab space-y-1 rounded-md border bg-white p-2 shadow-sm">
            <p className="font-medium">{card.title}</p>
            <div className="flex gap-1">
              {columnIndex > 0 && <Button size="sm" variant="outline" aria-label={`${card.title} ${kanbanColumns[columnIndex - 1]}로 이동`} onClick={() => moveTo(card.id, kanbanColumns[columnIndex - 1] as KanbanColumn)}>←</Button>}
              {columnIndex < kanbanColumns.length - 1 && <Button size="sm" variant="outline" aria-label={`${card.title} 다음 단계로 이동`} onClick={() => moveTo(card.id, kanbanColumns[columnIndex + 1] as KanbanColumn)}>다음 →</Button>}
            </div>
          </div>)}
        </section>
      })}
    </div>
    <output className="block" aria-live="polite">{note}</output>
  </div>
}

// ---- Activity Timeline ----
const timelineSteps = [
  { title: '주문 접수', at: '2026-12-01T09:10', label: '12월 1일 09:10' },
  { title: '결제 완료', at: '2026-12-01T09:12', label: '12월 1일 09:12' },
  { title: '배송 중', at: '2026-12-02T08:30', label: '12월 2일 08:30' },
  { title: '배송 완료', at: '2026-12-02T15:40', label: '12월 2일 15:40' },
]

export function ActivityTimelineDemo() {
  const [current, setCurrent] = useState(2)
  return <div className="space-y-2">
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" variant="outline" disabled={current >= timelineSteps.length} onClick={() => setCurrent(current + 1)}>다음 단계로</Button>
      <Button size="sm" variant="outline" onClick={() => setCurrent(2)}>처음 상태로</Button>
    </div>
    <ol aria-label="주문 이력" className="max-w-sm">
      {timelineSteps.map((step, index) => {
        const status = index < current ? '완료' : index === current ? '진행 중' : '대기'
        const last = index === timelineSteps.length - 1
        return <li key={step.title} aria-current={status === '진행 중' ? 'step' : undefined} className="relative flex gap-3 pb-5 last:pb-0">
          {!last && <span aria-hidden className={`absolute top-7 bottom-0 left-3 w-0.5 -translate-x-1/2 ${index < current ? 'bg-indigo-700' : 'bg-slate-300'}`} />}
          <span aria-hidden className={`relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${status === '완료' ? 'border-indigo-700 bg-indigo-700 text-white' : status === '진행 중' ? 'border-indigo-700 bg-white text-indigo-700' : 'border-slate-400 bg-white text-slate-500'}`}>
            {status === '완료' ? <CheckIcon className="size-3.5" /> : status === '진행 중' ? <span className="size-2.5 rounded-full bg-indigo-700" /> : null}
          </span>
          <div>
            <p className="font-semibold">{step.title} <span className="font-normal text-slate-700">· {status}</span></p>
            <p className="text-slate-700">{index <= current ? <time dateTime={step.at}>{step.label}</time> : '예정'}</p>
          </div>
        </li>
      })}
    </ol>
  </div>
}

// ---- Callout ----
const callouts = {
  note: { label: '참고 (Note)', icon: InfoIcon, tone: 'border-sky-700 bg-sky-50 text-sky-950', body: '이 설정은 새로고침 없이 바로 적용됩니다.' },
  tip: { label: '팁 (Tip)', icon: LightbulbIcon, tone: 'border-emerald-700 bg-emerald-50 text-emerald-950', body: '자주 쓰는 항목은 위쪽으로 끌어 고정해 두면 빠릅니다.' },
  warning: { label: '주의 (Warning)', icon: TriangleAlertIcon, tone: 'border-amber-700 bg-amber-50 text-amber-950', body: '삭제한 데이터는 30일이 지나면 복구할 수 없습니다.' },
} as const

export function CalloutDemo() {
  const [kind, setKind] = useState<keyof typeof callouts>('note')
  const c = callouts[kind]
  const Icon = c.icon
  return <div className="max-w-md space-y-2">
    <div className="flex flex-wrap gap-2">
      {(Object.keys(callouts) as (keyof typeof callouts)[]).map((key) => <Button key={key} size="sm" variant={kind === key ? 'default' : 'outline'} aria-pressed={kind === key} onClick={() => setKind(key)}>{callouts[key].label}</Button>)}
    </div>
    <p>데이터 내보내기는 설정 메뉴에서 시작합니다.</p>
    <aside className={`flex gap-3 rounded-md border-l-4 p-3 ${c.tone}`}>
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div><strong className="block">{c.label}</strong><p>{c.body}</p></div>
    </aside>
    <p>내보낸 파일은 CSV 형식으로 내려받습니다.</p>
  </div>
}

// ---- Icon Names ----
const BentoIcon = () => <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>{[3, 10, 17].flatMap((y) => [3, 10, 17].map((x) => <rect key={`${x}${y}`} x={x} y={y} width={4} height={4} rx={1} />))}</svg>
const WaffleIcon = () => <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>{[5, 12, 19].flatMap((y) => [5, 12, 19].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={2} />))}</svg>
const CaretIcon = () => <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden><path d="M6 9h12l-6 7z" /></svg>

const iconNames = [
  { name: 'Hamburger', icon: <MenuIcon aria-hidden />, use: '내비게이션 메뉴 열기', keyword: 'Menu' },
  { name: 'Kebab', icon: <EllipsisVerticalIcon aria-hidden />, use: '세로 점 3개. 더보기 메뉴', keyword: 'EllipsisVertical' },
  { name: 'Meatballs', icon: <EllipsisIcon aria-hidden />, use: '가로 점 3개. 더보기 메뉴', keyword: 'Ellipsis' },
  { name: 'Bento', icon: <BentoIcon />, use: '네모 9개. 앱·기능 모음', keyword: 'LayoutGrid' },
  { name: 'Waffle', icon: <WaffleIcon />, use: '점 9개. 앱 전환 메뉴', keyword: 'Grip' },
  { name: 'Chevron', icon: <ChevronRightIcon aria-hidden />, use: '다음·펼침 방향 화살표', keyword: 'ChevronRight' },
  { name: 'Caret', icon: <CaretIcon />, use: '드롭다운을 나타내는 작은 삼각형', keyword: 'Triangle (직접 그림)' },
  { name: 'Grip', icon: <GripVerticalIcon aria-hidden />, use: '드래그로 순서를 바꾸는 손잡이', keyword: 'GripVertical' },
  { name: 'Doner', icon: <ListFilterIcon aria-hidden />, use: '굵기가 줄어드는 줄. 필터·정렬', keyword: 'ListFilter' },
  { name: 'Sliders', icon: <SlidersHorizontalIcon aria-hidden />, use: '조절 노브. 설정·조정', keyword: 'SlidersHorizontal' },
  { name: 'Sparkles', icon: <SparklesIcon aria-hidden />, use: '반짝이. AI 기능', keyword: 'Sparkles' },
]

export function IconNamesDemo() {
  const [picked, setPicked] = useState(0)
  const [copied, setCopied] = useState(false)
  const item = iconNames[picked] ?? iconNames[0]!
  return <div className="max-w-md space-y-2">
    <div role="group" aria-label="아이콘 이름 모음" className="grid grid-cols-4 gap-2 sm:grid-cols-6">
      {iconNames.map((entry, index) => <button key={entry.name} type="button" aria-label={entry.name} aria-pressed={picked === index}
        onClick={() => { setPicked(index); setCopied(false) }}
        className={`flex h-12 items-center justify-center rounded-md border-2 [&_svg]:size-5 ${picked === index ? 'border-indigo-700 bg-indigo-50 text-indigo-950' : 'border-slate-300 bg-white'}`}>{entry.icon}</button>)}
    </div>
    <div className="space-y-1 rounded-lg border bg-slate-50 p-3" aria-live="polite">
      <p><strong>{item.name}</strong> · {item.use}</p>
      <p className="flex flex-wrap items-center gap-2">lucide <code className="rounded bg-white px-1 ring-1 ring-slate-300">{item.keyword}</code>
        <Button size="sm" variant="outline" onClick={() => { void navigator.clipboard?.writeText(item.name).catch(() => undefined); setCopied(true) }}>{copied ? '복사됨' : '요청용 이름 복사'}</Button></p>
      <p className="text-slate-700">버튼 안에 넣을 때는 <code>aria-label</code>이 필요합니다.</p>
    </div>
  </div>
}
