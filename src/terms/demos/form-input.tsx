import { TokenList } from "@terms/components/TokenList"
import { Card } from "@terms/components/ui/card"

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '@terms/components/ui/combobox'
import { NativeSelect, NativeSelectOption } from '@terms/components/ui/native-select'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@terms/components/ui/select'
import { CalendarIcon, ChevronDownIcon, PencilIcon, SaveIcon, SearchIcon, XIcon } from 'lucide-react'
import { Calendar } from '@terms/components/ui/calendar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@terms/components/ui/dropdown-menu'
import { previewPicture } from '@terms/components/preview-picture'
import type { DateRange } from 'react-day-picker'
import { CalendarPreview, SignupPreview } from '@terms/components/FormPreviews'
import { Button } from '@terms/components/ui/button'
import { ButtonGroup } from '@terms/components/ui/button-group'
import { Checkbox } from '@terms/components/ui/checkbox'
import { Input } from '@terms/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from '@terms/components/ui/input-group'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@terms/components/ui/input-otp'
import { Label } from '@terms/components/ui/label'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@terms/components/ui/popover'
import { RadioGroup, RadioGroupItem } from '@terms/components/ui/radio-group'
import { Slider } from '@terms/components/ui/slider'
import { Spinner } from '@terms/components/ui/spinner'
import { Switch } from '@terms/components/ui/switch'
import { Textarea } from '@terms/components/ui/textarea'
import { Toggle } from '@terms/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@terms/components/ui/toggle-group'


const sortOptions = [{ value: 'recent', label: '최신' }, { value: 'popular', label: '인기' }, { value: 'name', label: '이름' }]
const posts = [
  { name: '디자인 시스템', date: 12, likes: 18 },
  { name: '개발 가이드', date: 8, likes: 24 },
  { name: '팀 협업', date: 21, likes: 12 },
]
const sortPosts: Record<string, (a: typeof posts[number], b: typeof posts[number]) => number> = {
  recent: (a, b) => b.date - a.date,
  popular: (a, b) => b.likes - a.likes,
  name: (a, b) => a.name.localeCompare(b.name, 'ko'),
}

export function SelectDemo() {
  const [sort, setSort] = useState('recent')
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <div className="space-y-1">
          <p>shadcn Select</p>
          <Select items={sortOptions} value={sort} onValueChange={(value) => value && setSort(value)}>
            <SelectTrigger aria-label="shadcn 정렬 기준"><SelectValue /></SelectTrigger>
            <SelectContent>{sortOptions.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <label className="flex flex-col gap-1">Native Select
          <NativeSelect value={sort} onChange={(event) => setSort(event.target.value)}>
            {sortOptions.map(({ value, label }) => <NativeSelectOption key={value} value={value}>{label}</NativeSelectOption>)}
          </NativeSelect>
        </label>
      </div>
      <ol className="list-decimal space-y-1 pl-5" aria-label="정렬된 문서" aria-live="polite">
        {posts.toSorted(sortPosts[sort]).map(({ name, date, likes }) => <li key={name}>{name} · 11/{date} · 좋아요 {likes}</li>)}
      </ol>
    </div>
  )
}

const cities = ['서울', '서울특별시 중구', '서울특별시 종로구', '부산', '부산광역시 해운대구', '대전', '대구', '인천', '광주']

export function ComboboxDemo() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  return (
    <div className="space-y-2">
      <Combobox items={cities} value={selected} onValueChange={setSelected}
        open={open && query.trim().length >= 2} onOpenChange={setOpen}
        onInputValueChange={(value, details) => {
          setQuery(value)
          if (details.reason === 'input-change') setOpen(value.trim().length >= 2)
        }}>
        <ComboboxInput aria-label="도시 이름" placeholder="도시 이름 두 글자부터" showTrigger={false} />
        <ComboboxContent>
          <ComboboxEmpty>일치하는 도시가 없습니다.</ComboboxEmpty>
          <ComboboxList>{(city: string) => <ComboboxItem key={city} value={city}>{city}</ComboboxItem>}</ComboboxList>
        </ComboboxContent>
      </Combobox>
      <output className="block">선택 도시 · {selected ?? '선택 전'}</output>
    </div>
  )
}

const buttonVariants = [
  ['default', '기본'], ['secondary', '보조'], ['outline', '외곽선'],
  ['ghost', '고스트'], ['link', '링크'], ['destructive', '위험'],
] as const
const buttonSizes = [['sm', '작게'], ['default', '보통'], ['lg', '크게']] as const

export function ButtonDemo() {
  const [status, setStatus] = useState('누른 버튼이 없습니다.')
  const [loading, setLoading] = useState(false)
  return (
    <div className="space-y-2">
      <table className="w-full text-center">
        <caption className="sr-only">Button variant와 크기</caption>
        <thead><tr><th scope="col">스타일</th>{buttonSizes.map(([size, label]) => <th scope="col" key={size}>{label}</th>)}</tr></thead>
        <tbody>{buttonVariants.map(([variant, label]) => (
          <tr key={variant}><th scope="row">{label}</th>{buttonSizes.map(([size, sizeLabel]) => (
            <td key={size} className="p-0.5"><Button variant={variant} size={size} onClick={() => setStatus(`${label} · ${sizeLabel}`)}>{label}</Button></td>
          ))}</tr>
        ))}</tbody>
      </table>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="icon" aria-label="저장 아이콘" onClick={() => setStatus('아이콘 버튼 · 저장')}><SaveIcon aria-hidden /></Button>
        <Button disabled>비활성</Button>
        <Button variant="secondary" aria-pressed={loading} onClick={() => setLoading(!loading)}>
          {loading && <Spinner aria-hidden />} {loading ? '로딩 중 · 중지' : '로딩 상태 보기'}
        </Button>
      </div>
      <output className="block">{status}</output>
    </div>
  )
}

export function ButtonGroupDemo() {
  const [action, setAction] = useState('명령 대기')
  const [value, setValue] = useState('')
  const commands = ['복사', '붙여넣기', '잘라내기'].map((name) =>
    <Button size="sm" variant="outline" key={name} onClick={() => setAction(`${name} 실행`)}>{name}</Button>)
  return (
    <div className="space-y-2">
      <p>개별 버튼</p><div className="flex flex-wrap gap-2">{commands}</div>
      <p>Button Group</p><ButtonGroup aria-label="편집 명령">{commands}</ButtonGroup>
      <ButtonGroup aria-label="검색 입력과 버튼" className="max-w-full">
        <Input aria-label="검색어" value={value} onChange={(event) => setValue(event.target.value)} />
        <Button onClick={() => setAction(`검색 · ${value || '전체'}`)}>검색</Button>
      </ButtonGroup>
      <output className="block">{action}</output>
    </div>
  )
}

const formatting = [['B','굵게'], ['I','기울임'], ['U','밑줄']] as const

export function ToggleDemo() {
  const [flags, setFlags] = useState<string[]>([])
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">{formatting.map(([symbol, name]) => (
        <Toggle key={symbol} variant="outline" aria-label={name} pressed={flags.includes(symbol)} onPressedChange={(next) =>
          setFlags((previous) => next ? [...previous, symbol] : previous.filter((item) => item !== symbol))}>
          {symbol} {flags.includes(symbol) ? '켜짐' : '꺼짐'}
        </Toggle>
      ))}</div>
      <p className={`${flags.includes('B') ? 'font-bold' : ''} ${flags.includes('I') ? 'italic' : ''} ${flags.includes('U') ? 'underline' : ''}`}>선택한 서식을 적용한 예시입니다.</p>
    </div>
  )
}

