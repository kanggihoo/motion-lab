import { PlusIcon } from 'lucide-react'
import { Button } from '@terms/components/ui/button'
import { useInnerScroller } from '@terms/hooks/use-inner-scroller'
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { AppShellPreview, ContainerPreview, StackPreview, BentoPreview, DirectionPreview, GridPreview, HeroPreview, MasonryPreview, RatioPreview, ResizablePreview, ScrollAreaPreview, SeparatorPreview, SidebarPreview, SplitPreview, StickyPreview } from '@terms/components/LayoutPreviews'

export function WidthDemo({ children }: { children: (width: number) => ReactNode }) {
  const [width, setWidth] = useState(640)
  const [available, setAvailable] = useState(320)
  const frame = useRef<HTMLDivElement>(null)
  const id = useId()

  useLayoutEffect(() => {
    const node = frame.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setAvailable(entry.contentRect.width)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const zoom = Math.min(1, available / width)

  return (
    <div className="space-y-3">
      <label className="flex items-center justify-between gap-2" htmlFor={id}>
        <span>미니 화면 폭</span><output htmlFor={id} className="font-mono tabular-nums">{width} px</output>
      </label>
      <input id={id} type="range" min={320} max={1280} step={16} value={width} onChange={(event) => setWidth(event.currentTarget.valueAsNumber)} className="block w-full accent-indigo-700" />
      <div ref={frame} className="min-w-0">
        <div style={{ width, zoom, fontSize: Math.min(42, Math.max(16, 11 / zoom)) }} className="mx-auto min-w-0 text-slate-900">
          {children(width)}
        </div>
      </div>
    </div>
  )
}

export function HeroDemo() {
  return <WidthDemo>{(width) => <HeroPreview narrow={width < 640} />}</WidthDemo>
}

export function GridDemo() {
  const [guides, setGuides] = useState(true)
  const [span, setSpan] = useState(false)
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <label><input type="checkbox" checked={guides} onChange={(event) => setGuides(event.target.checked)} /> 격자선</label>
        <label><input type="checkbox" checked={span} onChange={(event) => setSpan(event.target.checked)} /> 요약 카드가 2열 차지</label>
      </div>
      <WidthDemo>{(width) => <GridPreview columns={width < 480 ? 1 : width < 640 ? 2 : 4} guides={guides} span={span} />}</WidthDemo>
    </div>
  )
}

export function BentoDemo() {
  const [bento, setBento] = useState(true)
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2">배치 <select value={String(bento)} onChange={(event) => setBento(event.target.value === 'true')}><option value="false">Grid · 같은 크기</option><option value="true">Bento · 크기 차등</option></select></label>
      <WidthDemo>{(width) => <BentoPreview columns={width < 640 ? 1 : 3} bento={bento} />}</WidthDemo>
    </div>
  )
}

export function MasonryDemo() {
  const [masonry, setMasonry] = useState(true)
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2">배치 <select value={String(masonry)} onChange={(event) => setMasonry(event.target.value === 'true')}><option value="false">Grid · 행 정렬</option><option value="true">Masonry · 세로 흐름</option></select></label>
      <WidthDemo>{(width) => <MasonryPreview columns={width < 480 ? 1 : width < 640 ? 2 : 3} masonry={masonry} />}</WidthDemo>
      <p>CSS Masonry는 초안, 지원 진행 중. 이 데모는 CSS columns로 근사합니다.</p>
    </div>
  )
}

export function SidebarDemo() {
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState('개요')
  return (
    <WidthDemo>{(width) => (
      <SidebarPreview narrow={width < 640} expanded={expanded} selected={selected}
        onToggle={() => setExpanded(!expanded)} onSelect={setSelected} />
    )}</WidthDemo>
  )
}

export function StickyDemo() {
  return (
    <WidthDemo>{(width) => (
      <div className={width < 640 ? 'text-sm' : ''}>
        <StickyPreview />
      </div>
    )}</WidthDemo>
  )
}

export function SplitDemo() {
  const [ratio, setRatio] = useState<'50/50' | '40/60'>('50/50')
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2">이미지 / 설명 <select value={ratio} onChange={(event) => setRatio(event.target.value === '40/60' ? '40/60' : '50/50')}><option>50/50</option><option>40/60</option></select></label>
      <WidthDemo>{(width) => <SplitPreview narrow={width < 640} ratio={ratio} />}</WidthDemo>
    </div>
  )
}

