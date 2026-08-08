# 템플릿 제작 가이드

새 템플릿을 추가하거나 렌더러를 수정할 때 참고하는 문서. **AI에게 작업을 맡길 때 이 파일을 먼저 읽히면 된다.**

---

## 0. 이 프로젝트가 하는 일

색·폰트·레이아웃 스펙을 담은 템플릿을 고르면, **AI에게 그대로 던질 프롬프트**를 만들어준다.

```
data.js (PPT 원본 303개)  ─┐
app.js  (템플릿 정의 배열) ─┼→ generatePrompt(t) → 프롬프트 텍스트 → 복사 → AI
                           └→ pageRender(t)     → 카드 썸네일 · 상세 미리보기
```

**가장 중요한 원칙: 미리보기는 프롬프트 결과물의 예고편이다.**
같은 템플릿 데이터에서 미리보기와 프롬프트가 나오므로, 둘이 어긋나면 안 된다.
렌더러를 고치면 프롬프트도 같이 고쳐야 하고, 반대도 마찬가지다.

### 단 하나의 예외 — 책갈피 리본

카드 우상단의 리본은 **미리보기 전용 UI 표식**이다. 그 템플릿의 강조색을 한눈에 보여주기 위한 것.
**결과물의 디자인 요소가 아니므로 `generatePrompt`에는 절대 넣지 않는다.**
(`ribbonHTML()`이 렌더러 쪽에서만 그린다. 프롬프트에는 "리본·라인 장식을 넣지 않는다"는 금지 지시만 있다.)

---

## 1. 문서 유형

| key | 라벨 | 규격 | 배열 | 미리보기 kind |
|---|---|---|---|---|
| `ppt` | PPT | 16:10 | `PPT_TEMPLATES` (data.js의 `PPT_RAW`에서 변환) | `slide-title` `slide-toc` `slide-body` `slide-table` |
| `report` | 보고서 | A4 | `REPORT_TEMPLATES` | `cover` `toc-page` `section-page` `body-page` `first-inline` |
| `cv` | 이력서 | A4 | `CV_TEMPLATES` | `cv` |
| `folio` | 포트폴리오 | A4 | `FOLIO_TEMPLATES` | `folio` |

A4로 렌더링할 유형은 `A4_DOCS`에 넣는다. 유형을 추가하면 `DOC_TYPES` · `DOC_LABEL` · `firstPageKind` · `pv` · `generatePrompt` 분기를 모두 손봐야 한다.

---

## 2. 템플릿 객체 스펙

```js
{
  id:'rp_consult',            // 유형별 접두사: ppt_ / rp_ / cv_ / fo_
  docType:'report',
  name:'컨설팅 네이비',        // 색 이름 또는 서식 이름. 회사명은 쓰지 않는다
  category:'비즈니스',         // 칩 필터에 그대로 노출됨
  colors:{ ... },             // 아래 3절
  fonts:{ title:'Pretendard', body:'Pretendard' },
  coverFill:{ ... },          // 선택 — 아래 4절
  layout:'label',             // cv/folio 전용 — 아래 5절
  mood:'McKinsey·BCG 리포트',  // 레퍼런스. 검색 대상이기도 하다
  characteristics:[ ... ],    // 4개 권장. 스타일 힌트 감지에 쓰인다 (6절)
  texture:'없음',              // 배경 질감. 힌트 감지에 쓰인다
  layoutGuide:'...',          // 렌더러 분기와 프롬프트 최우선 규칙을 겸한다
}
```

### 이름 규칙

- **색 이름으로 부른다** — 옐로우 · 블루 · 코발트 · 크림슨 · 레인보우
- 색은 실제 기업 브랜드 컬러에서 가져와도 되지만, **회사명은 이름에 쓰지 않는다** (쿠팡모드 ❌ → 레인보우 ⭕)
- 서식이 다른 것은 서식 이름으로 — 잉크(표 서식) · 그레이(2단) · 애쉬(헤더블록) · 베이지(세리프)

---

## 3. 컬러 — 10색 역할

`fullPalette(t)`가 3색만 받아 나머지를 파생시킨다. 필요한 것만 명시하면 된다.

| 키 | 의미 | 생략 시 |
|---|---|---|
| `bg` | 본문 배경 | `#FFFFFF` |
| `text` | 본문 글자 | `#1A1A1A` |
| `accent` | 강조색 | `#888888` |
| `accent2` | 보조 강조 (차트 2번째 색) | accent+text 혼합 |
| `surface` | 카드·박스 면 | accent를 bg에 12% 섞음 |
| `line` | 구분선 | text를 bg에 25% 섞음 |
| `coverBg` / `coverText` | 표지 | bg / text |
| `sectionBg` / `sectionText` | 목차·간지 | **coverBg / coverText** ⚠️ |