export function ToggleGroupDemo() {
  const [multi, setMulti] = useState(false)
  const [alignment, setAlignment] = useState<string[]>(['왼쪽'])
  const [style, setStyle] = useState<string[]>([])
  const values = multi ? style : alignment
  const choices = multi ? ['굵게','기울임','밑줄'] : ['왼쪽','가운데','오른쪽']
  return (
    <div className="space-y-2">
      <label><input type="checkbox" checked={multi} onChange={(event) => setMulti(event.target.checked)} /> 여러 서식 선택</label>
      <ToggleGroup key={String(multi)} multiple={multi} value={values} onValueChange={(next) => {
        if (multi) setStyle(next)
        else if (next.length) setAlignment(next)
      }} variant="outline" aria-label={multi ? '서식' : '정렬'}>
        {choices.map((option) => <ToggleGroupItem key={option} value={option} size="sm">{option}</ToggleGroupItem>)}
      </ToggleGroup>
      <output className="block">선택 · {values.join(', ') || '없음'}</output>
    </div>
  )
}

const inputTypes = [
  ['email','이메일 · @ 키'], ['password','비밀번호 · 글자 숨김'],
  ['number','숫자 · 숫자 키패드'], ['search','검색 · 검색 키'],
] as const

export function InputDemo() {
  const id = useId()
  return (
    <div className="grid grid-cols-2 gap-2">
      {inputTypes.map(([type, label]) => <label className="min-w-0" key={type}>{label}<Input type={type} className="mt-1" /></label>)}
      <label htmlFor={`${id}-disabled`}>비활성<Input id={`${id}-disabled`} disabled placeholder="입력 불가" /></label>
      <label htmlFor={`${id}-invalid`}>오류 · @ 누락<Input id={`${id}-invalid`} type="email" aria-invalid defaultValue="name" /></label>
    </div>
  )
}

export function InputGroupDemo() {
  const [address, setAddress] = useState('example.com')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  return (
    <div className="space-y-2">
      <InputGroup>
        <InputGroupInput aria-label="검색" placeholder="검색" />
        <InputGroupAddon><SearchIcon aria-hidden /></InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="URL 주소" value={address} onChange={(event) => setAddress(event.target.value)} />
        <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
        <InputGroupAddon align="inline-end"><InputGroupButton onClick={async () => {
          try {
            await navigator.clipboard.writeText(`https://${address}`)
            setStatus('주소를 복사했습니다.')
          } catch {
            setStatus('주소를 복사할 수 없습니다.')
          }
        }}>복사</InputGroupButton></InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="채팅 입력" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="메시지" />
        <InputGroupAddon align="inline-end"><InputGroupButton disabled={!message.trim()} onClick={() => { setStatus(`전송 · ${message}`); setMessage('') }}>전송</InputGroupButton></InputGroupAddon>
      </InputGroup>
      <output className="block wrap-anywhere">{status}</output>
    </div>
  )
}

export function OtpDemo() {
  const [value, setValue] = useState('')
  return (
    <div className="space-y-2">
      <InputOTP aria-label="6자리 인증번호" maxLength={6} value={value} onChange={setValue} pattern="[0-9]*" inputMode="numeric">
        <InputOTPGroup>{Array.from({ length: 6 }, (_, index) => <InputOTPSlot key={index} index={index} />)}</InputOTPGroup>
      </InputOTP>
      <p>연습 코드 · <code>123456</code></p>
      <output className="block">{value.length === 6 ? '✓ 입력 완료 · 제출됨' : `${value.length} / 6자리`}</output>
    </div>
  )
}

export function TextareaDemo() {
  const id = useId()
  const [text, setText] = useState('')
  return (
    <div className="grid grid-cols-2 items-start gap-2">
      <label htmlFor={`${id}-fixed`}>고정 높이<Textarea id={`${id}-fixed`} value={text} maxLength={500} onChange={(event) => setText(event.target.value)} className="h-20 resize-none [field-sizing:fixed]" /></label>
      <label htmlFor={`${id}-auto`}>자동 높이<Textarea id={`${id}-auto`} value={text} maxLength={500} onChange={(event) => setText(event.target.value)} className="min-h-20 resize-none [field-sizing:content]" /></label>
      <output className="col-span-2">{text.length} / 500자</output>
    </div>
  )
}

export function LabelDemo() {
  const inputId = useId()

  return (
    <div className="space-y-2">
      <div className="space-y-1"><Label htmlFor={inputId}>연결된 이름표</Label><Input id={inputId} /></div>
      <div className="space-y-1"><span className="text-sm font-medium">연결되지 않은 이름표</span><Input aria-label="연결되지 않은 예시 입력" /></div>
    </div>
  )
}

export function FieldDemo() {
  const [horizontal, setHorizontal] = useState(false)
  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [validating, setValidating] = useState(false)
  const errors = validating ? {
    name: values.name.trim().length < 2 ? '이름을 두 글자 이상 입력하세요.' : undefined,
    email: !/^.+@.+\..+$/.test(values.email) ? '이메일 형식을 확인하세요.' : undefined,
    password: values.password.length < 8 ? '비밀번호를 8자 이상 입력하세요.' : undefined,
  } : {}
  return (
    <form noValidate className="space-y-3" onSubmit={(event) => { event.preventDefault(); setValidating(true) }}>
      <label><input type="checkbox" checked={horizontal} onChange={(event) => setHorizontal(event.target.checked)} /> 가로로 배치</label>
      <SignupPreview values={values} horizontal={horizontal} errors={errors} onChange={(field, value) => setValues((previous) => ({ ...previous, [field]: value }))} />
      <Button type="submit">검증</Button>
      {validating && !Object.values(errors).some(Boolean) && <output className="ml-2">✓ 입력 확인</output>}
    </form>
  )
}

const subscriptions = ['업데이트', '기능 소식', '이벤트']

export function CheckboxDemo() {
  const [selected, setSelected] = useState<string[]>([])
  const mixed = selected.length > 0 && selected.length < subscriptions.length
  return (
    <fieldset className="space-y-2">
      <legend className="sr-only">소식 구독 선택</legend>
      <label className="flex items-center gap-2">
        <Checkbox checked={selected.length === subscriptions.length} indeterminate={mixed}
          onCheckedChange={() => setSelected(selected.length === subscriptions.length ? [] : subscriptions)}
          aria-label="전체 선택" className="data-indeterminate:border-primary data-indeterminate:after:content-['−'] data-indeterminate:after:static [&[data-indeterminate]_svg]:hidden" />
        전체 선택 {mixed && '(− 일부 선택)'}
      </label>
      {subscriptions.map((item) => (
        <label className="flex items-center gap-2 pl-3" key={item}>
          <Checkbox aria-label={item} checked={selected.includes(item)} onCheckedChange={(checked) =>
            setSelected((previous) => checked ? [...previous, item] : previous.filter((name) => item !== name))} />{item}
        </label>
      ))}
    </fieldset>
  )
}