export function AspectRatioDemo() {
  const [ratio, setRatio] = useState(16 / 9)
  const [fixed, setFixed] = useState(true)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="space-y-3">
      <label>비율 <select value={ratio} onChange={(event) => setRatio(Number(event.target.value))}>
        <option value={16 / 9}>16:9</option><option value={4 / 3}>4:3</option><option value={1}>1:1</option>
      </select></label>
      <label className="block"><input type="checkbox" checked={fixed} onChange={(event) => setFixed(event.target.checked)} /> 비율 고정</label>
      <button type="button" className="rounded border bg-white px-2 py-1" onClick={() => setLoaded(!loaded)}>{loaded ? '로드 전 보기' : '이미지 로드'}</button>
      <WidthDemo>{() => <RatioPreview ratio={ratio} fixed={fixed} loaded={loaded} />}</WidthDemo>
    </div>
  )
}

export function ResizableDemo() {
  const [vertical, setVertical] = useState(false)
  return (
    <div className="space-y-3">
      <label><input type="checkbox" checked={vertical} onChange={(event) => setVertical(event.target.checked)} /> 세로 분할</label>
      <WidthDemo>{() => <ResizablePreview vertical={vertical} />}</WidthDemo>
    </div>
  )
}

export function ScrollAreaDemo() {
  const [horizontal, setHorizontal] = useState(false)
  return (
    <div className="space-y-3">
      <label><input type="checkbox" checked={horizontal} onChange={(event) => setHorizontal(event.target.checked)} /> 가로 스크롤</label>
      <WidthDemo>{() => <ScrollAreaPreview horizontal={horizontal} />}</WidthDemo>
    </div>
  )
}

export function SeparatorDemo() {
  return <WidthDemo>{() => <SeparatorPreview />}</WidthDemo>
}

export function DirectionDemo() {
  const [rtl, setRtl] = useState(false)
  return (
    <div className="space-y-3">
      <label><input type="checkbox" checked={rtl} onChange={(event) => setRtl(event.target.checked)} /> RTL 사용</label>
      <WidthDemo>{() => <DirectionPreview direction={rtl ? 'rtl' : 'ltr'} />}</WidthDemo>
    </div>
  )
}

export function AppShellDemo() {
  const [page, setPage] = useState('문서')
  return <WidthDemo>{(width) => <AppShellPreview page={page} onChange={setPage} narrow={width < 640} />}</WidthDemo>
}

export function ContainerDemo() {
  const [constrained, setConstrained] = useState(true)
  return <div className="space-y-2">
    <label><input type="checkbox" checked={constrained} onChange={(event) => setConstrained(event.target.checked)} /> 최대 너비 720px</label>
    <WidthDemo>{(width) => <ContainerPreview width={width} constrained={constrained} />}</WidthDemo>
  </div>
}

export function StackDemo() {
  const [vertical, setVertical] = useState(true)
  const [gap, setGap] = useState(12)
  return <div className="space-y-2">
    <label><input type="checkbox" checked={vertical} onChange={(event) => setVertical(event.target.checked)} /> 세로 배치</label>
    <label className="flex flex-wrap items-center gap-2">간격 <input type="range" min={0} max={32} value={gap} onChange={(event) => setGap(event.currentTarget.valueAsNumber)} /> <output>{gap}px</output></label>
    <WidthDemo>{() => <StackPreview vertical={vertical} gap={gap} />}</WidthDemo>
  </div>
}

const articleParagraphs = ['개요', '설치', '설정', '배포', '문제 해결', '자주 묻는 질문', '변경 내역'] as const

function ArticleBody() {
  return <>{articleParagraphs.map((title) => (
    <section key={title} className="space-y-1 border-b px-3 py-4">
      <h5 className="font-semibold">{title}</h5>
      <p>{title}에 대한 설명이 이어집니다. 스크롤해서 읽어 내려가 보세요.</p>
    </section>
  ))}</>
}

