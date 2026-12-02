# UX 섹션

**사람이 화면을 보고 고르고 기억하는 원리.** 구현 코드 자체보다 레이아웃·선택지·응답 시간 설계의 근거가 된다. 심리·인지 편향 전반이 아니라, **화면 구조와 UI 컴포넌트 선택으로 바로 이어지는 핵심 법칙**만 추렸다.

| 범주 | 카드 | 수 |
|---|---|---|
| Decision & Speed | Fitts's Law, Hick's Law, Doherty Threshold, Tesler's Law | 4 |
| Grouping & Perception | Law of Proximity, Law of Common Region, Law of Similarity, Von Restorff Effect | 4 |
| Memory & Flow | Jakob's Law, Miller's Law, Progressive Disclosure, Peak-End Rule | 4 |

**이 섹션 데모의 공통점**: 이론을 글로만 적지 않고, **나쁜 예와 법칙을 적용한 예를 직접 눌러보며 시간·오류·인지 부담 차이를 체감**하게 만든다.

---

## Decision & Speed

### Fitts's Law *(추가)*
- **무엇**: 대상까지 **거리가 가까울수록, 크기가 클수록** 빠르고 정확하게 누를 수 있다는 법칙이다.
- **데모**: 시작점을 누른 뒤 두 가지 표적(멀고 작은 버튼 vs 가깝고 큰 버튼)을 차례로 클릭해 걸린 시간과 빗나간 횟수를 비교한다.
- **요청 예문**: "모바일 하단 주 CTA는 Fitts's Law에 맞게 엄지 반경 안에 넣고 터치 영역을 최소 44px로 키워 줘."
- **구현**: 최소 터치 타겟 `44×44px` 이상, 관련 액션을 트리거 근처(Popover/Floating Toolbar)에 배치, `Sticky Action Bar`
- **관계**: `UI · Sticky Action Bar`, `UI · FAB`, `UI · Selectable Card`의 설계 근거
- **출처**: [Laws of UX — Fitts's Law](https://lawsofux.com/fittss-law/)

### Hick's Law *(추가)*
- **무엇**: 선택지가 많아질수록 결정하는 데 걸리는 시간이 늘어난다는 법칙이다.
- **데모**: 16개 옵션이 한 번에 펼쳐진 메뉴와, 4개 핵심 범주로 묶은 메뉴에서 원하는 항목을 찾는 시간을 비교한다.
- **요청 예문**: "결제 수단이 너무 많으니 Hick's Law에 따라 자주 쓰는 3개만 먼저 보여 주고 나머지는 접어 줘."
- **구현**: 선택지 수 제한, 단계 분할(`Stepper`), 추천/기본값 강조, `Progressive Disclosure`로 부가 옵션 숨김
- **관계**: Progressive Disclosure의 근거. `UI · Tabs`나 `Navigation Menu`의 항목 수 제한에 적용
- **출처**: [Laws of UX — Hick's Law](https://lawsofux.com/hicks-law/)

### Doherty Threshold *(추가)*
- **무엇**: 시스템 응답이 **400ms 이하**일 때 사용자의 몰입이 끊기지 않고 화면과 호흡이 맞는다고 느낀다는 기준이다.
- **데모**: 좋아요 버튼을 누를 때 `1,200ms` 대기(무반응) / `Skeleton` / `Optimistic UI`(0ms 즉시 반응) 세 가지를 눌러 체감 속도를 비교한다.
- **요청 예문**: "400ms가 넘는 API 호출은 Doherty Threshold를 지키기 위해 Optimistic UI나 Skeleton을 먼저 띄워 줘."
- **구현**: 낙관적 업데이트(`Optimistic UI`), `Skeleton` 선표시, 300ms 미만 작업은 `Delayed Spinner`로 깜빡임 방지
- **관계**: `UI · Optimistic UI`, `UI · Delayed Spinner`, `UI · Loading State`의 시간 기준
- **출처**: [Laws of UX — Doherty Threshold](https://lawsofux.com/doherty-threshold/)

### Tesler's Law *(추가)*
- **무엇**: 어떤 작업에는 더 줄일 수 없는 **본질적인 복잡성**이 있으며, 이를 사용자가 떠안거나 시스템이 대신 흡수해야 한다는 법칙(복잡성 보존의 법칙)이다.
- **데모**: 날짜·카드번호 입력을 "사용자가 형식 맞춰 직접 입력" vs "자동 포맷·기본값·주소 검색으로 시스템이 흡수" 모드로 전환해 입력 단계를 비교한다.
- **요청 예문**: "Tesler's Law 관점에서 사용자가 직접 지역 코드를 찾지 않게 우편번호 검색으로 복잡성을 흡수해 줘."
- **구현**: 스마트 기본값, 자동 포맷/파싱, `Editable Combobox` 자동완성, 유효성 사전 안내
- **관계**: `UI · Editable Combobox`, `UI · Chat Composer`(맥락 추론)의 설계 원칙
- **출처**: [Laws of UX — Tesler's Law](https://lawsofux.com/teslers-law/)

---

## Grouping & Perception

### Law of Proximity *(추가)*
- **무엇**: 서로 **가까이 놓인 요소들은 같은 그룹**으로 인식된다는 게슈탈트 원리다. 선이나 박스를 그리지 않아도 간격만으로 묶음이 생긴다.
- **데모**: 라벨과 입력칸 3쌍에서 `Spacing Scale` 슬라이더로 "라벨-입력 간격"과 "필드 사이 간격"을 같게 vs 다르게 조절해 가독성 차이를 본다.
- **요청 예문**: "폼에서 라벨과 입력칸 사이는 4px, 항목 사이는 20px로 두어 Law of Proximity로 자연스럽게 묶어 줘."
- **구현**: `Style · Spacing Scale`의 내부 여백 < 외부 여백 규칙, `gap` 차등 적용
- **관계**: `Style · Spacing Scale`, `UI · Field`의 간격 규칙 근거
- **출처**: [Laws of UX — Law of Proximity](https://lawsofux.com/law-of-proximity/)

### Law of Common Region *(추가)*
- **무엇**: 같은 테두리, 배경색, 그림자 **영역 안에 들어 있는 요소들은 하나의 묶음**으로 인식된다는 원리다.
- **데모**: 같은 정보 6개를 여백 없이 나열한 화면과, 카드 배경/테두리(`Common Region`)로 2개씩 묶은 화면을 전환한다.
- **요청 예문**: "요금제 옵션이 섞여 보이니 각 플랜을 배경이 다른 카드(Law of Common Region)로 명확히 감싸 줘."
- **구현**: 카드 배경색, `border`, `Style · Elevation` 그림자, `UI · Separator`
- **관계**: Law of Proximity와 함께 `UI · Bento Grid`, `UI · Selectable Card`의 시각적 그룹핑을 만든다
- **출처**: [Laws of UX — Law of Common Region](https://lawsofux.com/law-of-common-region/)

### Law of Similarity *(추가)*
- **무엇**: 모양·색·크기·동작이 **비슷한 요소들은 같은 역할이나 기능**을 할 것이라 기대한다는 원리다.
- **데모**: 링크와 일반 강조 텍스트가 똑같은 파란색 굵은 글씨일 때 vs 링크에만 밑줄과 hover 상태를 통일했을 때 클릭 혼란을 비교한다.
- **요청 예문**: "클릭 가능한 태그와 단순 상태 배지가 똑같이 생겼으니 Law of Similarity에 맞게 클릭 가능한 것만 버튼 스타일로 구분해 줘."
- **구현**: 일관된 컴포넌트 토큰(`Button`, `Badge`, `Token`), 색 외에 밑줄·테두리·아이콘 등 형태 단서 병행
- **관계**: `UI · Badge` vs `UI · Filter Chip` / `Token`을 시각적으로 구분해야 하는 이유
- **출처**: [Laws of UX — Law of Similarity](https://lawsofux.com/law-of-similarity/)

### Von Restorff Effect *(추가)*
- **무엇**: 비슷한 항목이 여러 개 있을 때 **혼자 다르게 생긴 항목이 가장 잘 기억되고 먼저 눈에 띈다**는 원리(고립 효과)다.
- **데모**: 3개 요금제 카드가 모두 똑같은 흰 카드일 때와, 추천 플랜 하나만 테두리·배지·배경 강조를 줬을 때 시선 집중 차이를 본다.
- **요청 예문**: "요금제 3개 중 Pro 플랜에만 강조 테두리와 '추천' 배지를 달아 Von Restorff Effect로 시선을 모아 줘."
- **구현**: 주 CTA(Primary `Button`)는 한 화면에 하나만 강조, 추천 카드에 대비 높은 테두리·배지 부여
- **관계**: `Style · Text Contrast`와 함께 강조 위계를 만든다. 남용하면 모두가 강조되어 효과가 사라진다
- **출처**: [Laws of UX — Von Restorff Effect](https://lawsofux.com/von-restorff-effect/)

---

## Memory & Flow

### Jakob's Law *(추가)*
- **무엇**: 사용자는 대부분의 시간을 **다른 사이트에서 보내기 때문에**, 우리 사이트도 이미 익숙한 다른 사이트와 비슷하게 작동하길 기대한다는 법칙이다.
- **데모**: 로고(홈), 우측 상단 로그인, 검색창 돋보기 같은 위치·아이콘을 관습대로 둔 화면과 제멋대로 뒤집은 화면을 비교한다.
- **요청 예문**: "새로운 탐색 방식을 발명하지 말고 Jakob's Law에 따라 왼쪽 사이드바와 `⌘K` 검색 관습을 그대로 따라 줘."
- **구현**: 표준 단축키(`⌘K`, `Esc`, `Tab`), 익숙한 아이콘(`UI · Icon Names`), WAI-ARIA 표준 키보드 패턴 준수
- **관계**: `UI · Command`, `UI · Breadcrumb`, `UI · Icon Names` 등 표준 패턴을 쓰는 이유
- **출처**: [Laws of UX — Jakob's Law](https://lawsofux.com/jakobs-law/)

### Miller's Law *(추가)*
- **무엇**: 사람의 작업 기억은 한 번에 약 **7±2개(현대 기준 4개 내외)**의 정보 덩어리(chunk)만 유지할 수 있다는 법칙이다.
- **데모**: 12자리 숫자(`010123456789`)를 붙여서 보여 줄 때와 `010 - 1234 - 5678`로 덩어리(chunking)로 나눠 보여 줄 때 기억·입력 정확도를 비교한다.
- **요청 예문**: "긴 설정 목록과 인증 코드는 Miller's Law에 따라 3~4개 단위로 덩어리지어(chunking) 보여 줘."
- **구현**: `UI · Input OTP` 칸 분리, 전화번호·카드번호 그룹핑, 긴 메뉴를 4~5개 그룹으로 묶기
- **관계**: `UI · Input OTP`, `UI · Stepper`, `UI · Description List`의 정보 분할 근거
- **출처**: [Laws of UX — Miller's Law](https://lawsofux.com/millers-law/)

### Progressive Disclosure *(추가)*
- **무엇**: 당장 필요한 핵심 정보와 조작만 먼저 보여 주고, **세부·고급 옵션은 요청할 때만 단계적으로 펼쳐** 인지 부담을 줄이는 설계 원칙이다.
- **데모**: 15개 필터 입력이 처음부터 다 열린 화면과, 핵심 3개만 보이고 "고급 필터 더보기"를 누르면 나머지가 열리는 화면을 비교한다.
- **요청 예문**: "고급 설정은 처음부터 다 펼치지 말고 Progressive Disclosure로 '고급 옵션' Accordion 안에 넣어 줘."
- **구현**: `UI · Accordion`, `UI · Collapsible`, `UI · Popover`, `UI · Stepper`(단계 분할)
- **관계**: Hick's Law의 실전 해법. `UI · Accordion`·`Collapsible`·`Drawer`의 존재 이유다
- **출처**: [Nielsen Norman Group — Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/)

### Peak-End Rule *(추가)*
- **무엇**: 사람은 전체 경험의 평균이 아니라 **가장 강렬했던 순간(Peak)과 마지막 순간(End)**의 인상으로 전체를 기억한다는 법칙이다.
- **데모**: 긴 폼 작성 완료 후 밋밋한 텍스트 한 줄이 뜨는 끝맺음과, `Success` 요약 + `Confetti`/`Micro-interaction` 체크가 뜨는 끝맺음을 비교한다.
- **요청 예문**: "결제 완료 화면이 밋밋하지 않게 Peak-End Rule을 살려 체크 모션과 명확한 다음 단계 안내로 마무리해 줘."
- **구현**: 완료 상태의 `Motion · Confetti`, `UI · Micro-interaction` 체크 전환, 실패 지점(`Error State`)의 친절한 복구 안내
- **관계**: `Motion · Confetti`, `UI · Micro-interaction`, `UI · Empty State`(모두 처리함)의 감정적 마무리 근거
- **출처**: [Laws of UX — Peak-End Rule](https://lawsofux.com/peak-end-rule/)