⚠️ `sectionBg`는 `coverBg`를 물려받는다. `coverBg`만 밝게 바꾸면 간지도 같이 밝아진다 — 간지 색을 유지하려면 `sectionBg`를 명시할 것.

### 인쇄를 전제한 색 규칙

보고서·이력서·포트폴리오는 **출력해서 제출**된다. 그래서:

- 본문 배경은 밝게 유지. 페이지 전체를 덮는 진한 색 면 금지
- 강조색 잉크 면적은 10% 이내. 색 면 대신 얇은 테두리·가로선·Bold로 강조
- 본문 대비 4.5:1 이상 (회색조 출력에서도 읽혀야 함)
- 표지에 진한 색을 쓰려면 **풀블리드 대신 밴드** (`coverFill.mode:'band'`)
- 밝은 강조색(예: `#FEE500`)을 accent로 쓸 때 글자색은 `luminance()`가 자동 판정하므로 그냥 두면 된다

### 보고서 본문 배경은 흰색

`REPORT_TEMPLATES`의 `bg`는 **전부 `#FFFFFF`**. 재생지·아이보리 톤을 본문에 깔면 출력물에서 탁해진다.
종이 느낌은 `texture`와 `sectionBg`(목차·간지)로만 낸다.

---

## 3-1. 컬러톤 검색

검색창에서 색으로 찾을 수 있다 — `네이비` · `화이트 배경` · `포인트 그린` · `베이지` · `차콜`.

`colorNames(hex)`가 HEX를 HSL로 바꿔 색이름 배열을 만들고, `colorKeywords(t)`가
배경·강조·표지 색에 역할 접두어를 붙여(`배경 화이트`, `포인트 오렌지`, `표지 네이비`) 검색 문자열을 만든다.

- 한 색이 **여러 이름**으로 잡힌다 (`#1F3A5F` → 블루·파랑·blue·네이비·navy)
- 어두운 파랑(l<0.35)은 `네이비`, 따뜻한 저채도 밝은 톤은 `베이지`·`크림`으로도 잡힌다
- 무채색은 명도로 갈린다: 화이트 / 밝은회색 / 회색 / 진회색·차콜 / 검정
- 결과는 `_colorKwCache`에 캐시된다 — 색을 바꾸면 캐시 키(`id|colors`)가 달라져 자동 갱신

---

## 4. `coverFill` — 표지 배경 처리

표지만 다르게 칠하는 장치. 렌더러(`coverFillCSS`)와 프롬프트(`coverNote`)가 같은 값을 읽는다.

### `mode:'band'` — 색 면적 줄이기

```js
coverFill:{ mode:'band', side:'bottom', ratio:24, color:'#10233F', text:'#FFFFFF' }
```

`coverBg`는 흰색으로 두고, 진한 색은 `ratio`% 밴드에만. 메타 정보(작성자·날짜)가 밴드 안에 `text` 색으로 앉는다.
`side`는 `bottom`(기본) · `top` · `left`.

### `mode:'photo'` — 배경 사진

```js
coverFill:{
  mode:'photo',
  photo:'assets/photos/forest-dark.jpg',
  overlay:'#1B2A20',      // 사진 위에 덮는 색
  opacity:0.6,            // 0.55~0.65 권장 — 이보다 낮으면 글자가 안 읽힌다
  fade:'right',           // none(전면 균일) | right | left
  position:'right center',
  text:'#F2EFE4',
  mono:true,              // 흑백으로 쓸 사진임을 프롬프트에 알린다
  subject:'어둡고 차분한 식물·숲 사진 — 한쪽이 어두운 컷',  // 사진 선택 기준
}
```

**주의사항**

- `opacity`는 **0.55 미만이면 글자 대비가 무너진다.** 밝은 사진일수록 올릴 것
- 흑백 사진은 **이미지 자체를 그레이스케일로 변환해 저장**한다. CSS `filter`는 글자까지 흐려진다
- 사진 경로는 인라인 `style` 안에 들어가므로 `url('...')` 홑따옴표 필수 (겹따옴표는 속성을 끊는다)
- 사진은 `assets/photos/`에 로컬 저장. 랜덤 URL(picsum 등)을 코드에 남기면 로드마다 그림이 바뀐다
- 라이선스는 `assets/photos/ATTRIBUTION.md`에 기록. 가로 1400px / JPEG 80 정도면 충분
- **본문·목차 페이지에는 사진을 쓰지 않는다** (가독성). 프롬프트가 이미 그렇게 지시한다

---

## 5. `layout` — 이력서·포트폴리오 서식

색이 아니라 **서식**으로 구분되는 유형. `cvPageHTML()` / `folioPageHTML()`이 분기한다.

### 이력서 (`CV_TEMPLATES`)

