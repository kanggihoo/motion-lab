import { ArrowDownIcon, Trash2Icon } from 'lucide-react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Button } from '@terms/components/ui/button'
import { Spinner } from '@terms/components/ui/spinner'

const frame = 'rounded-lg border border-slate-200 bg-white'

/** 포인터 드래그 하나를 추적한다. 시작 좌표 대비 이동량을 `onMove`에 넘긴다. */
function useDrag({ onStart, onMove, onEnd }: {
  onStart?: () => boolean | void
  onMove: (dx: number, dy: number) => void
  onEnd: (dx: number, dy: number, velocityY: number) => void
}) {
  const origin = useRef<{ x: number; y: number; t: number } | null>(null)
  const last = useRef({ dx: 0, dy: 0 })
  const speed = useRef(0)
  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (event.button !== 0 || onStart?.() === false) return
      origin.current = { x: event.clientX, y: event.clientY, t: event.timeStamp }
      last.current = { dx: 0, dy: 0 }
      speed.current = 0
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      const start = origin.current
      if (!start) return
      const dx = event.clientX - start.x
      const dy = event.clientY - start.y
      const dt = Math.max(1, event.timeStamp - start.t)
      speed.current = dy / dt
      last.current = { dx, dy }
      onMove(dx, dy)
    },
    onPointerUp() {
      if (!origin.current) return
      origin.current = null
      onEnd(last.current.dx, last.current.dy, speed.current)
    },
    onPointerCancel() {
      if (!origin.current) return
      origin.current = null
      onEnd(0, 0, 0)
    },
  }
}

const feed = ['새 소식이 있어요', '친구가 사진을 올렸어요', '댓글이 달렸어요', '오늘의 추천 글', '이번 주 인기 글', '지난주 요약']
const pullThreshold = 56

export function PullToRefreshDemo() {
  const [items, setItems] = useState(feed)
  const [pull, setPull] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [dragging, setDragging] = useState(false)
  const scroller = useRef<HTMLElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const count = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function refresh() {
    if (refreshing) return
    setRefreshing(true)
    setPull(pullThreshold)
    timer.current = window.setTimeout(() => {
      count.current += 1
      setItems((list) => [`방금 도착한 글 ${count.current}`, ...list])
      setRefreshing(false)
      setPull(0)
    }, 900)
  }

  const drag = useDrag({
    onStart: () => !refreshing && (scroller.current?.scrollTop ?? 0) <= 0 && (setDragging(true), true),
    onMove: (_dx, dy) => setPull(Math.max(0, Math.min(pullThreshold * 1.6, dy * 0.5))),
    onEnd: () => {
      setDragging(false)
      if (pull >= pullThreshold) refresh()
      else setPull(0)
    },
  })

  const ready = pull >= pullThreshold
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" aria-disabled={refreshing} onClick={refresh}>새로고침</Button>
        <output className="block">{refreshing ? '불러오는 중…' : ready ? '놓으면 새로고침' : pull > 0 ? '더 당기세요' : '목록 맨 위에서 아래로 당겨 보세요'}</output>
      </div>
      <div className={`relative overflow-hidden ${frame}`}>
        <div aria-hidden className="absolute inset-x-0 top-0 flex items-center justify-center gap-2 text-slate-700" style={{ height: pullThreshold }}>
          {refreshing ? <Spinner /> : <ArrowDownIcon className="size-4 transition-transform" style={{ transform: `rotate(${ready ? 180 : 0}deg)` }} />}
          <span>{refreshing ? '새로고침 중' : ready ? '놓기' : '당기기'}</span>
        </div>
        <section ref={scroller} tabIndex={0} aria-label="Pull to Refresh 데모 목록" {...drag}
          className="relative h-48 select-none overflow-y-auto overscroll-y-contain bg-white focus-visible:outline-2 focus-visible:outline-indigo-700"
          style={{ transform: `translateY(${pull}px)`, transition: dragging ? 'none' : 'transform 250ms cubic-bezier(0.2, 0.8, 0.2, 1)', touchAction: 'pan-y' }}>
          {items.map((item) => <p key={item} className="border-b px-3 py-4">{item}</p>)}
        </section>
      </div>
      <p>터치 화면에서는 브라우저의 스크롤 제스처가 드래그를 가로챌 수 있어서 위의 새로고침 버튼을 같이 둡니다.</p>
    </div>
  )
}

const mails = [
  ['민서', '회의 자료 공유드립니다'],
  ['지후', '내일 일정 확인 부탁드려요'],
  ['서연', '점심 같이 하실래요?'],
  ['도윤', '견적서 첨부했습니다'],
] as const

const revealWidth = 88