const delivery = [
  ['일반 배송', '2~3일 소요'], ['빠른 배송', '다음 날 도착'], ['방문 수령', '매장에서 직접 수령'],
] as const

export function RadioGroupDemo() {
  const [selected, setSelected] = useState('일반 배송')
  return (
    <div className="space-y-2">
      <RadioGroup value={selected} onValueChange={setSelected} aria-label="배송 방법">
        {delivery.map(([name, description]) => (
          <label className="flex items-center gap-2" key={name}><RadioGroupItem aria-label={name} value={name} /><span>{name} · {description}</span></label>
        ))}
      </RadioGroup>
      <label className="block">Select 비교 <NativeSelect value={selected} onChange={(event) => setSelected(event.target.value)}>
        {delivery.map(([name]) => <NativeSelectOption key={name}>{name}</NativeSelectOption>)}
      </NativeSelect></label>
    </div>
  )
}

export function SwitchDemo() {
  const id = useId()
  const [on, setOn] = useState(false)
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2"><Switch aria-label="알림 받기" checked={on} onCheckedChange={setOn} /> 알림 받기 · {on ? '켜짐' : '꺼짐'}</label>
      <label htmlFor={id}>알림 수신 주소 <Input id={id} type="email" disabled={!on} placeholder="name@example.com" /></label>
    </div>
  )
}

export function SliderDemo() {
  const [volume, setVolume] = useState([40])
  const [price, setPrice] = useState([20, 65])
  return (
    <div className="space-y-4 px-2 py-1">
      <div className="space-y-3">
        <output className="block">음량 · {volume[0]}%</output>
        <Slider value={volume} onValueChange={(value) => setVolume(typeof value === 'number' ? [value] : [...value])} getAriaLabel={() => '음량'} largeStep={10} />
      </div>
      <div className="space-y-3">
        <output className="block">가격 · {price[0]}~{price[1]}만 원</output>
        <Slider value={price} onValueChange={(value) => { if (typeof value !== 'number') setPrice([...value]) }} getAriaLabel={(index) => index === 0 ? '최소 가격' : '최대 가격'} largeStep={10} minStepsBetweenValues={1} />
      </div>
    </div>
  )
}

const dateDisplay = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long' })

function rangeLabel(range: DateRange | undefined) {
  if (!range?.from) return '선택 전'
  return range.to ? dateDisplay.formatRange(range.from, range.to) : `${dateDisplay.format(range.from)}부터`
}

export function CalendarDemo() {
  const [range, setRange] = useState(false)
  const [day, setDay] = useState<Date | undefined>()
  const [days, setDays] = useState<DateRange | undefined>()
  return (
    <div className="space-y-2">
      <label><input type="checkbox" checked={range} onChange={(event) => setRange(event.target.checked)} /> 기간 선택</label>
      {range ? <CalendarPreview range value={days} onSelect={setDays} /> : <CalendarPreview range={false} value={day} onSelect={setDay} />}
      <output className="block">{range ? rangeLabel(days) : day ? dateDisplay.format(day) : '선택 전'} · 11월 18일 예약 불가</output>
    </div>
  )
}

export function DatePickerDemo() {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [useRange, setUseRange] = useState(false)
  const [day, setDay] = useState<Date | undefined>()
  const [days, setDays] = useState<DateRange | undefined>()
  const caption = useRange ? (days?.from ? rangeLabel(days) : '기간 선택') : (day ? dateDisplay.format(day) : '날짜 선택')
  return (
    <div className="space-y-2">
      <label className="block"><input type="checkbox" checked={useRange} onChange={(event) => setUseRange(event.target.checked)} /> 기간 버전</label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" />}><CalendarIcon aria-hidden />{caption}</PopoverTrigger>
        <PopoverContent className="w-fit max-w-[calc(100vw-1.5rem)] p-2">
          <PopoverTitle className="sr-only">날짜 선택 달력</PopoverTitle>
          {useRange ? <CalendarPreview range value={days} onSelect={setDays} /> :
            <CalendarPreview range={false} value={day} onSelect={(next) => { setDay(next); if (next) setOpen(false) }} />}
        </PopoverContent>
      </Popover>
      <label htmlFor={id} className="block space-y-1">네이티브 날짜 입력<Input id={id} type="date" className="block max-w-full" /></label>
    </div>
  )
}

const subjects = ['제품 소식', '보안 알림', '이벤트']
export function MultiSelectorDemo() {
  const [choices, setChoices] = useState<string[]>([])
  return <fieldset className="space-y-2">
    <legend className="font-semibold">알림 주제</legend>
    {subjects.map((item) => <label key={item} className="flex items-center gap-2">
      <Checkbox aria-label={item} checked={choices.includes(item)} onCheckedChange={(checked) =>
        setChoices((previous) => checked ? [...previous, item] : previous.filter((name) => name !== item))} />{item}
    </label>)}
    <output className="block">{choices.length}개 선택 · {choices.join(', ') || '없음'}</output>
  </fieldset>
}

export function TokenizerDemo() {
  const [tokens, setTokens] = useState(['디자인'])
  const [value, setValue] = useState('')
  return <form className="space-y-2" onSubmit={(event) => {
    event.preventDefault()
    const token = value.trim()
    if (token && !tokens.includes(token)) { setTokens([...tokens, token]); setValue('') }
  }}>
    <TokenList tokens={tokens} remove={(token) => setTokens(tokens.filter((item) => item !== token))} />
    <div className="flex items-center gap-2">
      <Input aria-label="새 태그" placeholder="태그 입력 후 Enter" value={value} maxLength={40} onChange={(event) => setValue(event.target.value)} />
      <Button type="submit">추가</Button>
    </div>
  </form>
}

function boundQuantity(n: number) { return Math.max(0, Math.min(10, n)) }
export function NumberInputDemo() {
  const [value, setValue] = useState('2')
  const quantity = Number(value)
  return <div className="space-y-2">
    <ButtonGroup aria-label="수량 조절">
      <Button variant="outline" aria-label="수량 줄이기" disabled={quantity <= 0} onClick={() => setValue(String(boundQuantity(quantity - 1)))}>−</Button>
      <Input type="number" min={0} max={10} step={1} aria-label="수량" className="w-20" value={value}
        onChange={(event) => setValue(event.target.value)} onBlur={() => setValue(String(boundQuantity(Math.round(quantity))))} />
      <Button variant="outline" aria-label="수량 늘리기" disabled={quantity >= 10} onClick={() => setValue(String(boundQuantity(quantity + 1)))}>+</Button>
    </ButtonGroup>
    <p>허용 범위 · 0~10</p>
  </div>
}

export function FileInputDemo() {
  const [files, setFiles] = useState<File[]>([])
  const id = useId()
  return <div className="space-y-2">
    <div className="rounded-lg border border-dashed bg-white p-3" onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => { event.preventDefault(); setFiles(Array.from(event.dataTransfer.files)) }}>
      <Label htmlFor={id} className="mb-2 block">파일을 놓거나 선택하세요</Label>
      <Input id={id} type="file" multiple className="h-auto max-w-full"
        onChange={(event) => { setFiles(Array.from(event.currentTarget.files ?? [])); event.currentTarget.value = '' }} />
    </div>
    <ul className="space-y-1">
      {files.map((file, index) => <li className="flex flex-wrap items-center gap-2" key={index}>
        <span className="wrap-anywhere">{file.name} · {file.size.toLocaleString('ko-KR')}바이트</span>
        <Button size="sm" variant="outline" aria-label={`${file.name} 제거`} onClick={() => setFiles(files.filter((_, i) => i !== index))}>제거</Button>
      </li>)}
    </ul>
  </div>
}