| layout | 구성 |
|---|---|
| `label` (기본) | 「이력서」 중앙 → 사진+인적사항 → 좌측 항목명 / 우측 내용 2단 → 스킬 게이지 |
| `form` | 「이력서」+이름 좌상단, 우상단 사진, 3열 표(항목명/라벨/값), 하단 사실확인 문구 |
| `sidebar` | 상단 헤더(원형 사진+대형 이름+직무) + 좌측 좁은 컬럼 / 우측 넓은 컬럼, 영문 대문자 섹션명 |
| `headerblock` | 상단 색 블록(태그라인+「OOO 입니다」+정보+사진) + 영문 섹션명 + 3열 중앙정렬 표 |
| `elegant` | 상단 띠에 세리프 「이력서」+원형 사진, 섹션마다 굵은 상단선 + 3열 표, 하단 2단 |
| `editorial` | **비대칭 7:3** — 좌측 30%를 측주로 비우고 항목명 우측 정렬, 대형 세리프 이름, 좁은 행폭 |
| `letterpress` | 활판 — 굵기 다른 규칙선 겹침, 점선 리더(······), 자간 넓은 섹션명, 하단 날인 원 |
| `typewriter` | 관공서 괘선 서식 — 전면 모노스페이스, 실선 표, 검정 띠 섹션명, 서명란 |
| `numbered` | 상단 연강조색 블록(원형 사진+태그라인+「OOO 입니다」) + 01·02·03·04 번호 섹션 + 도넛 게이지 |

`label` 레이아웃은 항목명 표기가 `layoutGuide` 문구로 갈린다:
`배경 라벨`/`배경 띠` → 색 면 / `세로 바` → 좌측 바 / `얇은 강조선` → 상단선 / 그 외 → 볼드만

### 포트폴리오 (`FOLIO_TEMPLATES`)

| layout | 구성 |
|---|---|
| `standard` (기본) | 헤더+링크 → 굵은 선 → 인트로 박스(좌측 강조 바) → 3분할 강점 카드 → 경력 표 → 프로젝트 카드 |
| `sidebar` | 헤더 + 좌측(CONTACT·STRENGTHS·TOOLS) / 우측(ABOUT·PROJECTS·SELECTED) |
| `headerblock` | 상단 색 블록 + 좌측 영문 섹션명 / 우측 내용 |
| `elegant` | 상단 띠 세리프 Portfolio + 원형 사진, 섹션 굵은 상단선, 하단 2단 |
| `marginalia` | 측주형 — 좌측 24%에 대형 섹션 번호·라벨·연도, 우측 본문 |
| `magazine` | 잡지 지면 — 전폭 대형 세리프 이름, 드롭캡, 2단 컬럼, 중앙 이탤릭 풀쿼트 |
| `canvas` | 상단 강조색 밴드(세리프 2줄 + 알약 배지) + 세리프 이탤릭 섹션 제목 + 2열 블록 그리드 |

`numbered`의 도넛 게이지는 `conic-gradient`로 그린다 — 막대 게이지(`label` 서식)와 구분되는 지점이므로
색을 바꿀 때 `accent`와 `mixHex(accent,bg,0.14)` 대비가 유지되는지 확인할 것.
`canvas`의 밴드 글자색은 `luminance(accent)`로 자동 판정하므로 밝은 강조색을 넣어도 된다.

**좁은 컬럼에 표를 넣을 때는 `projTable(center, wrap)`의 `wrap`을 켠다.**
`.pv-tr span`이 `white-space:nowrap`이라 그냥 넣으면 셀이 잘린다.

### 요약·인용 박스 — `calloutStyle` 9종

**모든 문서의 요약 박스가 「좌측 굵은 바 + 연한 배경」 하나면 템플릿이 다 똑같아 보인다.**
실제로 그 지적을 받아 9종으로 나눴다. 상세 화면에서 사용자가 바꿀 수도 있다.

| 값 | 표기 |
|---|---|
| `bar` | 좌측 굵은 세로 바 + 연한 배경 (기존 기본) |
| `fill` | 연한 배경 면만, 라운드 |
| `box` | 얇은 테두리만, 배경 없음 |
| `top` | 상단 굵은 선만 |
| `icon` | 좌측 원형 아이콘 자리 + 연한 배경 (안내문) |
| `highlight` | 박스 없이 제목에만 형광펜 배경 |
| `quote` | 큰 따옴표 + 이탤릭 본문 (인용구) |
| `label` | 좌측 라벨칸 + 우측 내용, 전체 실선 |
| `plainline` | 위아래 얇은 선만 |

