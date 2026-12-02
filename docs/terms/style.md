# Style 섹션

**화면이 어떤 시각 규칙과 스타일을 따르는가.** 앞의 두 범주는 재질·대비·글자·여백 같은 **규칙**을, `Visual Styles` 범주는 AI에게 화면 미학을 요청할 때 결과를 크게 갈라놓는 **대표 디자인 스타일**을 다룬다.

| 범주 | 카드 | 수 |
|---|---|---|
| Surface & Contrast | Glassmorphism, Elevation, Text Contrast | 3 |
| Typography & Spacing | Type Scale, Spacing Scale | 2 |
| Visual Styles | Flat Design, Material Design, Skeuomorphism, Neumorphism, Claymorphism, Brutalism, Neo-Brutalism, Minimalism, Liquid Glass, Swiss Style | 10 |

**이 섹션 데모의 공통점**: 같은 미니 카드 UI 하나에 설정이나 스타일을 바꿔 적용하는 **전/후 비교**로 보여 준다. 움직임이 없어 Reduced Motion의 영향이 없다.

**포함 기준 메모**: Gradient(Mesh), Grain/Noise와 타이포 장식 스타일(Blackletter, Graffiti 등)은 제외했다. 이름만 알면 AI 요청 결과의 레이아웃·테두리·그림자·재질이 완전히 달라지는 스타일만 선별한다.

---

## Surface & Contrast

### Glassmorphism *(UI에서 이동)*
- **무엇**: 뒤 배경이 흐리게 비치는 반투명 유리 질감의 스타일이다. 글자가 읽기 어려워질 수 있어서 대비 확보가 조건이다.
- **데모**: 컬러 배경 위의 카드. blur 강도와 배경 불투명도 슬라이더가 있다. 카드 위 글자의 **현재 대비 값**(예: 3.1:1 ✗ / 4.8:1 ✓)을 실시간으로 표시해서 Text Contrast 카드로 이어지게 한다.
- **요청 예문**: "카드 배경을 Glassmorphism으로(backdrop blur 12px, 반투명 흰색), 단 본문 대비 4.5:1 유지."
- **구현**: `backdrop-filter: blur()`, 반투명 `background`, 얇은 밝은 `border`. Tailwind `backdrop-blur-*`
- **이 저장소의 예**: `src/connection-pool/Scrolly.tsx:158`. 모바일 다이어그램 띠에 `backdrop-blur-sm`
- **관계**: Text Contrast가 사용 조건이다

### Elevation *(추가)*
- **무엇**: 그림자의 깊이로 **층위**를 표현한다. 예: 팝오버가 카드보다 위에, 모달이 그보다 위에 떠 보인다.
- **데모**: 같은 화면에 바닥, 카드, Popover, Modal Dialog를 겹쳐 놓고 층마다 그림자를 다르게 준다. "모두 같은 그림자"로 바꾸면 무엇이 위인지 헷갈리는 것을 보여 준다.
- **요청 예문**: "Elevation을 3단계로: 카드는 약한 그림자, Popover는 중간, Modal Dialog는 가장 깊게."
- **구현**: `box-shadow` 단계(Tailwind `shadow-sm`/`md`/`xl`), 어두운 테마에서는 그림자 대신 표면 밝기로 층을 나눈다
- **관계**: UI의 Popover, Modal Dialog, Drawer와 연결. hover 시 카드가 "떠오르는" 것은 Elevation이 한 단계 바뀌는 것이다