export function HybridHeaderDemo() {
  const [hidden, setHidden] = useState(false)
  const last = useRef(0)
  const scroller = useRef<HTMLElement>(null)

  function onScroll() {
    const top = scroller.current?.scrollTop ?? 0
    const delta = top - last.current
    if (Math.abs(delta) < 4) return
    // 아래로 내리면 숨기고, 위로 올리면 바로 보인다. 맨 위 근처에서는 항상 보인다.
    setHidden(delta > 0 && top > 48)
    last.current = top
  }

  return (
    <div className="space-y-2">
      <output className="block">헤더 상태 · <strong>{hidden ? '숨김 (아래로 스크롤 중)' : '표시'}</strong></output>
      <section ref={scroller} tabIndex={0} aria-label="Hybrid Header 데모 스크롤 영역" onScroll={onScroll}
        className="h-48 overflow-y-auto overscroll-contain rounded-lg border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-indigo-700">
        <header onFocusCapture={() => setHidden(false)}
          className={`sticky top-0 z-10 flex items-center justify-between border-b bg-indigo-100 px-3 py-2 transition-transform duration-200 ${hidden ? '-translate-y-full' : 'translate-y-0'}`}>
          <strong>Docs</strong>
          <Button size="sm" variant="outline">검색</Button>
        </header>
        <ArticleBody />
      </section>
      <p>아래로 내리면 헤더가 접히고, 조금만 올려도 다시 나옵니다. 숨은 상태에서 헤더의 버튼에 Tab으로 포커스가 닿으면 바로 드러납니다.</p>
    </div>
  )
}

export function ScrollShadowsDemo() {
  const [axis, setAxis] = useState<'y' | 'x'>('y')
  const [edge, setEdge] = useState({ start: false, end: true })
  const scroller = useRef<HTMLElement>(null)

  function sync() {
    const node = scroller.current
    if (!node) return
    const [pos, size, view] = axis === 'y'
      ? [node.scrollTop, node.scrollHeight, node.clientHeight]
      : [node.scrollLeft, node.scrollWidth, node.clientWidth]
    setEdge({ start: pos > 1, end: pos + view < size - 1 })
  }

  useLayoutEffect(sync, [axis])

  const shadow = 'pointer-events-none absolute z-10 transition-opacity duration-200'
  const horizontal = axis === 'x'
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2">방향 <select value={axis} onChange={(event) => setAxis(event.target.value === 'x' ? 'x' : 'y')}><option value="y">세로 목록</option><option value="x">가로 탭</option></select></label>
      <output className="block">{horizontal ? '왼쪽' : '위쪽'} 그림자 <strong>{edge.start ? '켜짐' : '꺼짐'}</strong> · {horizontal ? '오른쪽' : '아래쪽'} 그림자 <strong>{edge.end ? '켜짐' : '꺼짐'}</strong></output>
      <div className="relative">
        <span aria-hidden className={`${shadow} ${horizontal ? 'inset-y-0 left-0 w-6 bg-gradient-to-r' : 'inset-x-0 top-0 h-6 bg-gradient-to-b'} from-slate-900/30 to-transparent ${edge.start ? 'opacity-100' : 'opacity-0'}`} />
        <span aria-hidden className={`${shadow} ${horizontal ? 'inset-y-0 right-0 w-6 bg-gradient-to-l' : 'inset-x-0 bottom-0 h-6 bg-gradient-to-t'} from-slate-900/30 to-transparent ${edge.end ? 'opacity-100' : 'opacity-0'}`} />
        <section ref={scroller} key={axis} tabIndex={0} aria-label="Scroll Shadows 데모 스크롤 영역" onScroll={sync}
          className={`rounded-lg border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-indigo-700 ${horizontal ? 'flex overflow-x-auto' : 'h-36 overflow-y-auto'}`}>
          {['전체', '진행 중', '검토 중', '완료', '보관', '삭제됨', '초안', '공유됨'].map((label) => (
            <p key={label} className={`border-slate-100 px-4 py-3 ${horizontal ? 'shrink-0 whitespace-nowrap border-r' : 'border-b'}`}>{label}</p>
          ))}
        </section>
      </div>
    </div>
  )
}

