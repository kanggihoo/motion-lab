import { CheckCircle2Icon, CircleXIcon, HeartIcon, InfoIcon, LockIcon, SaveIcon, TriangleAlertIcon, WifiOffIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@terms/components/ui/alert"

import { useEffect, useId, useRef, useState } from 'react'
import { EmptyPreview, ErrorPreview, LoadingPreview, SavePreview, type SaveStage } from '@terms/components/StatePreviews'
import { Button } from '@terms/components/ui/button'
import { Input } from '@terms/components/ui/input'
import { Spinner } from '@terms/components/ui/spinner'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@terms/components/ui/tabs'
import { useReducedMotion } from '@terms/lib/motion'

export function LoadingDemo() {
  const [seconds, setSeconds] = useState(3)
  const [progress, setProgress] = useState(0)
  const [run, setRun] = useState<{ start: number; duration: number } | null>(null)
  const reduced = useReducedMotion()
  const rangeId = useId()

  useEffect(() => {
    if (!run) return
    const finish = window.setTimeout(() => {
      setProgress(100)
      setRun(null)
    }, Math.max(0, run.duration - (performance.now() - run.start)))
    const timer = reduced ? undefined : window.setInterval(() => {
      setProgress(Math.min(99, Math.floor((performance.now() - run.start) * 100 / run.duration)))
    }, 80)
    return () => {
      window.clearInterval(timer)
      window.clearTimeout(finish)
    }
  }, [run, reduced])

  return (
    <div className="@container space-y-3">
      <label htmlFor={rangeId} className="flex items-center justify-between gap-2">로딩 시간 <output htmlFor={rangeId}>{seconds}초</output></label>
      <input id={rangeId} type="range" min={1} max={8} value={seconds} className="block w-full accent-indigo-700" onChange={(event) => setSeconds(event.target.valueAsNumber)} />
      <Button aria-disabled={run !== null} onClick={() => {
        if (run) return
        setProgress(0)
        setRun({ start: performance.now(), duration: seconds * 1000 })
      }}>불러오기</Button>
      <LoadingPreview busy={run !== null} completed={progress === 100} progress={progress} reduced={reduced} />
    </div>
  )
}

const emptyScenarios = [
  { id: 'first', label: '최초 빈 화면' },
  { id: 'no-results', label: '검색 결과 없음' },
  { id: 'no-filter-results', label: '필터 결과 없음' },
  { id: 'all-caught-up', label: '모두 처리함' },
] as const

type EmptyScenario = (typeof emptyScenarios)[number]['id']

export function EmptyDemo() {
  const [scenario, setScenario] = useState<EmptyScenario>('first')
  const [created, setCreated] = useState(false)
  const [query, setQuery] = useState('zzzz')
  const [filtered, setFiltered] = useState(true)
  const [inbox, setInbox] = useState(0)
  const searchId = useId()
  return (
    <Tabs value={scenario} onValueChange={(value) => setScenario(value as EmptyScenario)}>
      <TabsList aria-label="Empty State 시나리오" className="h-auto flex-wrap" activateOnFocus>
        {emptyScenarios.map(({ id, label }) => <TabsTrigger key={id} value={id}>{label}</TabsTrigger>)}
      </TabsList>
      <TabsContent value="first" className="space-y-2">
        {created
          ? <output className="block rounded border bg-white p-3">프로젝트 1건 · 내 첫 프로젝트</output>
          : <EmptyPreview title="아직 프로젝트가 없습니다" description="프로젝트를 만들면 이 목록에 표시됩니다." actionLabel="첫 프로젝트 만들기" onAction={() => setCreated(true)} />}
        {created && <Button variant="outline" size="sm" onClick={() => setCreated(false)}>처음 상태로</Button>}
      </TabsContent>
      <TabsContent value="no-results" className="space-y-2">
        <label className="flex flex-wrap items-center gap-2" htmlFor={searchId}>검색어 <Input id={searchId} className="w-40" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        {query.trim() === 'design'
          ? <output className="block rounded border bg-white p-3">결과 1건 · design-system.md</output>
          : <EmptyPreview title={`"${query}"에 대한 결과가 없습니다`} description='철자를 확인하거나 "design"처럼 다른 검색어로 바꿔 보세요.' actionLabel="검색어 지우기" onAction={() => setQuery('')} />}
      </TabsContent>
      <TabsContent value="no-filter-results" className="space-y-2">
        {filtered
          ? <EmptyPreview title="조건에 맞는 항목이 없습니다" description="상태 = 보관됨 · 기간 = 지난 1분. 필터 때문에 0건입니다." actionLabel="필터 초기화" onAction={() => setFiltered(false)} />
          : <output className="block rounded border bg-white p-3">프로젝트 2건 · 디자인 시스템, 팀 협업</output>}
        {!filtered && <Button variant="outline" size="sm" onClick={() => setFiltered(true)}>필터 다시 걸기</Button>}
      </TabsContent>
      <TabsContent value="all-caught-up" className="space-y-2">
        {inbox === 0
          ? <div className="flex items-center gap-2 rounded border border-dashed bg-white p-3"><CheckCircle2Icon className="size-5 text-emerald-700" aria-hidden /><div><strong>✓ 모두 처리했습니다</strong><p>확인할 알림이 없습니다. 새 알림이 오면 여기에 표시됩니다.</p></div></div>
          : <output className="block rounded border bg-white p-3">확인할 알림 {inbox}건</output>}
        <Button variant="outline" size="sm" onClick={() => setInbox(inbox === 0 ? 2 : 0)}>{inbox === 0 ? '새 알림 도착' : '모두 확인'}</Button>
      </TabsContent>
    </Tabs>
  )
}

const errorScenarios = [
  { id: 'failed', label: '요청 실패' },
  { id: 'offline', label: '오프라인' },
  { id: 'permission-denied', label: '권한 없음' },
  { id: 'maintenance', label: '점검 중' },
] as const

type ErrorScenario = (typeof errorScenarios)[number]['id']

export function ErrorDemo() {
  const [scenario, setScenario] = useState<ErrorScenario>('failed')
  const [value, setValue] = useState('팀 회고')
  const [offline, setOffline] = useState(false)
  const [result, setResult] = useState<'idle' | 'failed' | 'saved'>('idle')
  const [online, setOnline] = useState(false)
  const [requested, setRequested] = useState(false)
  const [checks, setChecks] = useState(0)
  const fieldId = useId()
  return (
    <Tabs value={scenario} onValueChange={(next) => setScenario(next as ErrorScenario)}>
      <TabsList aria-label="Error State 시나리오" className="h-auto flex-wrap" activateOnFocus>
        {errorScenarios.map(({ id, label }) => <TabsTrigger key={id} value={id}>{label}</TabsTrigger>)}
      </TabsList>
      <TabsContent value="failed" className="space-y-3">
        <label><input type="checkbox" checked={offline} onChange={(event) => setOffline(event.target.checked)} /> 네트워크 끊기</label>
        <ErrorPreview fieldId={fieldId} value={value} failed={result === 'failed'} saved={result === 'saved'}
          onInput={(next) => { setValue(next); if (result === 'saved') setResult('idle') }}
          onSave={() => setResult(offline ? 'failed' : 'saved')} />
      </TabsContent>
      <TabsContent value="offline" className="space-y-2">
        {!online && <Alert role="alert"><WifiOffIcon aria-hidden /><AlertTitle>오프라인입니다</AlertTitle><AlertDescription>변경 사항은 이 기기에 보관되고, 연결되면 자동으로 저장됩니다.</AlertDescription></Alert>}
        <output className="block rounded border bg-white p-3">{online ? '✓ 온라인 · 보관한 변경 1건을 저장했습니다' : '문서 편집은 계속할 수 있습니다 · 저장 대기 1건'}</output>
        <Button variant="outline" size="sm" onClick={() => setOnline(!online)}>{online ? '연결 끊기' : '연결 복구'}</Button>
      </TabsContent>
      <TabsContent value="permission-denied" className="space-y-2">
        <Alert variant="destructive" role="alert"><LockIcon aria-hidden /><AlertTitle>접근 권한이 없습니다</AlertTitle><AlertDescription>이 문서는 소유자만 볼 수 있습니다. 접근을 요청하면 소유자에게 알림이 갑니다.</AlertDescription></Alert>
        <Button size="sm" disabled={requested} onClick={() => setRequested(true)}>{requested ? '요청을 보냈습니다' : '접근 요청'}</Button>
        {requested && <output className="block">✓ 소유자의 승인을 기다리는 중입니다.</output>}
      </TabsContent>
      <TabsContent value="maintenance" className="space-y-2">
        <div className="rounded border bg-white p-3"><strong>🛠 서비스 점검 중</strong><p>오늘 오후 3:00까지 점검합니다. 저장한 내용은 안전합니다.</p></div>
        <Button variant="outline" size="sm" onClick={() => setChecks(checks + 1)}>상태 확인</Button>
        <output className="block">{checks === 0 ? '아직 확인하지 않았습니다.' : `${checks}번째 확인 · 아직 점검 중입니다.`}</output>
      </TabsContent>
    </Tabs>
  )
}

const likeBase = 12

export function OptimisticUiDemo() {
  const [liked, setLiked] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'pending' | 'rolled-back'>('idle')
  const [fail, setFail] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function toggle() {
    if (phase === 'pending') return
    const previous = liked
    setLiked(!previous)
    setPhase('pending')
    timer.current = window.setTimeout(() => {
      if (fail) {
        setLiked(previous)
        setPhase('rolled-back')
      } else setPhase('idle')
    }, 1000)
  }

  return (
    <div className="space-y-3">
      <label><input type="checkbox" checked={fail} onChange={(event) => setFail(event.target.checked)} /> 서버 실패 시뮬레이션</label>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant={liked ? 'default' : 'outline'} aria-pressed={liked} aria-disabled={phase === 'pending'} onClick={toggle}>
          <HeartIcon aria-hidden fill={liked ? 'currentColor' : 'none'} />좋아요 <span className="tabular-nums">{likeBase + (liked ? 1 : 0)}</span>
        </Button>
        <output className="block">{phase === 'pending' ? '서버 확인 중… (화면은 이미 반영됨)' : phase === 'rolled-back' ? '' : liked ? '저장됨' : ''}</output>
      </div>
      {phase === 'rolled-back' && <Alert variant="destructive" role="alert"><CircleXIcon aria-hidden /><AlertTitle>저장하지 못해 되돌렸습니다</AlertTitle><AlertDescription>숫자를 원래 값 {likeBase + (liked ? 1 : 0)}으로 복구했습니다. 다시 눌러 보세요.</AlertDescription></Alert>}
    </div>
  )
}

const spinnerDelay = 300

export function DelayedSpinnerDemo() {
  const [ms, setMs] = useState(150)
  const [delayed, setDelayed] = useState(true)
  const [phase, setPhase] = useState<'idle' | 'loading' | 'done'>('idle')
  const [spinner, setSpinner] = useState(false)
  const [shown, setShown] = useState(false)
  const timers = useRef<number[]>([])
  const rangeId = useId()
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  function request() {
    if (phase === 'loading') return
    timers.current.forEach(window.clearTimeout)
    setPhase('loading')
    setShown(false)
    setSpinner(!delayed)
    if (!delayed) setShown(true)
    const wait = delayed ? window.setTimeout(() => { setSpinner(true); setShown(true) }, spinnerDelay) : undefined
    const done = window.setTimeout(() => { window.clearTimeout(wait); setSpinner(false); setPhase('done') }, ms)
    timers.current = wait === undefined ? [done] : [wait, done]
  }

  return (
    <div className="space-y-3">
      <label htmlFor={rangeId} className="flex items-center justify-between gap-2">응답 시간 <output htmlFor={rangeId} className="tabular-nums">{ms.toLocaleString()}ms</output></label>
      <input id={rangeId} type="range" min={100} max={1500} step={50} value={ms} className="block w-full accent-indigo-700" onChange={(event) => setMs(event.target.valueAsNumber)} />
      <label className="block"><input type="checkbox" checked={delayed} onChange={(event) => setDelayed(event.target.checked)} /> Delayed Spinner ({spinnerDelay}ms 뒤에 표시)</label>
      <Button aria-disabled={phase === 'loading'} onClick={request}>요청</Button>
      <div className="min-h-12 rounded border bg-white p-3" aria-busy={phase === 'loading'}>
        {spinner ? <span className="flex items-center gap-2"><Spinner aria-hidden /> 불러오는 중…</span>
          : phase === 'loading' ? <span className="text-slate-500">기다리는 중 (스피너 없음)</span>
          : phase === 'done' ? <output className="block">✓ 결과 표시 · 스피너 {shown ? '떴음' : '안 떴음'} ({ms}ms {ms < spinnerDelay || !delayed ? (delayed ? '<' : '·') : '≥'} {spinnerDelay}ms)</output>
          : <span className="text-slate-500">요청을 눌러 보세요.</span>}
      </div>
    </div>
  )
}

const saveLabels: Record<SaveStage, string> = {
  idle: '대기',
  loading: '저장 중',
  success: '저장 완료',
}

const stages: SaveStage[] = ['idle', 'loading', 'success']

export function MicroInteractionDemo() {
  const [stage, setStage] = useState<SaveStage>('idle')
  const [manual, setManual] = useState(false)
  useEffect(() => {
    if (manual || stage === 'idle') return
    const timer = setTimeout(() => setStage(stage === 'loading' ? 'success' : 'idle'), stage === 'loading' ? 900 : 2000)
    return () => clearTimeout(timer)
  }, [stage, manual])

  return (
    <div className="space-y-3">
      <SavePreview stage={stage} label={saveLabels[stage]} onSave={() => {
        if (stage !== 'idle') return
        setManual(false)
        setStage('loading')
      }} />
      <fieldset className="flex flex-wrap gap-2"><legend className="sr-only">저장 단계 멈춰 보기</legend>
        {stages.map((item) => (
          <Button key={item} size="sm" variant="outline" aria-pressed={manual && stage === item} onClick={() => {
            setManual(true)
            setStage(item)
          }}>{manual && stage === item ? '✓ ' : ''}{saveLabels[item]}</Button>
        ))}
      </fieldset>
    </div>
  )
}

export function AlertDemo() {
  return (
    <div className="space-y-2">
      <Alert role="note"><InfoIcon aria-hidden /><AlertTitle>정보 · 청구서 발행</AlertTitle><AlertDescription>이번 달 청구서를 확인할 수 있습니다.</AlertDescription></Alert>
      <Alert role="note"><TriangleAlertIcon aria-hidden /><AlertTitle>경고 · 결제 수단 만료 예정</AlertTitle><AlertDescription>다음 결제 전에 카드를 갱신하세요.</AlertDescription></Alert>
      <Alert role="note" variant="destructive"><CircleXIcon aria-hidden /><AlertTitle>오류 · 결제 실패</AlertTitle><AlertDescription>카드의 결제 한도를 확인하세요.</AlertDescription></Alert>
      <p>Alert는 화면에 남습니다. Toast는 잠깐 표시된 뒤 사라집니다.</p>
    </div>
  )
}

const statuses = [
  ['온라인','✓','bg-emerald-700'], ['오프라인','×','bg-slate-600'], ['점검','!','bg-amber-700'],
] as const

export function StatusDotDemo() {
  const [index, setIndex] = useState(0)
  const [name, symbol, color] = statuses[index] ?? statuses[0]
  return <div className="space-y-2">
    <label>상태 <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
      {statuses.map(([item], i) => <option key={item} value={i}>{item}</option>)}
    </select></label>
    <output className="flex items-center gap-2"><span aria-hidden className={`size-2.5 rounded-full ${color}`} /> {symbol} 민서 · {name}</output>
  </div>
}

export function VisuallyHiddenDemo() {
  const [hidden, setHidden] = useState(true)
  const [saved, setSaved] = useState(false)
  return <div className="space-y-2">
    <label className="block"><input type="checkbox" checked={hidden} onChange={(event) => setHidden(event.target.checked)} /> 화면에서 버튼 이름 숨기기</label>
    <Button variant="outline" onClick={() => setSaved(!saved)}><SaveIcon aria-hidden /><span className={hidden ? 'sr-only' : ''}>메모 저장</span></Button>
    {saved && <output className="block">✓ 저장됨</output>}
  </div>
}