const searchableDocuments = [{ name: '디자인 가이드', state: '공개' }, { name: '디자인 초안', state: '초안' }, { name: '보안 정책', state: '공개' }]

export function PowerSearchDemo() {
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const matches = searchableDocuments.filter((doc) => doc.name.includes(query.trim()) && (!state || state === doc.state))
  return <div className="space-y-2">
    <Input type="search" aria-label="문서 이름 필터" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="문서 이름" />
    <label>공개 상태 <select value={state} onChange={(event) => setState(event.target.value)}><option value="">모두</option><option>공개</option><option>초안</option></select></label>
    <output className="block">{matches.length}건</output>
    <ul className="space-y-1">{matches.map((doc) => <li key={doc.name}>{doc.name} · {doc.state}</li>)}</ul>
  </div>
}

export function RichTextEditorDemo() {
  const editor = useRef<HTMLDivElement>(null)
  const range = useRef<Range>(null)
  function format(command: 'bold' | 'formatBlock', value?: string) {
    editor.current?.focus()
    if (range.current && editor.current?.contains(range.current.commonAncestorContainer)) {
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range.current)
    }
    document.execCommand(command, false, value)
  }
  return <div className="space-y-2">
    <ButtonGroup aria-label="메모 서식">
      <Button variant="outline" onClick={() => format('bold')}>굵게</Button>
      <Button variant="outline" onClick={() => format('formatBlock', 'h4')}>제목</Button>
    </ButtonGroup>
    <div ref={editor} aria-label="서식 메모" contentEditable suppressContentEditableWarning
      className="min-h-24 rounded border bg-white p-3 wrap-anywhere [&_h4]:text-lg [&_h4]:font-semibold"
      onBlur={() => {
        const selection = window.getSelection()
        if (selection?.rangeCount) range.current = selection.getRangeAt(0).cloneRange()
      }}
      onPaste={(event) => { event.preventDefault(); document.execCommand('insertText', false, event.clipboardData.getData('text/plain')) }}>
      메모를 입력하거나 선택해 서식을 적용하세요.
    </div>
  </div>
}

export function SelectableCardDemo() {
  const [plan, setPlan] = useState('개인')
  const id = useId()
  return <RadioGroup aria-label="요금제" value={plan} onValueChange={setPlan}>
    {['개인', '팀'].map((name, index) => <Card key={name} className="relative flex-row items-center gap-2 p-3">
      <RadioGroupItem id={`${id}-${index}`} aria-label={name} value={name} />
      <label htmlFor={`${id}-${index}`} className="cursor-pointer after:absolute after:inset-0">
        <strong>{name}{name === plan ? ' · 선택됨' : ''}</strong><span className="block">{name === '개인' ? '개별 작업에 적합' : '공동 작업에 적합'}</span>
      </label>
    </Card>)}
  </RadioGroup>
}

type SlashBlock = { type: string; text: string }

const slashItems = [
  { type: 'heading', label: '제목', hint: 'Heading', keywords: 'heading title h1 제목' },
  { type: 'table', label: '표', hint: 'Table', keywords: 'table grid 표' },
  { type: 'callout', label: '콜아웃', hint: 'Callout', keywords: 'callout note 콜아웃 강조' },
  { type: 'divider', label: '구분선', hint: 'Divider', keywords: 'divider line hr 구분선' },
] as const

function SlashBlockView({ block }: { block: SlashBlock }) {
  if (block.type === 'heading') return <h5 className="text-lg font-bold">{block.text || '제목'}</h5>
  if (block.type === 'callout') return <p className="rounded border-l-4 border-indigo-700 bg-indigo-50 p-2">💡 {block.text || '콜아웃'}</p>
  if (block.type === 'divider') return <hr className="my-2 border-slate-400" />
  if (block.type === 'table') return <table className="w-full border text-center"><tbody><tr><td className="border p-1">A</td><td className="border p-1">B</td></tr><tr><td className="border p-1">1</td><td className="border p-1">2</td></tr></tbody></table>
  return <p>{block.text}</p>
}

export function SlashCommandMenuDemo() {
  const [blocks, setBlocks] = useState<SlashBlock[]>([{ type: 'text', text: '회의록' }])
  const [draft, setDraft] = useState('')
  const [active, setActive] = useState(0)
  const [dismissed, setDismissed] = useState(false)
  const id = useId()
  const match = /^\/(\S*)$/.exec(draft)
  const query = match?.[1]?.toLowerCase() ?? ''
  const items = match ? slashItems.filter((item) => item.keywords.includes(query)) : []
  const open = Boolean(match) && !dismissed
  const current = Math.min(active, Math.max(0, items.length - 1))

  function insert(type: string) {
    setBlocks((list) => [...list, { type, text: '' }])
    setDraft('')
    setActive(0)
  }
  return (
    <div className="space-y-2">
      <div className="space-y-2 rounded-lg border bg-white p-3">
        {blocks.map((block, index) => <SlashBlockView key={index} block={block} />)}
        <div className="relative">
          <Input role="combobox" aria-label="본문 입력. /를 입력하면 블록 메뉴가 열립니다" aria-expanded={open && items.length > 0} aria-controls={`${id}-menu`} aria-autocomplete="list"
            aria-activedescendant={open && items.length > 0 ? `${id}-${current}` : undefined} placeholder="/ 를 입력해 보세요 (예: /he)" value={draft}
            onChange={(event) => { setDraft(event.target.value); setActive(0); setDismissed(false) }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (open && event.key === 'Escape') { event.preventDefault(); setDismissed(true); return }
              if (open && items.length > 0) {
                if (event.key === 'ArrowDown') { event.preventDefault(); setActive((current + 1) % items.length) }
                else if (event.key === 'ArrowUp') { event.preventDefault(); setActive((current + items.length - 1) % items.length) }
                else if (event.key === 'Enter') { event.preventDefault(); insert(items[current]!.type) }
              } else if (event.key === 'Enter' && draft.trim() && !match) {
                event.preventDefault()
                setBlocks((list) => [...list, { type: 'text', text: draft.trim() }])
                setDraft('')
              }
            }} />
          {open && <ul id={`${id}-menu`} role="listbox" aria-label="삽입할 블록" className="absolute top-full left-0 z-10 mt-1 w-56 max-w-full rounded-lg border bg-white p-1 shadow-lg">
            {items.length === 0 && <li className="px-2 py-1 text-slate-600">일치하는 블록이 없습니다</li>}
            {items.map((item, index) => <li key={item.type} id={`${id}-${index}`} role="option" aria-selected={index === current}
              onMouseDown={(event) => { event.preventDefault(); insert(item.type) }} onMouseEnter={() => setActive(index)}
              className={`flex cursor-pointer justify-between rounded px-2 py-1 ${index === current ? 'bg-indigo-100 font-semibold' : ''}`}>
              <span>{index === current ? '▸ ' : ''}{item.label}</span><span className="text-slate-600">{item.hint}</span>
            </li>)}
          </ul>}
        </div>
      </div>
      <output className="block">블록 {blocks.length}개 · 방향키로 고르고 Enter로 삽입, Esc로 닫습니다.</output>
    </div>
  )
}