### Text Contrast *(추가)*
- **무엇**: 글자색과 배경색의 **명도 대비 비율**이다. 보통 크기 본문은 4.5:1 이상, 큰 글자는 3:1 이상(WCAG AA).
- **데모**: 글자색과 배경색 선택기. 대비 비율과 통과 여부(✓/✗, 색만이 아니라 기호와 텍스트로 표시)를 실시간으로 보여 준다. 자주 틀리는 예(회색 위 회색, 사진 위 흰 글씨)를 프리셋으로 둔다.
- **요청 예문**: "모든 본문 텍스트는 배경과 Text Contrast 4.5:1 이상, 보조 텍스트도 예외 없음."
- **구현**: 브라우저 DevTools의 contrast 표시, 대비 계산 공식(상대 휘도). Tailwind 색상 단계에서 조합을 고정한다
- **관계**: Glassmorphism의 사용 조건. `AGENTS.md` "명도 대비"

---

## Typography & Spacing

### Type Scale *(추가)*
- **무엇**: 제목, 본문, 라벨의 글자 크기를 **정해진 단계**로만 쓰는 규칙이다. 예: 12 / 16 / 20 / 24 / 32. 아무 크기나 쓰지 않는다.
- **데모**: 같은 카드 화면을 "제각각 크기"(13, 15, 17, 22…)와 "Type Scale 적용"으로 전환한다. 비율(1.2 / 1.25 / 1.333)을 바꾸면 전체가 한 번에 바뀐다.
- **요청 예문**: "Type Scale을 12·14·16·20·24·32로 고정하고, 제목·본문·라벨은 이 단계만 사용."
- **구현**: Tailwind `text-xs` ~ `text-3xl`(또는 `@theme`에서 단계 정의), 반응형은 `clamp()`
- **관계**: `AGENTS.md` "타이포 스케일 고정"이 시각 완성도 1단계다

### Spacing Scale *(추가)*
- **무엇**: 요소 안팎의 간격을 **정해진 단계**로만 쓰는 규칙이다. 예: 4 / 8 / 16 / 24 / 32 / 48px.
- **데모**: 같은 카드 화면을 "제각각 여백"과 "8px 단위 Spacing Scale"로 전환한다. 여백 시각화(margin·padding에 색 띠)를 켜고 끌 수 있다.
- **요청 예문**: "간격은 Spacing Scale 4·8·16·24·32·48px만 사용, 카드 안쪽 16, 카드 사이 24."
- **구현**: Tailwind spacing(`p-4` = 16px 등, 기본 4px 단위), CSS 변수로 단계 고정
- **관계**: UI · Layout 카드(Grid Layout, Bento Grid)의 `gap`이 이 단계를 따른다. 배치 패턴이 아니라 수치 체계라서 Style에 둔다. `AGENTS.md` "여백 정리"

---

## Visual Styles

### Flat Design *(추가)*
- **무엇**: 입체감, 그라데이션, 그림자를 덜어내고 **단색 면과 명확한 타이포·아이콘**만으로 정보를 전달하는 스타일이다.
- **데모**: 같은 프로필·결제 미니 카드를 "그림자·질감 있음"에서 "Flat Design"으로 전환해 2D 평면 구성을 비교한다.
- **요청 예문**: "대시보드 카드들을 그림자와 그라데이션 없는 깔끔한 Flat Design으로 맞춰 줘."
- **구현**: `box-shadow: none`, 단색 `background`, 명확한 1px 테두리나 배경색 차이로 영역 구분
- **관계**: Skeuomorphism의 반작용으로 등장했고, Material Design이 여기에 `Elevation`(그림자 층위)을 다시 도입했다

### Material Design *(추가)*
- **무엇**: 현실의 **종이(면)와 잉크**를 은유로 삼아, 화면 요소마다 고도(`Elevation`)와 그림자를 부여해 앞뒤 층위를 구분하는 스타일이다.
- **데모**: 같은 카드·FAB·시트 화면에서 표면 고도 단계(`dp` / `shadow`)를 켜고 끄며 층위 인식을 비교한다.
- **요청 예문**: "카드와 플로팅 버튼의 층위가 그림자로 분명히 나뉘는 Material Design 스타일로 구성해 줘."
- **구현**: 단계별 `box-shadow`(Elevation), 둥근 모서리(`border-radius`), 색상 토큰(Surface/Primary/On-Surface)
- **관계**: Elevation 규칙의 대표 체계. Flat Design과 Skeuomorphism의 절충점이다