- 렌더러 `calloutBox(style)` / 포트폴리오 인트로 박스 `introBox()` / 프롬프트 `calloutSpec` **세 곳이 같은 값을 읽는다**
- 템플릿마다 성격에 맞게 기본값을 흩뿌려 둔다 — 44개 템플릿에 8종이 고르게 분포
- 새 템플릿을 넣을 때 `calloutStyle`을 지정하지 않으면 `bar`가 되어 또 똑같아진다. **반드시 지정할 것**

### 중제목 표기 — `titleStyle`은 선택이 자동 판정을 이긴다

`titleStyleOf()`는 **`t.titleStyle`이 `auto`가 아니면 그 값을 그대로 쓴다.** 문구 자동 판정은 그 다음이다.
상세 화면 드롭다운에서 고른 값이 여기로 들어온다.

PPT의 「제목 아래 짧은 굵은 라인」도 같은 값을 읽는다 (`slideRule()`).
예전엔 전 슬라이드가 이 라인 하나뿐이라 템플릿이 다 비슷해 보였다.

| 값 | 슬라이드 표기 |
|---|---|
| `rule` (기본) | 짧은 굵은 라인 |
| `underline` | 제목 폭 얇은 밑줄 |
| `plain` | 없음 |
| `caps` | 가는 짧은 라인 (라벨과 조합) |
| `band` | 연한 배경 띠 |
| `bar` `mark` `roman` `bignum` | 전체 폭 얇은 선 |

### 모달 스크롤 구조

**오버레이를 스크롤시키면 안 된다.** 시트 헤더가 화면 밖으로 잘려나가고 뒤 페이지가 겹쳐 보인다.

- `.overlay` — `overflow:hidden`, `align-items:center`, `z-index:200` (sticky 헤더 60보다 위)
- `.sheet` — `max-height:94vh; display:flex; flex-direction:column; overflow:hidden`
- `.sheet-hd` — `flex-shrink:0` (sticky 불필요)
- `.sheet-body` / `.modal-grid` — `overflow-y:auto; flex:1; min-height:0` ← 여기만 스크롤
- 딤은 58% + `backdrop-filter:blur(3px)` — 32%로는 뒤 그리드가 비쳐 산만하다

### 보고서 본문 지면 — `bodyStyle`

보고서는 표지·목차 구조가 같아서 본문 지면까지 똑같으면 색만 다른 템플릿이 된다.

| bodyStyle | 구성 |
|---|---|
| `default` | 제목 → 문단 → 콜아웃/코드 → 표 |
| `marginal` | 좌측 26% 측주(SECTION 라벨·주석) / 우측 74% 본문, 사이 세로선 |
| `twocol` | 2단 컬럼 + 첫 문단 드롭캡. 드롭캡은 5cqw 이하 (2단에서 6cqw 넘으면 옆 컬럼을 침범한다) |
| `letter` | 서신형 — 세리프 이탤릭 발신인 / 우측 문서명, 수신 블록, 인사말·문단·서명, 하단 3분할 연락처 |

`dashed` · `centered` · `labelcol` · `letter`는 `WORD_STYLES` 배열에 들어 있다.
이 배열에 든 서식은 **본문 지면과 첫 페이지(`first-inline`)를 같은 렌더러가 그린다** — 표지 없는 1~2장 문서를 전제하기 때문이다.
새 서식을 여기에 넣을 때는 `structure:'inline'`도 같이 지정할 것.

### 증명사진 기본값

| 유형 | 기본 | 비고 |
|---|---|---|
| 이력서 | **포함** | `editorial`은 예외로 `photo:false` (편집 지면에 증명사진이 안 어울림) |
| 포트폴리오 | **없음** | 사진을 쓰는 서식은 `sidebar`·`headerblock`·`elegant` 3개 |

`photo` 기본값을 일괄 지정할 때 **`if (t.photo === undefined)`로 감싼다.**
그냥 `t.photo = true`로 덮으면 템플릿에 명시한 `photo:false`가 무시된다.

### 가독성 규격 (보고서)

프롬프트에 수치로 못 박아 둔 것 — 줄간격만 적으면 AI가 촘촘하게 뽑는다.

- 본문 줄간격 **165%, 1.6 미만 금지**. 분량 줄이려고 행간 압축하는 것 금지
- 문단 사이 본문 한 줄 높이(1.6em). 빈 줄이 아니라 문단 간격 값으로 처리
- 한 줄 한글 40~45자. 넘으면 좌우 여백을 늘려 행폭을 줄인다
- **한글 본문 자간은 벌리지 않는다** (0 ~ -0.01em). 대문자 라벨·제목만 예외
- 제목-본문 사이 1.2줄 이상, 불릿 사이 0.6em, 표 셀 줄간격 140%
- 미리보기 `.pv-para`도 `line-height:1.68`로 맞춰 둠 — 한쪽만 바꾸면 어긋난다

---

## 5-1. "AI가 만든 티"를 없애는 방법