export function FormattingToolbarDemo() {
  const wrap = useRef<HTMLDivElement>(null)
  const editor = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null)
  const [inToolbar, setInToolbar] = useState(false)

  function measure() {
    const selection = window.getSelection()
    const box = wrap.current
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed || !box || !editor.current?.contains(selection.anchorNode)) {
      if (!inToolbar) setPos(null)
      return
    }
    const rect = selection.getRangeAt(0).getBoundingClientRect()
    const base = box.getBoundingClientRect()
    setPos({ left: rect.left - base.left + rect.width / 2, top: rect.top - base.top })
  }
  useEffect(() => {
    document.addEventListener('selectionchange', measure)
    return () => document.removeEventListener('selectionchange', measure)
  })
  function apply(command: 'bold' | 'italic' | 'createLink') {
    document.execCommand(command, false, command === 'createLink' ? 'https://example.com' : undefined)
    measure()
  }
  return (
    <div className="space-y-2">
      <div ref={wrap} className="relative pt-10">
        {pos && <div role="toolbar" aria-label="서식" onFocus={() => setInToolbar(true)} onBlur={() => setInToolbar(false)}
          className="absolute z-10 flex -translate-x-1/2 -translate-y-full gap-1 rounded-lg border bg-slate-900 p-1 shadow-lg" style={{ left: pos.left, top: pos.top - 6 }}>
          <Button size="sm" variant="secondary" onMouseDown={(event) => event.preventDefault()} onClick={() => apply('bold')}><strong>B</strong> 굵게</Button>
          <Button size="sm" variant="secondary" onMouseDown={(event) => event.preventDefault()} onClick={() => apply('italic')}><em>I</em> 기울임</Button>
          <Button size="sm" variant="secondary" onMouseDown={(event) => event.preventDefault()} onClick={() => apply('createLink')}>링크</Button>
        </div>}
        <div ref={editor} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="서식을 적용할 본문"
          className="min-h-20 rounded border bg-white p-3 wrap-anywhere focus-visible:outline-2 focus-visible:outline-indigo-700"
          onPaste={(event) => { event.preventDefault(); document.execCommand('insertText', false, event.clipboardData.getData('text/plain')) }}>
          단어를 드래그하거나 Shift+방향키로 선택하면 위에 서식 막대가 나타납니다. 선택을 풀면 사라집니다.
        </div>
      </div>
      <output className="block">{pos ? '선택됨 · 서식 막대 표시 중 (Tab으로 막대에 이동)' : '선택 없음 · 서식 막대 숨김'}</output>
    </div>
  )
}

export function InlineEditDemo() {
  const [title, setTitle] = useState('디자인 시스템 개편')
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(title)
  const [note, setNote] = useState('제목을 클릭하면 그 자리에서 수정할 수 있습니다.')
  const input = useRef<HTMLInputElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef(false)
  const skipBlur = useRef(false)
  useEffect(() => { if (editing) { input.current?.focus(); input.current?.select() } }, [editing])
  useEffect(() => { if (!editing && returnFocus.current) { trigger.current?.focus(); returnFocus.current = false } }, [editing])

  function commit() {
    if (skipBlur.current) { skipBlur.current = false; return }
    const next = draft.trim()
    if (next && next !== title) { setTitle(next); setNote(`✓ 저장됨 · “${next}”`) } else setNote(next ? '변경 없음' : '빈 제목은 저장하지 않고 되돌렸습니다.')
    returnFocus.current = true
    setEditing(false)
  }
  function cancel() {
    skipBlur.current = true
    setDraft(title)
    setNote('취소 · 원래 제목으로 되돌렸습니다.')
    returnFocus.current = true
    setEditing(false)
  }
  return (
    <div className="space-y-2">
      <div className="rounded-lg border bg-white p-3">
        <span className="block text-slate-600">프로젝트</span>
        {editing
          ? <Input ref={input} aria-label="프로젝트 제목" value={draft} onChange={(event) => setDraft(event.target.value)} onBlur={commit}
              onKeyDown={(event) => { if (event.nativeEvent.isComposing) return; if (event.key === 'Enter') { event.preventDefault(); skipBlur.current = false; commit() } else if (event.key === 'Escape') { event.preventDefault(); cancel() } }} />
          : <button ref={trigger} type="button" onClick={() => { setDraft(title); setEditing(true) }} aria-label={`${title}, 클릭해서 제목 수정`}
              className="group flex w-full items-center gap-2 rounded text-left text-lg font-bold hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-700">
              {title}<PencilIcon className="size-4 text-slate-500" aria-hidden />
            </button>}
      </div>
      <output className="block">{note} Enter로 저장, Esc로 취소합니다.</output>
    </div>
  )
}

export function SplitButtonDemo() {
  const [log, setLog] = useState('실행한 동작이 없습니다.')
  return (
    <div className="space-y-2">
      <ButtonGroup aria-label="저장 옵션">
        <Button onClick={() => setLog('저장 · 현재 파일에 바로 저장했습니다.')}><SaveIcon aria-hidden />저장</Button>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button size="icon" aria-label="다른 저장 방식 열기" />}><ChevronDownIcon aria-hidden /></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setLog('다른 이름으로 저장 · 새 파일 이름을 입력하세요.')}>다른 이름으로 저장</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLog('템플릿으로 저장 · 템플릿 목록에 추가했습니다.')}>템플릿으로 저장</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
      <output className="block">{log}</output>
    </div>
  )
}

const holdMs = 1500

export function HoldToConfirmDemo() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [note, setNote] = useState('버튼을 1.5초 동안 누르고 계세요.')
  const frame = useRef<number | undefined>(undefined)
  const start = useRef(0)
  const holding = useRef(false)
  useEffect(() => () => { if (frame.current) cancelAnimationFrame(frame.current) }, [])

  function tick(now: number) {
    if (!holding.current) return
    const ratio = Math.min(1, (now - start.current) / holdMs)
    setProgress(ratio)
    if (ratio >= 1) { holding.current = false; setDone(true); setNote('✓ 계정을 초기화했습니다.'); return }
    frame.current = requestAnimationFrame(tick)
  }
  function begin() {
    if (holding.current || done) return
    holding.current = true
    start.current = performance.now()
    setNote('누르는 중… 떼면 취소됩니다.')
    frame.current = requestAnimationFrame(tick)
  }
  function cancel() {
    if (!holding.current) return
    holding.current = false
    if (frame.current) cancelAnimationFrame(frame.current)
    setProgress(0)
    setNote('취소됨 · 끝까지 누르지 않아 실행하지 않았습니다.')
  }
  return (
    <div className="space-y-2">
      <button type="button" disabled={done} aria-describedby="hold-note"
        className="relative w-full overflow-hidden rounded-lg border-2 border-red-800 bg-white px-4 py-3 font-semibold text-red-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-indigo-700 disabled:opacity-70"
        onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); begin() }} onPointerUp={cancel} onPointerCancel={cancel}
        onKeyDown={(event) => { if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) { event.preventDefault(); begin() } }}
        onKeyUp={(event) => { if (event.key === ' ' || event.key === 'Enter') cancel() }} onBlur={cancel}>
        <span aria-hidden className="absolute inset-0 origin-left bg-red-200" style={{ transform: `scaleX(${progress})` }} />
        <span className="relative">{done ? '초기화 완료' : `계정 초기화 · 길게 누르기 ${Math.round(progress * 100)}%`}</span>
      </button>
      <output id="hold-note" className="block">{note}</output>
      {done && <Button size="sm" variant="outline" onClick={() => { setDone(false); setProgress(0); setNote('버튼을 1.5초 동안 누르고 계세요.') }}>다시 해 보기</Button>}
    </div>
  )
}