export function FullBleedDemo() {
  const [bleed, setBleed] = useState(true)
  return (
    <div className="space-y-2">
      <label><input type="checkbox" checked={bleed} onChange={(event) => setBleed(event.target.checked)} /> 배너를 Full-Bleed로</label>
      <div className="grid grid-cols-[1fr_min(100%,22rem)_1fr] gap-y-2 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 py-3">
        <p className="col-start-2 rounded bg-white p-2">본문은 Container 안에 있습니다. 읽기 좋은 폭으로 제한됩니다.</p>
        <div className={`flex items-center justify-center gap-2 bg-indigo-200 py-6 font-semibold text-indigo-950 ${bleed ? 'col-span-full' : 'col-start-2 rounded'}`}>
          {bleed ? '↔ Full-Bleed 배너 · 화면 끝까지' : '↔ Container 안 배너'}
        </div>
        <p className="col-start-2 rounded bg-white p-2">배너 뒤에 본문이 이어집니다.</p>
      </div>
    </div>
  )
}

export function ScrollProgressDemo() {
  const [ratio, setRatio] = useState(0)
  const { scrollerProps } = useInnerScroller({ label: 'Scroll Progress 데모 스크롤 영역', onScroll: setRatio })
  return (
    <div className="space-y-2">
      <div className="relative">
        <div aria-hidden className="absolute inset-x-0 top-0 z-10 h-1.5 overflow-hidden rounded-t-lg bg-slate-200">
          <div className="h-full origin-left bg-indigo-700" style={{ transform: `scaleX(${ratio})` }} />
        </div>
        <section {...scrollerProps} className={`${scrollerProps.className} h-44 pt-1.5`}>
          <ArticleBody />
        </section>
      </div>
      <output className="block">읽은 위치 <strong className="tabular-nums">{Math.round(ratio * 100)}%</strong></output>
    </div>
  )
}

export function StickyActionBarDemo() {
  const [size, setSize] = useState('M')
  return (
    <div className="space-y-2">
      <section tabIndex={0} aria-label="Sticky Action Bar 데모 스크롤 영역"
        className="h-52 scroll-pb-16 overflow-y-auto overscroll-contain rounded-lg border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-indigo-700">
        <div className="space-y-2 p-3">
          <div className="flex h-24 items-center justify-center rounded bg-indigo-100 text-indigo-900">상품 이미지</div>
          <strong>오버핏 코튼 셔츠</strong>
          <div className="flex gap-2" role="group" aria-label="사이즈">
            {['S', 'M', 'L'].map((s) => <Button key={s} size="sm" variant={size === s ? 'default' : 'outline'} aria-pressed={size === s} onClick={() => setSize(s)}>{s}</Button>)}
          </div>
          {['소재', '세탁 방법', '배송 안내', '교환·반품'].map((t) => <p key={t} className="border-t py-6">{t} 안내가 이어집니다.</p>)}
        </div>
        <div className="sticky bottom-0 flex items-center justify-between gap-2 border-t bg-white px-3 py-2 shadow-[0_-4px_8px_rgba(15,23,42,0.08)]" style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}>
          <span>총 <strong>39,000원</strong> · {size}</span>
          <Button size="sm">구매하기</Button>
        </div>
      </section>
      <p>내용을 끝까지 내려도 하단 바가 남아 있습니다. 사이즈 버튼에 Tab으로 포커스를 옮기면 바에 가려지지 않고 위로 스크롤됩니다.</p>
    </div>
  )
}

export function FabDemo() {
  const [extended, setExtended] = useState(true)
  const [notes, setNotes] = useState(['회의 메모', '장보기 목록', '아이디어'])
  return (
    <div className="space-y-2">
      <label><input type="checkbox" checked={extended} onChange={(event) => setExtended(event.target.checked)} /> Extended FAB (아이콘 + 라벨)</label>
      <div className="relative">
        <section tabIndex={0} aria-label="FAB 데모 스크롤 영역"
          className="h-48 overflow-y-auto overscroll-contain rounded-lg border border-slate-200 bg-white pb-16 focus-visible:outline-2 focus-visible:outline-indigo-700">
          {notes.map((note, index) => <p key={`${note}-${index}`} className="border-b px-3 py-4">{note}</p>)}
        </section>
        <Button className="absolute right-3 bottom-3 z-10 rounded-full shadow-lg" size={extended ? 'default' : 'icon'}
          aria-label={extended ? undefined : '새 글'} onClick={() => setNotes((list) => [`새 글 ${list.length - 2}`, ...list])}>
          <PlusIcon aria-hidden />{extended ? '새 글' : null}
        </Button>
      </div>
      <output className="block">메모 {notes.length}개 · FAB는 목록을 스크롤해도 같은 자리에 있습니다.</output>
    </div>
  )
}