균등 3분할 카드만 반복 · 회색 카드 일색 · 모든 제목에 같은 세로 바 —
이것들이 겹치면 사람이 짠 지면으로 안 보인다.

아래는 **선택지 목록이지 규칙이 아니다.** 서식 성격에 맞는 것만 골라 쓴다.
대칭·정렬이 곧 나쁜 것도 아니다 — 관공서 서식이나 스위스 그리드처럼
엄격한 정렬 자체가 성격인 양식도 있다.

| 장치 | 실제 구현 |
|---|---|
| **좁은 행폭** | 본문 `max-width:88~92%`. 한 줄이 너무 길면 지면이 싸 보인다 |
| **규칙선 굵기 혼용** | 굵은 선(0.5cqw) + 얇은 선(0.12cqw)을 겹쳐 긋는다. 한 굵기만 쓰면 밋밋하다 |
| **타이포 대비** | 대형 세리프(8~9cqw) + 아주 작은 대문자 라벨(1.8cqw, 자간 .3em). 중간 크기만 쓰면 안 된다 |
| **점선 리더** | `border-bottom:1px dotted` 로 좌측 항목과 우측 연도를 연결 (증서·목차 느낌) |
| **큰 숫자 오프셋** | 섹션 번호를 본문의 2~3배로 연한 강조색으로 흘려 놓는다 |
| **드롭캡** | `float:left` + 본문 3.5배, 3줄 높이 |
| **풀쿼트** | 본문 1.5~2배 이탤릭 세리프, 좌우 여백 8% |
| **종이 톤** | 순백 대신 `#F7F3EA` 같은 웜 페이퍼. 활판·증서 느낌 |
| **괘선 서식** | 모든 칸에 실선 + 모노스페이스 = 관공서 서류 |