type RuleNode = { kind: 'rule'; id: number; field: 'status' | 'plan' | 'visits'; op: string; value: string }
type GroupNode = { kind: 'group'; id: number; op: 'AND' | 'OR'; children: RuleTree[] }
type RuleTree = RuleNode | GroupNode

const people = [
  { status: '활성', plan: '프로', visits: 24 }, { status: '활성', plan: '무료', visits: 3 }, { status: '휴면', plan: '프로', visits: 0 },
  { status: '활성', plan: '팀', visits: 40 }, { status: '휴면', plan: '무료', visits: 1 }, { status: '활성', plan: '프로', visits: 8 },
  { status: '해지', plan: '무료', visits: 0 }, { status: '활성', plan: '무료', visits: 12 }, { status: '휴면', plan: '팀', visits: 2 },
  { status: '활성', plan: '팀', visits: 5 },
]
const fieldInfo = {
  status: { label: '상태', options: ['활성', '휴면', '해지'], ops: ['같음', '다름'] },
  plan: { label: '플랜', options: ['무료', '프로', '팀'], ops: ['같음', '다름'] },
  visits: { label: '방문 횟수', options: null, ops: ['이상', '미만'] },
} as const

function matches(node: RuleTree, person: (typeof people)[number]): boolean {
  if (node.kind === 'rule') {
    const left = person[node.field]
    if (node.field === 'visits') return node.op === '이상' ? (left as number) >= Number(node.value) : (left as number) < Number(node.value)
    return node.op === '같음' ? left === node.value : left !== node.value
  }
  if (node.children.length === 0) return true
  return node.op === 'AND' ? node.children.every((child) => matches(child, person)) : node.children.some((child) => matches(child, person))
}
function describe(node: RuleTree): string {
  if (node.kind === 'rule') return `${fieldInfo[node.field].label} ${node.op} ${node.value}`
  return node.children.length === 0 ? '(조건 없음)' : `(${node.children.map(describe).join(` ${node.op} `)})`
}
function updateNode(node: RuleTree, id: number, change: (target: RuleTree) => RuleTree | null): RuleTree | null {
  if (node.id === id) return change(node)
  if (node.kind === 'rule') return node
  return { ...node, children: node.children.flatMap((child) => { const next = updateNode(child, id, change); return next ? [next] : [] }) }
}

let ruleId = 100
function newRule(): RuleNode { return { kind: 'rule', id: ++ruleId, field: 'plan', op: '같음', value: '프로' } }
type Change = (id: number, change: (target: RuleTree) => RuleTree | null) => void

function RuleGroup({ group, root, onChange }: { group: GroupNode; root: boolean; onChange: Change }) {
  return (
    <div className={`space-y-2 rounded-lg border p-2 ${root ? 'bg-white' : 'bg-slate-50'}`} role="group" aria-label={root ? '최상위 조건 그룹' : '중첩 조건 그룹'}>
      <div className="flex flex-wrap items-center gap-2">
        <span>다음 조건을</span>
        <ToggleGroup value={[group.op]} onValueChange={(value) => { const next = value[0]; if (next === 'AND' || next === 'OR') onChange(group.id, (t) => ({ ...(t as GroupNode), op: next })) }} aria-label="조건 결합 방식" variant="outline" size="sm">
          <ToggleGroupItem value="AND">모두 만족 (AND)</ToggleGroupItem>
          <ToggleGroupItem value="OR">하나라도 (OR)</ToggleGroupItem>
        </ToggleGroup>
        {!root && <Button size="sm" variant="outline" onClick={() => onChange(group.id, () => null)}>그룹 삭제</Button>}
      </div>
      {group.children.map((child) => child.kind === 'group'
        ? <RuleGroup key={child.id} group={child} root={false} onChange={onChange} />
        : <div key={child.id} className="flex flex-wrap items-center gap-1">
            <NativeSelect size="sm" aria-label="필드" value={child.field} onChange={(event) => {
              const field = event.target.value as RuleNode['field']
              onChange(child.id, (t) => ({ ...(t as RuleNode), field, op: fieldInfo[field].ops[0], value: field === 'visits' ? '5' : fieldInfo[field].options![0] }))
            }}>{Object.entries(fieldInfo).map(([key, info]) => <NativeSelectOption key={key} value={key}>{info.label}</NativeSelectOption>)}</NativeSelect>
            <NativeSelect size="sm" aria-label="연산자" value={child.op} onChange={(event) => onChange(child.id, (t) => ({ ...(t as RuleNode), op: event.target.value }))}>
              {fieldInfo[child.field].ops.map((op) => <NativeSelectOption key={op} value={op}>{op}</NativeSelectOption>)}</NativeSelect>
            {child.field === 'visits'
              ? <Input aria-label="값" type="number" min={0} className="w-20" value={child.value} onChange={(event) => onChange(child.id, (t) => ({ ...(t as RuleNode), value: event.target.value }))} />
              : <NativeSelect size="sm" aria-label="값" value={child.value} onChange={(event) => onChange(child.id, (t) => ({ ...(t as RuleNode), value: event.target.value }))}>
                  {fieldInfo[child.field].options!.map((option) => <NativeSelectOption key={option} value={option}>{option}</NativeSelectOption>)}</NativeSelect>}
            <Button size="icon" variant="outline" aria-label="조건 삭제" onClick={() => onChange(child.id, () => null)}><XIcon aria-hidden /></Button>
          </div>)}
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => onChange(group.id, (t) => ({ ...(t as GroupNode), children: [...(t as GroupNode).children, newRule()] }))}>+ 조건 추가</Button>
        <Button size="sm" variant="outline" onClick={() => onChange(group.id, (t) => ({ ...(t as GroupNode), children: [...(t as GroupNode).children, { kind: 'group', id: ++ruleId, op: 'OR', children: [newRule()] }] }))}>+ 그룹 추가</Button>
      </div>
    </div>
  )
}

export function RuleBuilderDemo() {
  const [root, setRoot] = useState<GroupNode>({ kind: 'group', id: 1, op: 'AND', children: [{ kind: 'rule', id: 2, field: 'status', op: '같음', value: '활성' }] })
  const count = people.filter((person) => matches(root, person)).length
  return (
    <div className="space-y-2">
      <RuleGroup group={root} root onChange={(id, change) => setRoot((current) => (updateNode(current, id, change) as GroupNode | null) ?? current)} />
      <output className="block"><strong>대상 {count}명</strong> / 전체 {people.length}명<span className="block text-slate-600">{describe(root)}</span></output>
    </div>
  )
}