### Skeuomorphism *(추가)*
- **무엇**: 가죽·금속·종이 질감과 입체 베벨, 실제 스위치·노브 모양처럼 **현실 사물의 재질과 작동 방식**을 화면에 그대로 본뜨는 스타일이다.
- **데모**: 같은 오디오 볼륨 조절 카드를 "Flat"과 "Skeuomorphism"(금속 다이얼 + 입체 그림자 + 눌림 효과)으로 전환해 본다.
- **요청 예문**: "뮤직 플레이어 위젯을 실제 하드웨어 다이얼 질감이 느껴지는 Skeuomorphism 스타일로 만들어 줘."
- **구현**: 다층 `box-shadow`(`inset` 포함), `linear-gradient` 광택/베벨, 질감 배경
- **관계**: Flat Design의 대척점. 이후 Neumorphism과 Claymorphism으로 변주되었다

### Neumorphism *(추가)*
- **무엇**: 배경과 **같은 색의 표면**에 밝은 그림자(왼쪽 위)와 어두운 그림자(오른쪽 아래)를 동시에 주어, 버튼이 바탕에서 부드럽게 솟거나(extrude) 파여(inset) 보이게 하는 스타일이다.
- **데모**: 같은 토글·버튼 카드를 일반 카드와 Neumorphism으로 전환한다. "누른 상태(inset)" 전환과 함께 `Text Contrast` 경고를 나란히 표시한다.
- **요청 예문**: "제어 패널 버튼을 배경과 같은 톤에서 부드럽게 튀어나오는 Neumorphism 스타일로 만들어 줘."
- **구현**: 배경과 동일한 `background` + 이중 `box-shadow: -6px -6px 12px #fff, 6px 6px 12px rgba(0,0,0,0.12)`(눌림은 `inset`). 대비가 약해지기 쉬워 경계·포커스 링 보강이 필수다
- **관계**: Skeuomorphism의 미니멀 변형. `Text Contrast` 확보가 가장 까다로운 스타일이다

### Claymorphism *(추가)*
- **무엇**: 점토나 3D 풍선처럼 **크고 둥근 모서리, 부드러운 파스텔 면, 바깥과 안쪽의 폭신한 이중 그림자**로 푹신한 입체감을 주는 스타일이다.
- **데모**: 같은 알림 카드를 Flat과 Claymorphism(큰 `border-radius` + 안쪽 하이라이트 `inset` + 바깥 부드러운 그림자)으로 전환한다.
- **요청 예문**: "온보딩 일러스트 카드를 푹신한 입체감이 느껴지는 Claymorphism 스타일로 꾸며 줘."
- **구현**: 큰 `border-radius`(24~32px), 파스텔 배경 + 다중 `box-shadow`(외부 그림자 + 내부 밝은/어두운 `inset` 그림자)
- **관계**: Neumorphism보다 배경과 카드의 색 대비를 확보하기 쉬워 온보딩·캐주얼 UI에 쓰인다

### Brutalism *(추가)*
- **무엇**: 다듬어진 여백·정렬·장식을 거부하고, 시스템 기본 폰트, 날것의 굵은 테두리, 비대칭 배치, 원색 대비를 그대로 드러내는 스타일이다.
- **데모**: 같은 소개 카드를 기본 스타일과 Brutalism(모노스페이스/기본 서체, 0px 모서리, 날것의 테두리와 원색 링크)으로 전환한다.
- **요청 예문**: "전시 아카이브 페이지를 여백과 장식을 덜어낸 날것의 Brutalism 스타일로 디자인해 줘."
- **구현**: `border-radius: 0`, 고대비 원색, 시스템/모노스페이스 폰트, 비대칭 또는 원시 HTML 느낌의 격자
- **관계**: Minimalism과 달리 *정돈된 세련미*를 의도적으로 피한다. 실무 웹용으로 다듬은 형태가 Neo-Brutalism이다