function SwipeRow({ sender, subject, onDelete }: { sender: string; subject: string; onDelete: () => void }) {
  const [offset, setOffset] = useState(0)
  const [open, setOpen] = useState(false)
  const [dragging, setDragging] = useState(false)
  const base = open ? -revealWidth : 0
  const drag = useDrag({
    onStart: () => { setDragging(true) },
    onMove: (dx) => setOffset(Math.max(-revealWidth * 1.4, Math.min(0, base + dx))),
    onEnd: () => {
      setDragging(false)
      const shouldOpen = offset < -revealWidth / 2
      setOpen(shouldOpen)
      setOffset(shouldOpen ? -revealWidth : 0)
    },
  })
  const x = dragging ? offset : base
  return (
    <li className="relative overflow-hidden border-b bg-red-700">
      <button type="button" tabIndex={-1} aria-hidden onClick={onDelete}
        className="absolute inset-y-0 right-0 flex items-center justify-center gap-1 font-semibold text-white" style={{ width: revealWidth }}>
        <Trash2Icon className="size-4" /> 삭제
      </button>
      <div {...drag} className="relative flex touch-pan-y items-center justify-between gap-2 bg-white px-3 py-3 select-none"
        style={{ transform: `translateX(${x}px)`, transition: dragging ? 'none' : 'transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
        <span className="min-w-0"><strong>{sender}</strong> <span className="block truncate">{subject}</span></span>
        <Button variant="outline" size="icon" aria-label={`${sender}의 메일 삭제`} onClick={onDelete}><Trash2Icon aria-hidden /></Button>
      </div>
    </li>
  )
}

export function SwipeToDeleteDemo() {
  const [rows, setRows] = useState<(readonly [string, string])[]>([...mails])
  const [removed, setRemoved] = useState<{ row: readonly [string, string]; index: number } | null>(null)
  function remove(index: number) {
    const row = rows[index]
    if (!row) return
    setRemoved({ row, index })
    setRows(rows.filter((_, i) => i !== index))
  }
  function undo() {
    if (!removed) return
    setRows((list) => [...list.slice(0, removed.index), removed.row, ...list.slice(removed.index)])
    setRemoved(null)
  }
  return (
    <div className="space-y-2">
      <ul className={`${frame} overflow-hidden`} aria-label="메일 목록">
        {rows.map(([sender, subject], index) => <SwipeRow key={sender} sender={sender} subject={subject} onDelete={() => remove(index)} />)}
        {rows.length === 0 && <li className="p-3">메일이 없습니다.</li>}
      </ul>
      <div className="flex min-h-8 flex-wrap items-center gap-2" role="status">
        {removed ? <><span>“{removed.row[1]}” 삭제됨</span><Button size="sm" variant="outline" onClick={undo}>실행 취소</Button></> : <span>행을 왼쪽으로 밀거나 오른쪽의 삭제 버튼을 누르세요.</span>}
      </div>
    </div>
  )
}

const dismissDistance = 80

export function SwipeToDismissDemo() {
  const [open, setOpen] = useState(true)
  const [offset, setOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [note, setNote] = useState('시트를 아래로 밀어 보세요.')
  const sheet = useRef<HTMLDivElement>(null)
  const drag = useDrag({
    onStart: () => { setDragging(true) },
    onMove: (_dx, dy) => setOffset(Math.max(0, dy)),
    onEnd: (_dx, dy, velocity) => {
      setDragging(false)
      if (dy > dismissDistance || velocity > 0.6) {
        setOpen(false)
        setNote(`닫힘 · ${Math.round(dy)}px 밀었습니다 (기준 ${dismissDistance}px)`)
      } else {
        setNote(`원래 자리로 복귀 · ${Math.round(dy)}px만 밀었습니다 (기준 ${dismissDistance}px)`)
      }
      setOffset(0)
    },
  })
  useEffect(() => { if (open) sheet.current?.focus() }, [open])
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" disabled={open} onClick={() => { setOpen(true); setNote('시트를 아래로 밀어 보세요.') }}>시트 열기</Button>
        <output className="block">{note}</output>
      </div>
      <div className={`relative h-56 overflow-hidden bg-slate-100 ${frame}`}>
        <p className="p-3">뒤에 있는 화면</p>
        <div ref={sheet} role="dialog" aria-label="바텀 시트" aria-hidden={!open} tabIndex={-1}
          onKeyDown={(event) => { if (event.key === 'Escape') { setOpen(false); setNote('Esc로 닫힘') } }}
          className="absolute inset-x-0 bottom-0 rounded-t-2xl border-t bg-white shadow-[0_-8px_16px_rgba(15,23,42,0.12)] outline-none"
          style={{ transform: open ? `translateY(${offset}px)` : 'translateY(110%)', transition: dragging ? 'none' : 'transform 260ms cubic-bezier(0.34, 1.4, 0.64, 1)', visibility: open || offset > 0 ? 'visible' : 'hidden' }}>
          <div {...drag} className="flex cursor-grab touch-none justify-center py-3 select-none" aria-label="시트 손잡이">
            <span aria-hidden className="h-1.5 w-10 rounded-full bg-slate-400" />
          </div>
          <div className="space-y-2 px-4 pb-4">
            <strong>공유 옵션</strong>
            <p>손잡이를 {dismissDistance}px 넘게 밀면 닫히고, 덜 밀면 되돌아옵니다.</p>
            <Button size="sm" variant="outline" onClick={() => { setOpen(false); setNote('닫기 버튼으로 닫힘') }}>닫기</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