const shop = [['티셔츠', 2], ['후드', 5], ['청바지', 6], ['니트', 7], ['코트', 12], ['스니커즈', 9], ['양말', 1], ['가방', 4]] as const

export function RangeSliderDemo() {
  const [range, setRange] = useState([2, 8])
  const shown = shop.filter(([, price]) => price >= range[0]! && price <= range[1]!)
  return (
    <div className="space-y-3">
      <div className="space-y-3 px-2 py-1">
        <output className="block">가격 · <strong>{range[0]}만 원 ~ {range[1]}만 원</strong></output>
        <Slider value={range} min={0} max={15} step={1} minStepsBetweenValues={0} onValueChange={(value) => { if (typeof value !== 'number') setRange([...value]) }}
          getAriaLabel={(index) => index === 0 ? '최소 가격' : '최대 가격'} largeStep={3} />
      </div>
      <ul className="flex flex-wrap gap-2" aria-label="조건에 맞는 상품">
        {shown.map(([name, price]) => <li key={name} className="rounded border bg-white px-2 py-1">{name} {price}만</li>)}
      </ul>
      <output className="block">상품 {shown.length}개</output>
    </div>
  )
}

function hsvToHex(h: number, s: number, v: number) {
  const f = (n: number) => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)) }
  return '#' + [f(5), f(3), f(1)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('')
}
function hexToHsv(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min
  let h = 0
  if (d) h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [Math.round(h * 60), max ? d / max : 0, max]
}
const swatches = [['인디고', '#4338ca'], ['하늘', '#0369a1'], ['초록', '#047857'], ['주황', '#c2410c'], ['빨강', '#b91c1c'], ['회색', '#475569']] as const