### Neo-Brutalism *(추가)*
- **무엇**: Brutalism의 강한 인상을 실무 UI에 맞게 정돈해 **굵은 검은 테두리(`2~3px`), 블러 없는 딱딱한 오프셋 그림자(hard shadow), 선명한 원색**을 쓰는 스타일이다.
- **데모**: 같은 카드·버튼을 기본 스타일과 Neo-Brutalism으로 전환한다. 버튼을 hover/active 하면 오프셋 그림자 거리만큼 버튼이 실제로 눌려 들어간다.
- **요청 예문**: "랜딩 CTA와 기능 카드를 검은 테두리와 딱딱한 그림자가 있는 Neo-Brutalism 스타일로 만들어 줘."
- **구현**: `border: 2px solid #000`, `box-shadow: 4px 4px 0 #000`(blur `0`), 눌림 시 `translate(4px, 4px)` + `box-shadow: 0 0 0`
- **관계**: Brutalism의 상업적·실무적 진화형

### Minimalism *(추가)*
- **무엇**: 장식 요소를 최대한 빼고 **여백, 타이포그래피 위계, 절제된 흑백·단색 포인트**만으로 구조와 내용을 돋보이게 하는 스타일이다.
- **데모**: 같은 제품 소개 카드에서 배경 장식·배지·다중 색상을 걷어내고 `Type Scale`과 `Spacing Scale`만으로 정리한 Minimalism 버전을 비교한다.
- **요청 예문**: "포트폴리오 메인 화면을 장식 없이 여백과 타이포 위계만 남긴 Minimalism 스타일로 정리해 줘."
- **구현**: 넉넉한 `Spacing Scale`, 명확한 `Type Scale` 대비, 제한된 색상 팔레트(무채색 + 1개 포인트 색)
- **관계**: `Type Scale`과 `Spacing Scale`이 잘 잡혀야 비로소 성립한다

### Liquid Glass *(추가)*
- **무엇**: 단순 반투명 블러(Glassmorphism)에서 나아가, **빛의 굴절·가장자리 스펙큘러 하이라이트·유동적인 겹침**으로 실제 두꺼운 유리 렌즈 같은 광학 질감을 내는 스타일이다.
- **데모**: 컬러 배경 위의 플로팅 바를 Glassmorphism(단순 블러)과 Liquid Glass(가장자리 빛 반사 테두리 + 미세 왜곡/하이라이트 그라데이션)로 전환해 비교한다.
- **요청 예문**: "플로팅 내비게이션 바를 가장자리에 빛 굴절 하이라이트가 감도는 Liquid Glass 스타일로 만들어 줘."
- **구현**: `backdrop-filter: blur() saturate()`, 방향성 있는 다중 `inset` 테두리 하이라이트, SVG `<feDisplacementMap>`(선택)
- **관계**: Glassmorphism의 확장판. 마찬가지로 `Text Contrast` 확보가 필수다

### Swiss Style *(추가)*
- **무엇**: 엄격한 **모듈형 그리드, 왼쪽 정렬, 산세리프 타이포그래피의 극적인 크기 대비, 여백의 구조화**로 정보 전달력을 극대화하는 스타일이다.
- **데모**: 같은 포스터/기사 카드를 일반 중앙 정렬 카드와 Swiss Style(눈에 보이는 그리드 비율 + 강한 크기 대비 + 왼쪽 정렬)로 전환해 비교한다.
- **요청 예문**: "컨퍼런스 일정표를 엄격한 그리드와 산세리프 크기 대비가 돋보이는 Swiss Style로 배치해 줘."
- **구현**: `UI · Grid Layout`의 비대칭/모듈 그리드 + 큰 `Type Scale` 비율 + `text-align: left` 고수
- **관계**: `Type Scale` + `Grid Layout`의 결합 스타일. 별칭: International Typographic Style