참고한 원칙: [비대칭 분할이 편집적 긴장을 만든다 · 좁은 컬럼(35~45mm)은 스캔성, 넓은 2단은 몰입](https://www.typographymaster.com/guide/editorial-typography) /
[풀쿼트는 본문 1.5~2배 디스플레이 세리프](https://www.creativeboom.com/resources/8-remarkable-typefaces-that-will-instantly-elevate-your-editorial-designs/)


### 실제 문서에서 서식을 뜯어온다 — 이게 "AI 티"를 없애는 가장 확실한 방법

디자인 원칙을 추측해 만들면 결국 비슷해진다. **실물 파일의 스펙을 그대로 옮기는 것**이 낫다.

| 유형 | 추출 방법 |
|---|---|
| `.docx` | zip이다. `unzip`으로 풀어 `word/document.xml`·`word/styles.xml`을 읽는다.<br>`w:sz`(half-point → ÷2 = pt) · `w:ascii`/`w:eastAsia`(폰트) · `w:pStyle`(Heading) · `w:tbl`·`w:val="single"`(표 테두리) |
| `.hwpx` | zip. 내부 XML 파싱 |
| `.hwp` (5.x) | 바이너리 OLE. `PrvText` 스트림이 UTF-16LE 평문 — olefile 없으면 파일 전체를 `utf-16-le`로 디코드해 한글 구간을 정규식으로 긁는다 |
| `.pdf` | Read 도구의 `pages` 파라미터로 페이지를 이미지로 본다 |
| HTML 발표자료 | `--dump-dom`, CSS 변수(`--type-display` 등)와 `#hex` 빈도로 디자인 시스템을 역산 |

이 방식으로 실제 추출한 예:

- **워드 과제 보고서** → Noto Sans KR 단일 / **26·14·12·9pt** / 위계 `1.` → `(1)` / 서술형 종결 / 표 전 셀 실선
- **한글 모집공고문** → 전면 괘선 표 서식, 항목명 셀 회색 음영, `[ ]` 체크 표기, 하단 유의사항
- **발표 HTML** → CSS 변수로 정의된 타입 스케일(104/60/40/30/24/22)과 팔레트(espresso·cream·orange)

---

## 5-2. 보고서 섹션 제목 — 6가지로 갈린다

모든 보고서 제목이 「좌측 세로 바 + 번호」로 통일돼 있으면 템플릿이 다 비슷해 보인다.
`titleStyleOf()`가 `characteristics` / `mood` / `layoutGuide` 문구를 읽어 갈라준다.
**렌더러와 프롬프트(`secTitleSpec`)가 같은 규칙을 쓰므로 한쪽만 고치면 어긋난다.**

판정 순서대로 먼저 걸리는 것이 적용된다.

| 스타일 | 트리거 | 표기 |
|---|---|---|
| `roman` | 로마 숫자 | `I. 서론` — 번호만 강조색. 하위는 아라비아→한글→불릿 |
| `bar` | **세로 바 / 좌측 바** (명시할 때만) | 좌측 세로 바 + 번호 |
| `mark` | □ ○ 기호 위계, 공문, 행정 | `□ 서론` — 공문서 기호 |
| `bignum` | 넘버링, 01/02, 대형 넘버, 섹션 번호 | 큰 `01` + 제목 나란히 |
| `rule` | 제목 아래 얇은 선, 명조, 세리프, 학술, 저널 | 제목 아래 얇은 선 (폭 1/3) |
| `band` | **제목 배경 띠 / 제목을 띠로** | 연한 배경 띠만 (바 없음) |
| `caps` | 대문자, 자간, 소자 라벨 | `SECTION 01` 소자 라벨 + 제목 |
| `plain` (기본) | 그 외 | **장식 없이 크기·여백으로만** |

⚠️ **세로 바를 기본값으로 쓰지 않는다.** 모든 보고서 제목에 같은 세로 바가 붙으면
"AI가 만든 템플릿"처럼 보인다 — 실제로 그 지적을 받아 기본값을 `plain`으로 내렸다.

⚠️ `band`·`bar` 트리거는 **제목에 관한 문구로 좁혀야 한다.** 예전엔 `/박스|밴드/`로 잡아서
표지의 "세로 밴드", 코드의 "회색 박스" 같은 무관한 문구에 오작동했다.

새 보고서 템플릿을 넣을 때 **어떤 제목 스타일로 갈리는지 확인**하고, 원하는 스타일이 나오게
`layoutGuide` 문구를 맞출 것.

---

## 6. 스타일 힌트 — `characteristics` / `texture` / `layoutGuide`가 렌더러를 바꾼다

`styleHints(t)`가 이 세 필드의 **문구를 정규식으로 읽어** 렌더링을 분기한다.
즉 문구를 바꾸면 그림이 바뀐다. 새 템플릿을 쓸 때 의도하지 않은 힌트가 걸리지 않는지 확인할 것.

| 힌트 | 트리거 단어 | 효과 |
|---|---|---|
| `code` | 코드 블록, 코드 에디터, IDE, 프로그래밍, **개발자**, 신택스 … | 전체를 에디터 창(탭 바+라인넘버)으로 렌더 |
| `terminal` | 터미널, 해커, 콘솔 | 터미널 창으로 렌더 |
| `wire` | 와이어프레임, 목업, 플레이스홀더, 청사진 | 와이어프레임 스타일로 렌더 |
| `oval` | 타원, 오벌 | 표지에 이중 타원 라인 프레임 |
| `frame` | 프레임, 테두리 장식, 액자, 아치 | 페이지 외곽 사각 프레임 |
| `center` | 중앙, 대칭, 센터 | 표지 중앙 정렬 |
| `hlines` | 위아래, 상하, 골드 라인 | 표지 상하 헤어라인 |
| `dots` `grid` `scan` `gradient` `bubble` | (texture에서) 도트, 그리드, 스캔라인, 그라데이션, 버블 | 배경 질감 |
| `boxed` `notion` `cardui` | 박스/서식, 노션/콜아웃, 카드 | 블록 스타일 |

**실제로 밟은 함정:** 포트폴리오 `그레이`의 mood에 "디자이너·**개발자** 지원용"이라 썼다가 `code` 힌트가 걸려 이력서가 코드 에디터로 렌더됐다.
→ `pageRender`에서 `cv`/`folio`는 특수 렌더러를 타지 않게 막아뒀지만, **PPT·보고서는 여전히 문구에 반응한다.**

### 질감은 "가라앉게"

도트를 넓은 간격 + 진한 색으로 깔면 하프톤 인쇄물처럼 값싸 보인다.
현재 기준: 간격 `1.5cqw` / 불투명도 `.07` / 방사형 명암 약하게. **패턴이 아니라 종이 질감**으로 보이는 게 목표.

---

## 7. 샘플 내용은 `SAMPLE` 한 곳에서만

```js
const SAMPLE = { subtitle, sections, table, chart, cv:{...}, folio:{...}, ... }
```

**모든 렌더러(일반·와이어프레임·터미널·에디터)가 이 값을 가져다 쓴다.**
템플릿을 나란히 놓고 비교할 때 "내용"이 아니라 "디자인"만 달라 보여야 하기 때문이다.
새 템플릿을 추가할 때 샘플 문구를 새로 쓰지 말 것.

### `SAMPLE` 키 스키마

문구 전문은 코드가 원본이다(문서에 복사하면 어긋난다). **어떤 키가 있는지**만 여기 적어둔다.

| 키 | 쓰임 |
|---|---|
| `subtitle` `date` `author` | 슬라이드 표지 부제·날짜·발표자 |
| `reportSub` `reportBy` `fullDate` | 보고서 표지 부제·작성자·전체 날짜 |
| `sections` `slidePages` `docPages` | 목차 4개 항목과 페이지 번호 |
| `bodyTitle` `tableTitle` `sectionDesc` | 본문/표 제목, 간지 설명 |
| `para` `inlinePara` | 본문 문단 (일반 / 표지 없는 구성) |
| `bullets` `inlineBullets` | 불릿 3개 / 2개 |
| `calloutTitle` `calloutBody` | 콜아웃 박스 |
| `table` | `{head, rows, total}` — 표 헤더·본문 2행·합계행 |
| `tableCap` | 표 캡션 |
| `chart` | `{cap, bars, labels}` — 막대값 4개 |
| `code` | 코드 블록 3줄 |
| `cv.*` | `docTitle` `name` `info` `labels` `edu` `career` `certs` `skills` `jobTitle` `tagline` `profile` `skillList` `langs` `careers2` `oath` |
| `folio.*` | `title` `tagline` `links` `intro` `cards` `projHead` `projRows` `side` `footer` |

새 레이아웃을 만들 때 **필요한 값이 없으면 SAMPLE에 키를 추가**하고, 그 렌더러에서만 쓰지 말고
같은 성격의 다른 레이아웃도 그 키를 쓰게 맞춘다.

**섹션 이름도 내용이다.** 렌더러마다 `현재 진행 상황`/`완료 업무`/`개요`/`서론`처럼 다른 말을 쓰면
템플릿 비교가 안 된다 — 전부 `SAMPLE.sections`(서론·시장 분석·전략 제안·실행 계획)를 쓴다.
서식 고유의 구획명(`기본 정보`·`내용`·`보고 구분`)과 메타 라벨은 `SAMPLE.lb`에 모아 둔다.

**제목도 조건에 따라 갈리지 않게 한다.** 예전엔 `structure:'inline'`이면 제목이 「주간 업무 보고」로
바뀌어 같은 보고서인데 템플릿마다 제목이 달랐다 — 지금은 하나로 통일.

### 개인정보를 넣지 않는다

`SAMPLE`은 **범용 자리표시 문구**만 쓴다. 실명·실제 회사명·실제 프로젝트명·연락처·학교·자격증 금지.
`(주)OO` · `프로젝트 A` · `업무 역량 1` · `hong@example.com` 형태로.

---

## 8. 프롬프트 구성 — `generatePrompt(t)`

블록을 조립해 만든다. 유형별로 순서가 조금 다르지만 공통 골격은:

```
[요청 헤더]        용지·규격
인쇄 전제           ← 출력 전제 문서(report/cv/folio)
분량 적응           ← 9절. ppt/report
페이지별 디자인 규격  ← 만들 페이지가 정해진 뒤의 규격
레이아웃 가이드      ← layoutGuide. 충돌 시 최우선
컬러 시스템 10색
폰트 지정           ← 10절
폰트 적용 방법       ← 10절
타이포그래피         pt 절대값
표 스타일
무드 / 디자인 특성 / 텍스처
금지사항
```

블록을 새로 만들면 **4개 유형 프롬프트 모두에 넣을지 판단**할 것. 폰트 블록은 4곳 전부에 들어간다.

---

## 9. 분량 적응 — 구조를 고정하지 않는다

과거 문제: 보고서 프롬프트가 표지+목차+간지4+본문+결론을 강제해 **1~2장 과제에도 15페이지**가 나왔다.

해결: `t.volume`으로 구조를 접는다.

| volume | 보고서 | PPT |
|---|---|---|
| `auto` (기본) | 3개 행 표를 다 주고 AI가 분량 보고 고르게 함 | 동일 |
| `brief` | 1~2장 — 표지·목차·간지 없음 | 5~8장 |
| `standard` | 3~8장 — 표지만 | 10~15장 |
| `full` | 9장+ — 전체 | 18~30장 |

**규칙: 접히는 건 "페이지 구조"뿐이고 컬러·폰트·표 스타일은 유지된다.**
페이지 수를 맞추려고 여백을 늘리거나 글자를 키우는 것도 금지로 명시한다.

새 문서 유형을 추가하면 `VOLUMES`와 `scaleBlock`에 행을 추가할지 판단할 것.

---

## 10. 폰트 — 재현성의 핵심

**"결과물이 매번 비슷하게 나오는 것"이 이 프로젝트의 목적이다. 폰트가 가장 취약한 지점이다.**

프롬프트가 반드시 담아야 하는 것:

1. **정확한 폰트명 + 로드 경로** — Google Fonts URL / Pretendard CDN / OS 기본 폰트 구분
   - Pretendard는 **OS 기본 폰트가 아니다.** CDN 주소를 반드시 준다
2. **한글 글리프 유무** — 라틴 전용 폰트(Playfair Display, Cormorant, Helvetica Neue, Bebas Neue …)를
   title에 쓰면 **한글이 무작위 대체된다.** `KO_CAPABLE_FONTS`로 판정해 한글용 짝(`Noto Serif KR` / `Noto Sans KR`)을 지정
3. **숫자 웨이트** — Bold=700, SemiBold=600. "Bold" 문자열만 주면 눈대중으로 굵어진다
4. **대체 순서 고정** — 못 쓸 때 임의 선택 금지
5. **제3의 폰트 추가 금지**, shrink-to-fit 금지

### 출력 형식별 적용법 (프롬프트에 전부 넣는다)

| 형식 | 방법 |
|---|---|
| **HTML** | `<link>` 태그 원문을 그대로 제공. **설치 불필요, 재현이 가장 정확하다** |
| PPTX·Word | 로컬 설치 필요 → 설치 경로 안내 + [파일에 폰트 포함] 안내 |
| PDF·이미지 | 내보내기 전에 폰트가 실제 적용됐는지 확인 (대체 폰트로 렌더되면 되돌릴 수 없다) |

라틴 전용 폰트를 title로 쓰는 템플릿을 추가할 때는 한글 짝이 자동으로 붙는지 확인할 것.

---

## 11. 새 템플릿 추가 체크리스트

1. **어느 배열에 넣는지 확인** — `CV_TEMPLATES` / `FOLIO_TEMPLATES` 경계를 착각하기 쉽다.
   추가 후 `docType`이 섞이지 않았는지 개수로 검증할 것
2. `id` 접두사 · `category` · 이름 규칙(3절) 확인
3. 색은 인쇄 전제(3절)를 지키는지 — 진한 표지는 `band`로
4. `characteristics` / `texture` / `layoutGuide`에 **의도하지 않은 스타일 힌트 단어가 없는지** (6절)
5. 라틴 전용 폰트를 title로 쓰면 한글 짝이 붙는지 (10절)
6. **브라우저로 실제 렌더 확인** — 12절
7. `generatePrompt` 출력을 눈으로 읽어보기. 미리보기와 어긋나지 않는지

### data.js 편집 주의

`PPT_RAW`는 **한 줄에 300개 객체가 들어있는 거대한 라인**이다. 스크립트로 치환할 때:

- `str.replace(a, b, 1)`은 **첫 번째 항목만** 바꾼다. 여러 렌더러에 같은 문구가 있으면 엉뚱한 곳이 바뀐다
- **앞쪽을 치환하면 뒤쪽 오프셋이 밀린다.** `re.search`로 얻은 `start/end`를 치환 후에 쓰면 인접 객체가 깨진다
  (실제로 이 실수로 「모던 갤러리」 항목을 훼손했고 `example_code.md`에서 복구했다)
- 편집 후 반드시 검증: `PPT_RAW.length === 300` · 중복 id 없음 · 필드 누락 없음
- 새 항목은 파일 끝에 `PPT_RAW.push(...)`로 **읽기 좋게** 추가하는 게 안전하다

---

## 12. 렌더 확인 방법

`node --check`는 문법만 본다. **그림은 브라우저로 봐야 한다.**

```bash
# 임시 미리보기 파일 생성 (상태를 주입해 특정 탭·카테고리를 렌더)
python3 - <<'PY'
s=open('index.html',encoding='utf-8').read()
open('__pv.html','w',encoding='utf-8').write(s.replace('</body>',
  '<script>currentDoc="cv";currentCat="전체";sortMode="new";'
  'renderSort();renderTabs();renderChips();renderGrid();</script></body>'))
PY

# 스크린샷
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --no-sandbox --hide-scrollbars \
  --virtual-time-budget=8000 --window-size=1450,1150 \
  --screenshot=shot.png "file://$PWD/__pv.html"

# DOM 확인 (인라인 style이 깨졌는지 등)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --no-sandbox --virtual-time-budget=6000 \
  --dump-dom "file://$PWD/__pv.html" | grep -o 'class="thumb"[^>]*'

rm -f __pv.html   # 반드시 정리
```

콘솔 오류는 `--enable-logging=stderr`로 stderr를 받아 `uncaught|referenceerror|typeerror`를 grep.

---

## 13. 데이터 구조 변경 시

- 커스텀 템플릿은 `localStorage`(`templateHub_custom_v1`)에 저장된다. 즐겨찾기는 `templateHub_favs_v1`
- 문서 유형을 삭제하면 **그 유형의 커스텀 템플릿은 목록에서 사라진다** (데이터는 남는다).
  삭제 전에 마이그레이션이 필요한지 판단할 것
- `_seq`는 목록 정렬용 임시 필드다. 저장할 때 `delete t._seq`
- 커스텀 저장 시 `createdAt`을 남긴다 (구 데이터는 `custom_<timestamp>` id에서 역산)