export function ColorPickerDemo() {
  const [hsv, setHsv] = useState<[number, number, number]>(hexToHsv('#4338ca'))
  const [hexText, setHexText] = useState('#4338ca')
  const [hex, setHex] = useState('#4338ca')
  const area = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const dark = hsv[2] < 0.75 || hsv[1] > 0.6

  function set(next: [number, number, number], exact?: string) {
    const value = exact ?? hsvToHex(...next)
    setHsv(next); setHex(value); setHexText(value)
  }
  function fromPointer(clientX: number, clientY: number) {
    const rect = area.current!.getBoundingClientRect()
    const s = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    const v = Math.min(1, Math.max(0, 1 - (clientY - rect.top) / rect.height))
    set([hsv[0], s, v])
  }
  return (
    <div className="space-y-3">
      <div ref={area} tabIndex={0} role="slider" aria-label="채도와 명도. 방향키로 조절" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(hsv[1] * 100)} aria-valuetext={`채도 ${Math.round(hsv[1] * 100)}%, 명도 ${Math.round(hsv[2] * 100)}%`}
        className="relative h-32 cursor-crosshair touch-none rounded-lg border outline-none focus-visible:ring-2 focus-visible:ring-indigo-700"
        style={{ backgroundImage: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv[0]} 100% 50%))` }}
        onPointerDown={(event) => { dragging.current = true; event.currentTarget.setPointerCapture(event.pointerId); fromPointer(event.clientX, event.clientY) }}
        onPointerMove={(event) => { if (dragging.current) fromPointer(event.clientX, event.clientY) }} onPointerUp={() => { dragging.current = false }}
        onKeyDown={(event) => {
          const step = event.shiftKey ? 0.1 : 0.02
          const delta: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }
          const move = delta[event.key]
          if (!move) return
          event.preventDefault()
          set([hsv[0], Math.min(1, Math.max(0, hsv[1] + move[0])), Math.min(1, Math.max(0, hsv[2] + move[1]))])
        }}>
        <span aria-hidden className="absolute size-4 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-white shadow ring-1 ring-black" style={{ left: `${hsv[1] * 100}%`, bottom: `${hsv[2] * 100}%` }} />
      </div>
      <label className="flex items-center gap-2">색상(Hue) <input type="range" min={0} max={359} value={hsv[0]} className="flex-1 accent-indigo-700" onChange={(event) => set([event.target.valueAsNumber, hsv[1], hsv[2]])} /><output className="tabular-nums">{hsv[0]}°</output></label>
      <div className="flex flex-wrap gap-2" role="group" aria-label="색상 견본">
        {swatches.map(([name, value]) => <button key={value} type="button" aria-label={`${name} ${value}`} aria-pressed={hex === value} onClick={() => set(hexToHsv(value), value)}
          className={`size-8 rounded-full border-2 outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 ${hex === value ? 'border-slate-900 ring-2 ring-white' : 'border-white ring-1 ring-slate-300'}`} style={{ background: value }}>{hex === value ? <span className="text-white">✓</span> : null}</button>)}
      </div>
      <label className="flex items-center gap-2">HEX <Input className="w-28 font-mono" value={hexText} maxLength={7} aria-invalid={!/^#[0-9a-f]{6}$/i.test(hexText)}
        onChange={(event) => { const text = event.target.value; setHexText(text); if (/^#[0-9a-f]{6}$/i.test(text)) { setHsv(hexToHsv(text.toLowerCase())); setHex(text.toLowerCase()) } }} /></label>
      <div className="flex h-12 items-center justify-center rounded-lg border font-mono font-semibold" style={{ background: hex, color: dark ? '#fff' : '#111' }}>{hex}</div>
    </div>
  )
}

const rowHeight = 32

function WheelColumn({ label, values, index, onIndex }: { label: string; values: string[]; index: number; onIndex: (next: number) => void }) {
  const list = useRef<HTMLDivElement>(null)
  const [scroll, setScroll] = useState(index * rowHeight)
  const timer = useRef<number | undefined>(undefined)
  useLayoutEffect(() => { list.current?.scrollTo({ top: index * rowHeight }) }, [])
  useEffect(() => () => window.clearTimeout(timer.current), [])
  function go(next: number) {
    const clamped = Math.min(values.length - 1, Math.max(0, next))
    list.current?.scrollTo({ top: clamped * rowHeight, behavior: 'smooth' })
    onIndex(clamped)
  }
  return (
    <div className="space-y-1 text-center">
      <span className="block">{label}</span>
      <Button size="icon" variant="outline" aria-label={`${label} 위로`} onClick={() => go(index - 1)}>▲</Button>
      <div className="relative mx-auto w-20">
        <div ref={list} tabIndex={0} role="spinbutton" aria-label={label} aria-valuenow={index} aria-valuetext={values[index]} aria-valuemin={0} aria-valuemax={values.length - 1}
          className="h-40 snap-y snap-mandatory overflow-y-auto overscroll-contain rounded border bg-white py-16 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-indigo-700 [&::-webkit-scrollbar]:hidden"
          onKeyDown={(event) => { if (event.key === 'ArrowUp') { event.preventDefault(); go(index - 1) } else if (event.key === 'ArrowDown') { event.preventDefault(); go(index + 1) } }}
          onScroll={(event) => {
            const top = event.currentTarget.scrollTop
            setScroll(top)
            window.clearTimeout(timer.current)
            timer.current = window.setTimeout(() => onIndex(Math.min(values.length - 1, Math.max(0, Math.round(top / rowHeight)))), 80)
          }}>
          {values.map((value, i) => {
            const distance = Math.abs(scroll / rowHeight - i)
            return <div key={value} aria-hidden className="flex snap-center items-center justify-center font-mono tabular-nums" style={{ height: rowHeight, opacity: Math.max(0.25, 1 - distance * 0.35), transform: `scale(${Math.max(0.75, 1 - distance * 0.1)})`, fontWeight: distance < 0.5 ? 700 : 400 }}>{value}</div>
          })}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 border-y-2 border-indigo-700" />
      </div>
      <Button size="icon" variant="outline" aria-label={`${label} 아래로`} onClick={() => go(index + 1)}>▼</Button>
    </div>
  )
}

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
const minutes = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'))

export function WheelPickerDemo() {
  const [hour, setHour] = useState(9)
  const [minute, setMinute] = useState(6)
  return (
    <div className="space-y-2">
      <div className="flex justify-center gap-4"><WheelColumn label="시" values={hours} index={hour} onIndex={setHour} /><WheelColumn label="분" values={minutes} index={minute} onIndex={setMinute} /></div>
      <output className="block text-center">선택 시각 · <strong className="font-mono">{hours[hour]}:{minutes[minute]}</strong></output>
    </div>
  )
}

const dayFmt = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric' })
const previewClassNames = { preview: 'bg-indigo-100 text-indigo-950 underline decoration-dotted' }
const rangeMonth = new Date(2026, 10, 1)

export function DateRangePickerDemo() {
  const [start, setStart] = useState<Date | undefined>()
  const [end, setEnd] = useState<Date | undefined>()
  const [hover, setHover] = useState<Date | undefined>()
  function pick(day: Date) {
    if (!start || end) { setStart(day); setEnd(undefined); return }
    if (day < start) { setEnd(start); setStart(day) } else setEnd(day)
  }
  const startKey = start?.getTime()
  const hoverKey = hover?.getTime()
  const modifiers = useMemo(() => {
    if (!start || end || !hover) return { preview: [] as Date[] }
    return { preview: { from: start < hover ? start : hover, to: start < hover ? hover : start } }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startKey, end, hoverKey])
  const hoverOn = (day: Date) => setHover((current) => current?.getTime() === day.getTime() ? current : day)
  const nights = start && end ? Math.round((end.getTime() - start.getTime()) / 86400000) : 0
  return (
    <div className="space-y-2">
      <Calendar mode="range" defaultMonth={rangeMonth} selected={start ? { from: start, to: end } : undefined}
        onDayClick={pick} onDayMouseEnter={hoverOn} onDayMouseLeave={() => setHover(undefined)} onDayFocus={hoverOn}
        modifiers={modifiers} modifiersClassNames={previewClassNames}
        className="mx-auto max-w-full rounded-lg border [--cell-size:clamp(1.4rem,6.4vw,1.75rem)]" />
      <output className="block">{!start ? '체크인 날짜를 누르세요.' : !end ? `체크인 ${dayFmt.format(start)} · 체크아웃 날짜를 고르세요 (점선 = 미리보기)` : `${dayFmt.format(start)} → ${dayFmt.format(end)} · ${nights}박`}</output>
      {start && <Button size="sm" variant="outline" onClick={() => { setStart(undefined); setEnd(undefined) }}>초기화</Button>}
    </div>
  )
}

const stageW = 256
const stageH = 192
const ratios = { '1:1': [160, 160], '16:9': [224, 126] } as const

export function ImageCropperDemo() {
  const [ratio, setRatio] = useState<keyof typeof ratios>('1:1')
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [natural, setNatural] = useState({ w: 640, h: 360 })
  const [result, setResult] = useState<string | null>(null)
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)
  const [fw, fh] = ratios[ratio]
  const base = Math.max(fw / natural.w, fh / natural.h)
  const scale = base * zoom
  const dw = natural.w * scale
  const dh = natural.h * scale
  const maxX = (dw - fw) / 2
  const maxY = (dh - fh) / 2
  const ox = Math.min(maxX, Math.max(-maxX, offset.x))
  const oy = Math.min(maxY, Math.max(-maxY, offset.y))

  function crop() {
    const image = new Image()
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 160
      canvas.height = Math.round(160 * fh / fw)
      const sx = (dw / 2 - ox - fw / 2) / scale
      const sy = (dh / 2 - oy - fh / 2) / scale
      canvas.getContext('2d')?.drawImage(image, sx, sy, fw / scale, fh / scale, 0, 0, canvas.width, canvas.height)
      setResult(canvas.toDataURL('image/png'))
    }
    image.src = previewPicture
  }
  return (
    <div className="space-y-3">
      <fieldset className="flex flex-wrap items-center gap-3"><legend className="sr-only">자르기 비율</legend>
        {(Object.keys(ratios) as (keyof typeof ratios)[]).map((key) => <Button key={key} size="sm" variant={ratio === key ? 'default' : 'outline'} aria-pressed={ratio === key} onClick={() => { setRatio(key); setResult(null) }}>{ratio === key ? '✓ ' : ''}{key}</Button>)}
      </fieldset>
      <div tabIndex={0} role="application" aria-label="이미지 위치 조절. 방향키로 이동"
        className="relative mx-auto touch-none overflow-hidden rounded-lg border bg-slate-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-indigo-700" style={{ width: stageW, height: stageH, cursor: 'grab' }}
        onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); drag.current = { x: event.clientX, y: event.clientY, ox, oy } }}
        onPointerMove={(event) => { const d = drag.current; if (d) { setOffset({ x: d.ox + event.clientX - d.x, y: d.oy + event.clientY - d.y }); setResult(null) } }}
        onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}
        onKeyDown={(event) => {
          const step = 8
          const move: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
          const m = move[event.key]
          if (!m) return
          event.preventDefault()
          setOffset({ x: ox + m[0], y: oy + m[1] })
          setResult(null)
        }}>
        <img src={previewPicture} alt="자를 샘플 사진" draggable={false} onLoad={(event) => setNatural({ w: event.currentTarget.naturalWidth, h: event.currentTarget.naturalHeight })}
          className="pointer-events-none absolute max-w-none" style={{ width: dw, height: dh, left: stageW / 2 + ox - dw / 2, top: stageH / 2 + oy - dh / 2 }} />
        <div aria-hidden className="pointer-events-none absolute border-2 border-white" style={{ width: fw, height: fh, left: (stageW - fw) / 2, top: (stageH - fh) / 2, boxShadow: '0 0 0 9999px rgba(0,0,0,0.55)' }} />
      </div>
      <label className="flex items-center gap-2">확대 <input type="range" min={1} max={3} step={0.05} value={zoom} className="flex-1 accent-indigo-700" onChange={(event) => { setZoom(event.target.valueAsNumber); setResult(null) }} /><output className="tabular-nums">{zoom.toFixed(2)}×</output></label>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={crop}>자르기</Button>
        {result ? <img src={result} alt={`${ratio} 비율로 자른 결과`} className="rounded border" /> : <output className="block">밝은 틀 안쪽이 잘립니다. 사진을 끌어 위치를 맞추세요.</output>}
      </div>
    </div>
  )
}
