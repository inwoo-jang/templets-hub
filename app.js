// 템플릿 허브 — 앱 로직 (data.js의 PPT_RAW를 사용, index.html에서 data.js 다음에 로드)
'use strict';
/* ================= 데이터 ================= */
/* PPT_RAW는 data.js에서 로드됩니다 */

const SERIF_CATS = new Set(['학술','종교','럭셔리','크래프트']);
const PPT_TEMPLATES = PPT_RAW.map(t => ({
  id:'ppt_'+t.id, docType:'ppt', name:t.name, category:t.category,
  colors:Object.assign(
    { bg:t.style.bg, text:t.style.text, accent:t.style.accent },
    t.style.coverBg ? { coverBg:t.style.coverBg, coverText:t.style.coverText || t.style.bg } : {},
    t.style.sectionBg ? { sectionBg:t.style.sectionBg, sectionText:t.style.sectionText || t.style.text } : {}
  ),
  fonts:{title:t.style.font, body:SERIF_CATS.has(t.category)?'Noto Serif KR':'Pretendard'},
  mood:t.mood, characteristics:t.characteristics, texture:t.texture, layoutGuide:t.layoutGuide
}));

const REPORT_TEMPLATES = [
  {id:'rp_consult', docType:'report', name:'컨설팅 네이비', category:'비즈니스',
   colors:{bg:'#FFFFFF', text:'#10233F', accent:'#0E5FD8', coverBg:'#10233F', coverText:'#FFFFFF', sectionBg:'#EDF2F9', sectionText:'#10233F'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'McKinsey·BCG 리포트, 전략 컨설팅', characteristics:['표지: 네이비 풀컬러 + 흰 제목','핵심 메시지 한 줄 요약 박스','차트 중심 본문','섹션 넘버링 01/02/03'],
   texture:'없음', layoutGuide:'표지-목차-Executive Summary-본문-Appendix 구조, 상단 얇은 네이비 헤더바, 하단 페이지 번호'},
  {id:'rp_weekly', docType:'report', name:'주간 업무보고', category:'실무',
   colors:{bg:'#FAFAF8', text:'#2B2B2B', accent:'#3D7A5C'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'사내 위클리 리포트, 노션 스타일', characteristics:['이번 주 성과 / 다음 주 계획 2단 구조','체크리스트 스타일','간결한 표','진행률 표시'],
   texture:'없음', layoutGuide:'상단 기간·작성자 정보 블록, 항목별 카드형 구분, 이슈사항은 강조색 좌측 바'},
  {id:'rp_gov', docType:'report', name:'공공·행정 보고서', category:'공공',
   colors:{bg:'#FFFFFF', text:'#222222', accent:'#0F4C81'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'정부 부처 보고서, 공문서', characteristics:['개요-추진배경-세부내용-향후계획 구조','□ ○ - 기호 위계','명조 제목 + 고딕 본문','붙임 문서 표기'],
   texture:'없음', layoutGuide:'중앙 정렬 제목, 본문 들여쓰기 위계 엄격히, 표는 실선 테두리'},
  {id:'rp_research', docType:'report', name:'리서치 리포트', category:'연구',
   colors:{bg:'#FCFBF7', text:'#33302B', accent:'#9F1239', coverBg:'#33302B', coverText:'#FCFBF7', sectionBg:'#F4EEE0', sectionText:'#33302B'}, fonts:{title:'Noto Serif KR', body:'Noto Serif KR'},
   mood:'학술 저널, 시장조사 보고서', characteristics:['초록(Abstract) 박스','각주·출처 표기','2단 컬럼 옵션','그래프+해석 세트'],
   texture:'아이보리 종이', layoutGuide:'표지에 제목·저자·일자 중앙 배치, 본문은 좁은 행폭으로 가독성 확보'},
  {id:'rp_ir', docType:'report', name:'IR·투자 리포트', category:'비즈니스',
   colors:{bg:'#0E1526', text:'#F1F4F9', accent:'#39D0A4'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'스타트업 IR, 핀테크 대시보드', characteristics:['다크 배경 + 형광 그린 지표','큰 숫자 강조','성장 그래프 중심','투자 하이라이트 3가지'],
   texture:'미세 그리드', layoutGuide:'핵심 지표 카드 3분할, 지표 숫자는 가장 크게, 캡션은 회색 소자'},
  {id:'rp_marketing', docType:'report', name:'마케팅 성과 리포트', category:'실무',
   colors:{bg:'#FFFFFF', text:'#1F2937', accent:'#E1306C'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'퍼포먼스 마케팅, SNS 결산', characteristics:['KPI 스코어카드','전월 대비 증감 표시 ▲▼','채널별 색상 구분','인사이트 코멘트 박스'],
   texture:'없음', layoutGuide:'상단 요약 지표 4칸, 중단 채널별 차트, 하단 다음 액션 제안'},
  {id:'rp_minimal', docType:'report', name:'미니멀 화이트', category:'심플',
   colors:{bg:'#FFFFFF', text:'#111111', accent:'#9CA3AF'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'애플 문서, 건조하고 정확한 톤', characteristics:['장식 없음','여백으로 위계 표현','얇은 구분선만 사용','흑백 + 회색'],
   texture:'없음', layoutGuide:'좌측 정렬 통일, 제목과 본문 사이 넉넉한 여백, 표도 가로선만'},
  {id:'rp_proposal', docType:'report', name:'제안서·기획서', category:'비즈니스',
   colors:{bg:'#F8F7F4', text:'#26221C', accent:'#B45309', coverBg:'#26221C', coverText:'#F8F7F4', sectionBg:'#EFEAE1', sectionText:'#26221C'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'브랜딩 에이전시 제안서', characteristics:['문제제기→솔루션→기대효과 스토리라인','섹션 표지 페이지','키워드 대형 타이포','레퍼런스 이미지 그리드'],
   texture:'미세 종이 질감', layoutGuide:'섹션마다 강조색 대형 넘버, 본문은 2단 그리드, 인용구는 들여쓰기+세리프'},
  {id:'rp_esg', docType:'report', name:'ESG·지속가능 보고서', category:'공공',
   colors:{bg:'#F4F8F2', text:'#26362B', accent:'#3E7C4F', coverBg:'#3E7C4F', coverText:'#F4F8F2', sectionBg:'#E7F0E4', sectionText:'#26362B'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'기업 지속가능경영 보고서', characteristics:['그린 톤 인포그래픽','목표 대비 달성률','아이콘 + 수치 조합','자연 사진 활용'],
   texture:'재생지 느낌', layoutGuide:'표지에 자연 이미지 풀블리드, 본문 지표는 원형 게이지로 시각화'},
  {id:'rp_tech', docType:'report', name:'테크 스펙 문서', category:'테크',
   colors:{bg:'#16181D', text:'#D7DAE0', accent:'#569CD6'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'개발 문서, API 스펙, 기술 백서', characteristics:['코드 블록 스타일','모노스페이스 수치','다이어그램 중심','버전·변경이력 표'],
   texture:'없음', layoutGuide:'좌측 목차 사이드바 느낌, 코드·명령어는 어두운 박스에 모노스페이스'},
];

const RESUME_TEMPLATES = [
  {id:'rs_classic', docType:'resume', name:'클래식 정갈', category:'기본',
   colors:{bg:'#FFFFFF', text:'#222222', accent:'#1E3A5F'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'대기업 공채, 신뢰감 있는 정석 스타일', characteristics:['문항 제목 명조 볼드','본문 고딕 10.5pt급','줄간격 160%','불필요한 장식 배제'],
   texture:'없음', layoutGuide:'상단 지원자 정보 한 줄, 문항별 번호+제목, 소제목으로 문단 구분'},
  {id:'rs_minimal', docType:'resume', name:'모던 미니멀', category:'기본',
   colors:{bg:'#FCFCFB', text:'#1A1A1A', accent:'#6B7280'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'IT 기업, 스타트업 지원용', characteristics:['산세리프 통일','문항 사이 얇은 구분선','핵심 문장 볼드 강조','여백 중심'],
   texture:'없음', layoutGuide:'좌측 정렬, 문항 제목은 작은 대문자 라벨 스타일, 답변 첫 문장 강조'},
  {id:'rs_story', docType:'resume', name:'스토리텔링 에세이', category:'개성',
   colors:{bg:'#FBF8F3', text:'#3A342C', accent:'#A0522D'}, fonts:{title:'Noto Serif KR', body:'Noto Serif KR'},
   mood:'에세이 같은 자소서, 잡지 에디토리얼', characteristics:['소제목을 한 줄 카피로','세리프 본문','인용구 활용','따뜻한 종이 톤'],
   texture:'미세 종이 질감', layoutGuide:'각 문항을 미니 에세이처럼: 카피 제목 → 본문, 핵심 문장은 별도 행 인용'},
  {id:'rs_dev', docType:'resume', name:'개발자 테크', category:'직무형',
   colors:{bg:'#FFFFFF', text:'#24292F', accent:'#0969DA'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'깃허브 리드미, 기술 블로그 톤', characteristics:['프로젝트·기술 키워드 코드 스타일 강조','성과는 숫자로','불릿 정리','링크 표기'],
   texture:'없음', layoutGuide:'문항 답변에 상황→행동→성과(STAR) 구조, 기술명은 모노스페이스 배지처럼'},
  {id:'rs_design', docType:'resume', name:'디자이너 포트폴리오형', category:'직무형',
   colors:{bg:'#F7F6F4', text:'#1C1C1C', accent:'#E8590C'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'포트폴리오 첫 장 같은 자소서', characteristics:['대형 타이포 문항 제목','포인트 컬러 한 가지','비대칭 여백','작업 키워드 태그'],
   texture:'없음', layoutGuide:'문항 제목을 크게 좌측, 답변은 우측 좁은 컬럼 — 그리드 감각 강조'},
  {id:'rs_public', docType:'resume', name:'공기업·은행 보수형', category:'직무형',
   colors:{bg:'#FFFFFF', text:'#222222', accent:'#0F4C81'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'공기업·금융권, 격식과 안정감', characteristics:['명조 제목','두괄식 첫 문장','항목별 균등 분량','과장 없는 어휘'],
   texture:'없음', layoutGuide:'문항 번호 각지게 표기, 답변은 두괄식 결론 → 근거 → 마무리 3단 구조'},
  {id:'rs_passion', docType:'resume', name:'신입 열정형', category:'개성',
   colors:{bg:'#FFFDF7', text:'#292524', accent:'#D97706'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'밝고 적극적인 신입 지원자', characteristics:['따뜻한 강조색','소제목에 키워드 콕 집기','짧은 문장 리듬','성장 서사 중심'],
   texture:'없음', layoutGuide:'문항마다 한 단어 키워드를 강조색 라벨로 달고 시작'},
  {id:'rs_marketer', docType:'resume', name:'마케터 임팩트', category:'직무형',
   colors:{bg:'#FFFFFF', text:'#18181B', accent:'#DB2777'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'카피라이팅 감각의 자소서', characteristics:['문항 제목을 카피 한 줄로','수치 성과 볼드','핵심 단어 컬러 강조','짧은 문단'],
   texture:'없음', layoutGuide:'첫 줄 후킹 문장 → 근거 스토리 → 숫자로 마무리하는 리듬'},
  {id:'rs_form', docType:'resume', name:'박스형 서식', category:'기본',
   colors:{bg:'#FFFFFF', text:'#26282B', accent:'#3B5BA5', surface:'#F3F5F9', line:'#D8DCE3'}, fonts:{title:'Noto Sans KR', body:'Noto Sans KR'},
   mood:'공채 지원서 서식, 인사담당자 친화', characteristics:['문항마다 네모 박스로 구획','박스 헤더 행에 문항 제목','글자수 표기 영역','정돈된 서식 느낌'],
   texture:'없음', layoutGuide:'각 문항을 얇은 테두리 박스로 감싸고, 박스 상단 헤더 행에 문항 제목과 글자수 표기, 답변은 박스 안에서 시작'},
  {id:'rs_notion', docType:'resume', name:'노션 스타일', category:'개성',
   colors:{bg:'#FFFFFF', text:'#37352F', accent:'#2383E2', surface:'#F7F6F3', line:'#E9E9E7'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'노션 문서, 미니멀 위키', characteristics:['이모지 아이콘 문항 헤더','회색 콜아웃 블록으로 핵심 강조','아주 얇은 구분선','넓은 여백'],
   texture:'없음', layoutGuide:'문항 제목 앞에 이모지 아이콘, 제목 아래 얇은 구분선, 핵심 성과는 회색 콜아웃 블록으로 강조'},
  {id:'rs_card', docType:'resume', name:'카드 섹션', category:'개성',
   colors:{bg:'#F4F5F7', text:'#1F2430', accent:'#5B8DEF', surface:'#FFFFFF', line:'#E3E6EC'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'모던 웹 이력서, 카드 UI', characteristics:['문항별 흰색 카드 배치','부드러운 그림자','라운드 코너','카드 사이 여백'],
   texture:'없음', layoutGuide:'연회색 배경 위에 문항별 흰색 카드를 배치하고 카드마다 라운드 코너와 옅은 그림자'},
];

// 문서 옵션 기본값 — 보고서는 전부 '커버페이지 + 목차 분리'가 기본 (상세 화면에서 변경 가능)
REPORT_TEMPLATES.forEach(t => { t.structure = 'cover'; });
RESUME_TEMPLATES.forEach(t => { t.photo = true; });

const DOC_TYPES = [
  {key:'ppt', label:'PPT', builtin:PPT_TEMPLATES},
  {key:'report', label:'보고서', builtin:REPORT_TEMPLATES},
  {key:'resume', label:'자소서', builtin:RESUME_TEMPLATES},
];
const DOC_LABEL = {ppt:'PPT', report:'보고서', resume:'자소서'};

/* ================= 저장소 ================= */
const LS_KEY = 'templateHub_custom_v1';
function loadCustom(){ try{ return JSON.parse(localStorage.getItem(LS_KEY)) || []; }catch(e){ return []; } }
function saveCustom(list){ try{ localStorage.setItem(LS_KEY, JSON.stringify(list)); }catch(e){ showToast('저장 공간 오류: 저장하지 못했어요'); } }
let customTemplates = loadCustom();

function allTemplates(docType){
  const dt = DOC_TYPES.find(d => d.key === docType);
  const builtin = dt ? dt.builtin : [];
  const custom = customTemplates.filter(t => t.docType === docType).map(t => ({...t, custom:true}));
  return [...custom, ...builtin];
}

/* ================= 컬러 팔레트 (10색 역할) ================= */
// 두 색을 섞어 파생 색을 만든다 (a를 ratio 비율로)
function mixHex(a, b, ratio){
  const A = toPickerHex(a).slice(1), B = toPickerHex(b).slice(1);
  const v = i => Math.round(parseInt(A.slice(i, i + 2), 16) * ratio + parseInt(B.slice(i, i + 2), 16) * (1 - ratio));
  return '#' + [0, 2, 4].map(i => v(i).toString(16).padStart(2, '0')).join('').toUpperCase();
}
// 색상환 회전 — 그라데이션 전환 색 파생용 (hex → HSL 회전 → hex)
function rotateHue(hex, deg){
  const h6 = toPickerHex(hex).slice(1);
  let r = parseInt(h6.slice(0, 2), 16) / 255, g = parseInt(h6.slice(2, 4), 16) / 255, b = parseInt(h6.slice(4, 6), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  let h = 0, s = 0; const l = (mx + mn) / 2;
  if (mx !== mn){
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  h = (h + deg / 360 + 1) % 1;
  const f = (p, q, tt) => { if (tt < 0) tt += 1; if (tt > 1) tt -= 1; if (tt < 1/6) return p + (q - p) * 6 * tt; if (tt < 1/2) return q; if (tt < 2/3) return p + (q - p) * (2/3 - tt) * 6; return p; };
  let r2, g2, b2;
  if (s === 0){ r2 = g2 = b2 = l; }
  else { const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; r2 = f(p, q, h + 1/3); g2 = f(p, q, h); b2 = f(p, q, h - 1/3); }
  return '#' + [r2, g2, b2].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}
const COLOR_ROLES = [
  ['bg', '본문 배경'], ['text', '본문 텍스트'], ['accent', '강조'], ['accent2', '보조 강조'],
  ['surface', '박스 면'], ['line', '구분선'],
  ['coverBg', '표지 배경'], ['coverText', '표지 글자'],
  ['sectionBg', '섹션 배경'], ['sectionText', '섹션 글자'],
];
// 심플/미니멀 계열 템플릿 → 파생색이 무채 계열로 수렴해 실질 2~3색만 사용
function isSimplePalette(t){
  const src = [t.category || '', t.mood || '', (t.characteristics || []).join(' ')].join(' ');
  return /심플|미니멀|무채색|흑백|모노|절제/.test(src);
}
// 명시되지 않은 색은 기본 3색에서 자동 파생 — 기존 3색 템플릿과 호환
function fullPalette(t){
  const c = t.colors || {};
  const bg = c.bg || '#FFFFFF', text = c.text || '#1A1A1A', accent = c.accent || '#888888';
  const coverBg = c.coverBg || bg, coverText = c.coverText || text;
  const simple = isSimplePalette(t);
  return {
    bg, text, accent,
    accent2: c.accent2 || (simple ? accent : mixHex(accent, text, 0.45)),
    surface: c.surface || (simple ? mixHex(text, bg, 0.05) : mixHex(accent, bg, 0.12)),
    line: c.line || mixHex(text, bg, simple ? 0.18 : 0.25),
    coverBg, coverText,
    sectionBg: c.sectionBg || coverBg,
    sectionText: c.sectionText || coverText,
  };
}
// 표지 제목 크기 성격 분류 — 미리보기와 프롬프트가 동일 규칙 사용
function titleScaleClass(t){
  const src = [(t.characteristics || []).join(' '), t.mood || '', t.layoutGuide || ''].join(' ');
  if (/대담|대형|임팩트|볼드|헤드라인|강렬|극적|큰 /.test(src)) return 'bold';
  if (/미니멀|여백|얇은|절제|고요|은은|차분|잔잔/.test(src)) return 'minimal';
  return 'normal';
}
// 페이지 종류별 배경색
function pageBgFor(kind, P){
  if (kind === 'cover' || kind === 'slide-title') return P.coverBg;
  if (kind === 'toc-page' || kind === 'slide-toc' || kind === 'section-page') return P.sectionBg;
  return P.bg;
}

/* ================= 프롬프트 생성 ================= */
function generatePrompt(t){
  const P = fullPalette(t), f = t.fonts;
  const chars = (t.characteristics || []).map(x => '• ' + x).join('\n');
  const capColor = mixHex(P.text, P.bg, 0.6);
  const headTxt = luminance(P.accent) > 0.55 ? '#1A1A1A' : '#FFFFFF';
  const multiBg = P.coverBg !== P.bg || P.sectionBg !== P.bg;
  const hints = styleHints(t);
  const scale = titleScaleClass(t);
  const titleScaleNote = scale === 'bold'
    ? ' 표지 제목은 지면을 압도하는 특대 크기(기준의 1.3~1.5배)와 최대 굵기로.'
    : scale === 'minimal'
      ? ' 표지 제목은 절제된 크기(기준의 70%)와 중간 굵기, 자간을 살짝 넓혀 여백감을 살린다.'
      : '';
  const frameNote = (hints.frame || hints.dashed)
    ? ' 레이아웃 가이드의 프레임·테두리는 모든 페이지에서 가장자리 안쪽 3~4% 여백을 두고 페이지 전체를 감싸는 형태로 적용한다.'
    : '';
  const codeNote = hints.terminal
    ? `\n• 터미널 화면 구성: 모든 페이지를 터미널 창처럼 — 상단 창 타이틀바(원형 버튼 3개 + "user@host" 라벨, 배경 ${mixHex(P.text, P.bg, 0.12)}), 본문은 "$ 명령어" 입력과 출력 형태, 각 페이지 마지막 줄에 커서 블록(█)
• 제목은 명령 실행 결과처럼, 목차는 "$ ls ./contents" 출력처럼, 표는 ASCII 정렬 텍스트로, 차트는 텍스트 막대(████░░ 82%)로 표현
• 전부 모노스페이스, 색은 배경 ${P.bg} + 텍스트 ${P.text} + 프롬프트 기호·강조 ${P.accent}만 사용
• 표지 우상단 책갈피 리본은 넣지 않는다 — 터미널 창 타이틀바가 그 역할을 대신한다`
    : hints.wire
    ? `\n• 와이어프레임 목업 구성: 실제 문구 대신 구조를 보여준다 — 제목은 [TITLE] 형태의 대괄호 플레이스홀더(모노스페이스), 본문 텍스트 자리는 회색 바 블록
• 점선은 페이지 외곽 프레임 1개에만 사용한다 — 내부 요소는 가는 실선과 회색 면으로 절제 (점선 박스 남발 금지)
• 이미지·차트 자리만 대각선 X가 그어진 실선 박스([CHART]), 표는 가는 실선 그리드에 헤더 행만 회색 면([TH]/[TD])
• 표지 우상단의 강조색 ${P.accent} 책갈피 리본 1개만 유일한 채색 요소로 유지하고, 그 외에는 선·면·라벨만으로 구성한다`
    : hints.code
    ? `\n• 코드 에디터 프레임: 모든 페이지를 에디터 창처럼 구성한다 — 상단에 파일명 탭 바(페이지별 00_intro.py, 01_contents.md 형식 + 우측에 프로젝트명), 좌측에 라인넘버 거터(01~), 하단에 상태바(좌측 "main · UTF-8 · 언어" / 우측 페이지 번호 ${P.accent})
• 상단 탭 바·상태바 배경: ${mixHex(P.text, P.bg, 0.08)} · 라인넘버 색: ${mixHex(P.text, P.bg, 0.3)}
• 소제목·라벨은 # 주석 스타일(모노스페이스), 데이터·예시는 표 대신 코드 블록(라인넘버 + 신택스 하이라이트: 강조색 ${P.accent} + 보조 강조 ${P.accent2})으로 표현한다
• 표지 우상단 책갈피 리본은 넣지 않는다 — 에디터 탭 바가 그 역할을 대신한다`
    : '';
  const diagNote = hints.diag
    ? `\n• 대각선 장식: 페이지를 가로지르는 아주 얇은(1pt 이하) 강조색 ${P.accent} 대각선 라인 1~2개 — 양 끝이 그라데이션으로 사라지게. 원형 버블·도트 장식은 사용하지 않는다`
    : '';
  const bubbleNote = hints.bubble
    ? `\n• 버블 장식: 크기가 다른 원 2~3개를 페이지 모서리에 크고 불규칙하게 배치 — 강조색 ${P.accent}의 12~18% 투명 면 또는 얇은 테두리 원. 작은 도트 반복 패턴은 사용하지 않는다`
    : '';
  const gradNote = hints.gradient
    ? `\n• 그라데이션 색상: ${P.bg} 바탕 위에 ${rotateHue(P.accent, -35)} → ${P.accent} → ${rotateHue(P.accent, 35)} 순서로 부드럽게 전환 — 그라데이션에는 이 3색만 사용`
    : '';

  const colorBlock = `━━━ 컬러 시스템 — 10색 (아래 HEX만 정확히 사용) ━━━
① 본문 배경: ${P.bg}
② 본문 텍스트: ${P.text}
③ 강조색: ${P.accent} — 페이지/슬라이드당 1~2곳 (키워드·구분선·도형)
④ 보조 강조: ${P.accent2} — 차트 두 번째 색·태그·보조 포인트
⑤ 박스·카드 면: ${P.surface}
⑥ 구분선·보조 라인: ${P.line}
⑦ 표지 배경: ${P.coverBg}
⑧ 표지 글자: ${P.coverText}
⑨ 섹션(간지) 배경: ${P.sectionBg}
⑩ 섹션 글자: ${P.sectionText}
• 캡션·보조 텍스트: ${capColor}
${multiBg
  ? '• 표지·섹션 배경은 본문과 다른 색 — 해당 페이지 전체를 그 색으로 풀블리드 채움'
  : '• 표지·섹션도 본문과 같은 배경 — 색 변화 없이 여백과 타이포로만 위계를 만든다'}${
  isSimplePalette(t)
    ? '\n• 미니멀 팔레트: 실질 색은 배경·텍스트·강조 2~3가지뿐 — 보조·파생 색은 구분선·표처럼 기능적인 곳에만 최소 사용하고, 새로운 유채색을 추가하지 않는다'
    : ''}${gradNote}`;

  const tableBlock = `━━━ 표 스타일 ━━━
• 헤더 행: 배경 ${P.accent} + 글자 ${headTxt} Bold, 세로선 없음
• 본문 행: 배경 없음, ${P.line} 색 가는 가로선만 (0.5pt급)
• 정렬: 텍스트 좌측 / 숫자 우측, 셀 안쪽 여백 넉넉하게
• 합계·강조 행이 필요하면 ${P.surface} 배경면 사용
• 캡션: 표 위 또는 아래, ${capColor} 색, 본문의 80% 크기`;

  const moodBlock = `━━━ 무드 & 레퍼런스 ━━━
${t.mood || '-'}

━━━ 디자인 특성 (모두 반영) ━━━
${chars || '-'}

━━━ 텍스처 ━━━
${t.texture || '없음 (순수 평면)'}`;

  const layoutBlock = `━━━ 레이아웃 가이드 — 이 템플릿의 고유 정체성 (모든 페이지에 최우선 적용) ━━━
${t.layoutGuide || '-'}
• 표지·목차·본문·표·차트의 배치와 장식을 위 가이드에 맞춰 구성한다
• 다른 규칙과 충돌하면 이 레이아웃 가이드를 우선한다`;

  const banBlock = (extra) => `━━━ 금지사항 ━━━
• 위 10색 외의 컬러 사용 금지 (차트 보조용 중성 회색${hints.gradient ? '과 위 그라데이션 전환 색' : ''}만 예외)
• 지정한 폰트 외 사용 금지, 이모지·클립아트·스톡아이콘 남용 금지
• ${hints.gradient ? '그라데이션은 위 그라데이션 색상 규칙 안에서만 사용, 그 외 ' : '명시되지 않은 그라데이션·'}그림자·테두리·장식 임의 추가 금지${extra ? '\n' + extra : ''}
• 모든 페이지가 하나의 시스템으로 보이도록 스타일을 끝까지 일관되게 유지`;

  if (t.docType === 'report') {
    const structureBlock = (t.structure || 'cover') === 'cover'
      ? `━━━ 문서 구조 — 커버페이지 + 목차 분리 ━━━
① 표지(커버페이지): 배경 ${P.coverBg} 풀블리드, 글자 ${P.coverText}.
   우상단에 강조색 ${P.accent} 책갈피(리본) 장식 1개 — 그 외 강조색 라인·바는 표지에 넣지 않는다.
   문서 제목은 "${f.title}" Bold 26~32pt로 상단 1/3 지점 또는 정중앙, 부제는 제목의 50% 크기.${titleScaleNote}${frameNote}
   하단에 작성자·날짜·소속(9pt). 표지에는 본문 내용을 넣지 않는다.
② 목차: 배경 ${P.sectionBg}, 글자 ${P.sectionText}. "목차" 헤더("${f.title}" Bold 18pt) 아래
   섹션 번호 + 제목 + 점선 리더(·····) + 페이지 번호(우측 정렬), 행간 넉넉하게.
③ 섹션 간지: 배경 ${P.sectionBg}에 대형 섹션 번호("01", ${P.accent}, 60pt급)와
   섹션명("${f.title}" Bold, ${P.sectionText})만 여백 있게 — 새 섹션이 시작될 때마다 삽입.
④ 본문: 배경 ${P.bg}. 섹션 제목은 "${f.title}" SemiBold 14~16pt + 좌측 ${P.accent} 세로 바(3pt).
   모든 페이지 하단에 페이지 번호(${capColor}).
⑤ 마지막 페이지: 요약/결론 — 핵심 3줄 이내 + 다음 액션.`
      : `━━━ 문서 구조 — 제목 아래 바로 본문 ━━━
① 표지·목차·간지 페이지를 만들지 않는다. 전체 배경 ${P.bg} 단일 유지.
② 첫 페이지: 최상단에 문서 제목("${f.title}" Bold 20~24pt) → 바로 아래 작성자·날짜 한 줄(${capColor}, 9pt)
   → 강조색 ${P.accent} 구분선(1~1.5pt) → 곧바로 본문 시작.
③ 본문: 섹션은 소제목("${f.title}" SemiBold 13~14pt)으로만 구분, 밀도 있게 이어쓴다.
④ 모든 페이지 하단에 페이지 번호(${capColor}).`;
    return `[보고서 문서 디자인 요청]

당신은 비즈니스 문서 디자이너입니다. 아래 스펙을 그대로 재현한 A4 세로 보고서를 만들어주세요.
스타일: ${t.name} (${t.category}) · 용지: A4 세로, 여백 상하 22mm / 좌우 18mm

${structureBlock}

${layoutBlock}

${colorBlock}

━━━ 타이포그래피 (크기 비율 반드시 유지) ━━━
• 문서 제목: "${f.title}" Bold
• 섹션 제목: "${f.title}" SemiBold — 본문의 1.4배 크기
• 본문: "${f.body}" Regular 10~11pt, 줄간격 160%, 한 줄 40~45자 행폭, 좌측 정렬
• 캡션·주석: "${f.body}" 8~9pt, ${capColor} 색
• 강조: 본문 안에서는 Bold 또는 강조색 ${P.accent}, 밑줄 금지

${tableBlock}${codeNote}${bubbleNote}${diagNote}

${moodBlock}

${banBlock('• 차트는 강조색 ' + P.accent + ' + 보조 강조 ' + P.accent2 + ' 2색 이내, 3D 효과 금지')}

위 스펙만 따르면 결과물이 거의 동일하게 재현되어야 합니다. 표·차트·박스 등 모든 요소가 같은 컬러 시스템을 따릅니다.`;
  }

  if (t.docType === 'resume') {
    const photoBlock = t.photo
      ? `━━━ 인적사항 — 증명사진 포함 ━━━
• 상단 인적사항 블록: 좌측에 이름("${f.title}" Bold 16~18pt)과 연락처·이메일(${capColor}, 9pt),
  우측에 증명사진 자리(3:4 비율, 폭 25~30mm, ${P.line} 색 얇은 테두리 0.5pt)
• 사진과 텍스트를 하나의 블록으로 정렬하고, 아래 ${P.line} 색 가로선으로 본문과 구분`
      : `━━━ 인적사항 — 사진 없음 ━━━
• 사진 없이 텍스트 중심: 상단에 이름("${f.title}" Bold 16~18pt) + 연락처·이메일(${capColor}, 9pt) 한 줄
• 아래 ${P.line} 색 가로선(0.5pt)으로 본문과 구분`;
    return `[자기소개서 문서 디자인 요청]

당신은 문서 에디토리얼 디자이너입니다. 아래 스펙을 그대로 재현한 A4 세로 자기소개서를 만들어주세요.
스타일: ${t.name} (${t.category}) · 용지: A4 세로, 여백 상하 20mm / 좌우 18mm, 1~2페이지

${photoBlock}

${layoutBlock}

${colorBlock}

━━━ 타이포그래피 (크기 비율 반드시 유지) ━━━
• 문항 제목: "${f.title}" Bold 12~13pt — "1. 지원동기" 형식, 좌측에 강조색 ${P.accent} 세로 바(3pt) 또는 번호
• 답변 본문: "${f.body}" Regular 10~10.5pt, 줄간격 160~170%, 좌측 정렬
• 문항 사이 여백: 본문 2줄 분량
• 강조: 문항당 1~2문장만 Bold 또는 강조색 ${P.accent}, 밑줄·형광펜 금지
• 문항 배치·장식(테두리 박스 / 이모지·콜아웃 / 카드 등)은 레이아웃 가이드를 그대로 따른다

${moodBlock}

${banBlock('• 표·차트·아이콘 사용 금지 — 오직 타이포그래피와 여백으로 완성')}

화려함보다 가독성이 우선입니다. 위 스펙만 따르면 결과물이 거의 동일하게 재현되어야 합니다.`;
  }

  return `[슬라이드 디자인 요청 — NotebookLM/AI 슬라이드 생성용]

당신은 전문 프레젠테이션 디자이너입니다. 아래 스펙을 그대로 재현한 16:9 슬라이드를 만들어주세요.
스타일: ${t.name} (${t.category})

${colorBlock}

━━━ 타이포그래피 (크기 비율 반드시 유지: 제목 2 : 본문 1 : 캡션 0.7) ━━━
• 슬라이드 제목: "${f.title}" Bold 32~40pt — 슬라이드당 1개
• 소제목: "${f.title}" SemiBold — 제목의 60% 크기
• 본문: "${f.body}" Regular 16~20pt, 줄간격 150%, 불릿은 3~5개 이내
• 캡션·출처: "${f.body}" — 본문의 70% 크기, ${capColor} 색

━━━ 슬라이드 구성 ━━━
① 표지: 배경 ${P.coverBg} 풀블리드 + 글자 ${P.coverText}. 제목 + 부제 + 우상단 강조색 책갈피(리본) 장식 1개, 텍스트 최소 — 강조색 라인·밑줄 바는 표지에 사용하지 않는다.${titleScaleNote}${frameNote}
② 목차: 배경 ${P.sectionBg}, 글자 ${P.sectionText}. "목차" 헤더 + 번호·섹션명 리스트, ${P.accent}는 번호 또는 현재 섹션 1곳에만
③ 섹션 구분 슬라이드: 배경 ${P.sectionBg}에 대형 섹션 번호(${P.accent})와 섹션명만 여백 있게
④ 본문: 배경 ${P.bg}, 제목 상단 고정, 불릿 3~5개 또는 2단 구성, 박스가 필요하면 ${P.surface} 배경면
⑤ 마무리: 배경 ${P.coverBg}, 핵심 요약 1문장 + 감사 인사

${layoutBlock}

${tableBlock}
• 차트: 강조색 ${P.accent} + 보조 강조 ${P.accent2} 2색 이내, 3D·그림자 금지${codeNote}${bubbleNote}${diagNote}

${moodBlock}

${banBlock()}

위 스펙만 따르면 결과물이 거의 동일하게 재현되어야 합니다. 모든 슬라이드가 같은 시스템으로 보여야 합니다.`;
}

/* ================= 문서 옵션 UI (보고서 구성 / 자소서 사진) ================= */
function renderDocOptions(el, docType, t){
  if (docType === 'report'){
    const v = t && t.structure === 'inline' ? 'inline' : 'cover';
    el.hidden = false;
    el.innerHTML = `<label>문서 구성</label>
      <div class="opt-row">
        <label class="opt"><input type="radio" name="${el.id}_structure" value="cover" ${v === 'cover' ? 'checked' : ''}> 커버페이지 + 목차 분리</label>
        <label class="opt"><input type="radio" name="${el.id}_structure" value="inline" ${v === 'inline' ? 'checked' : ''}> 제목 아래 바로 본문</label>
      </div>`;
  } else if (docType === 'resume'){
    const v = !!(t && t.photo);
    el.hidden = false;
    el.innerHTML = `<label>증명사진</label>
      <div class="opt-row">
        <label class="opt"><input type="radio" name="${el.id}_photo" value="no" ${!v ? 'checked' : ''}> 사진 없음</label>
        <label class="opt"><input type="radio" name="${el.id}_photo" value="yes" ${v ? 'checked' : ''}> 사진 포함</label>
      </div>`;
  } else {
    el.hidden = true; el.innerHTML = '';
  }
}
function readDocOptions(el, docType, target){
  if (docType === 'report'){
    const r = el.querySelector(`input[name="${el.id}_structure"]:checked`);
    if (r) target.structure = r.value;
  } else if (docType === 'resume'){
    const r = el.querySelector(`input[name="${el.id}_photo"]:checked`);
    if (r) target.photo = r.value === 'yes';
  }
}

/* ================= 컬러 필드 UI (10색) ================= */
// 프리픽스별 현재 팔레트 스냅샷 — "같은 색 일괄 변경" 판단용
const paletteSnapshots = { e: {}, n: {} };
// snapshot에서 exceptKey를 제외하고 hex와 같은 색을 쓰는 역할 목록
function rolesMatching(snapshot, exceptKey, hex){
  if (!hex) return [];
  const target = toPickerHex(hex).toUpperCase();
  return COLOR_ROLES.filter(([k]) => k !== exceptKey && snapshot[k] && toPickerHex(snapshot[k]).toUpperCase() === target);
}
let pendingLink = null;

function buildColorFields(prefix, el, onInput){
  el.innerHTML = '<label>컬러 시스템 (10색)</label><div class="color-grid">' + COLOR_ROLES.map(([k, label]) => `
    <div class="color-cell"><span class="note">${label}</span>
      <div class="color-field">
        <input type="color" id="${prefix}pick_${k}">
        <input type="text" id="${prefix}col_${k}" class="mono" spellcheck="false">
      </div>
    </div>`).join('') + '</div>';
  COLOR_ROLES.forEach(([k, label]) => {
    const pick = $(prefix + 'pick_' + k), txt = $(prefix + 'col_' + k);
    pick.addEventListener('input', () => { txt.value = pick.value.toUpperCase(); if (onInput) onInput(); });
    txt.addEventListener('input', () => { pick.value = toPickerHex(txt.value.trim()); if (onInput) onInput(); });
    // 색 선택을 마친 시점(change)에 같은 색을 쓰던 항목 일괄 변경 여부를 묻는다
    const commit = () => {
      const snap = paletteSnapshots[prefix] || (paletteSnapshots[prefix] = {});
      const newVal = txt.value.trim();
      const old = snap[k];
      const changed = old && newVal && toPickerHex(newVal).toUpperCase() !== toPickerHex(old).toUpperCase();
      const matching = changed ? rolesMatching(snap, k, old) : [];
      snap[k] = newVal;
      if (matching.length){
        pendingLink = { prefix, matching, newVal, onInput };
        $('linkMsg').innerHTML = `<b>${label}</b>와 같은 색(<span class="mono">${toPickerHex(old).toUpperCase()}</span>)을 쓰던 항목이 ${matching.length}개 있어요:<br><b>${matching.map(([, l]) => l).join(' · ')}</b><br><br>모두 <span class="mono">${toPickerHex(newVal).toUpperCase()}</span>(으)로 같이 바꿀까요?`;
        $('linkOverlay').classList.add('open');
      }
    };
    pick.addEventListener('change', commit);
    txt.addEventListener('change', commit);
  });
}
function setColorFields(prefix, palette){
  const snap = paletteSnapshots[prefix] || (paletteSnapshots[prefix] = {});
  COLOR_ROLES.forEach(([k]) => {
    const v = palette[k] || '#888888';
    $(prefix + 'col_' + k).value = v;
    $(prefix + 'pick_' + k).value = toPickerHex(v);
    snap[k] = v;
  });
}
function readColorFields(prefix){
  const out = {};
  COLOR_ROLES.forEach(([k]) => {
    const v = $(prefix + 'col_' + k).value.trim();
    if (v) out[k] = v;
  });
  return out;
}

/* ================= 웹폰트 자동 로드 (Google Fonts) ================= */
// 시스템/로컬 전용 폰트 — Google Fonts에 없어 요청하지 않음
const LOCAL_FONTS = new Set(['Pretendard','Pretendard Variable','Apple SD Gothic Neo','SF Pro Display',
  'Helvetica Neue','Helvetica','Arial','Times New Roman','Georgia','Impact','Courier New','Futura',
  'Garamond','MS Sans Serif','VCR OSD Mono','Linux Libertine','Spoqa Han Sans','system-ui']);
const loadedFonts = new Set();
function ensureFonts(families){
  (families || []).forEach(name => {
    const f = (name || '').trim();
    if (!f || LOCAL_FONTS.has(f) || loadedFonts.has(f)) return;
    loadedFonts.add(f);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(f).replace(/%20/g, '+') + '&display=swap';
    document.head.appendChild(link);
  });
}

/* ================= 문서 미리보기 (상세 렌더링) =================
   프롬프트 스펙 그대로 만든 결과물처럼 보이도록:
   - 10색 팔레트 + 실제 글씨체 + 크기 비율(cqw)
   - 특성·레이아웃 가이드·텍스처 문구에서 시각 힌트를 추출해 반영
     (중앙 정렬, 글로우, 점선 프레임, 상하 라인, 그리드/도트/스캔라인, 그라데이션)
   - 본문 페이지는 불릿·차트·강조 박스·표·페이지 번호까지 렌더링 */

function styleHints(t){
  const src = [t.texture, t.layoutGuide, (t.characteristics || []).join(' '), t.mood, t.category].join(' ');
  const has = re => re.test(src);
  // 배경 오버레이(그리드/도트/스캔/그라데이션)는 texture 필드에서만 판정 —
  // "매거진 그리드", "그리드 레이아웃" 같은 레이아웃 용어를 배경 무늬로 오판하지 않도록
  const tex = t.texture || '';
  const hasTex = re => re.test(tex);
  return {
    center: has(/중앙|대칭|센터/),
    glow: has(/글로우|네온|빛나|스파클/),
    dashed: has(/점선|와이어|청사진/),
    frame: has(/프레임|테두리 장식|액자|아치/),
    hlines: has(/위아래|상하|골드 라인|더블/) && !has(/대각선/),
    diag: has(/대각선/),
    grid: hasTex(/그리드|모눈|회로/),
    dots: hasTex(/도트|하프톤/),
    scan: hasTex(/스캔라인|CRT|VHS/),
    gradient: hasTex(/그라데이션|오로라|메쉬/),
    bubble: hasTex(/버블|물방울|보케|비눗방울/) || has(/버블 원 장식|버블 장식/),
    terminal: has(/터미널|해커|콘솔/),
    wire: has(/와이어프레임|목업|플레이스홀더|청사진/),
    code: has(/코드 블록|코드 에디터|소스코드|코딩|IDE|VS Code|GitHub Dark|프로그래밍|개발자|라인넘버|신택스/),
    boxed: has(/박스|서식|구획/),
    notion: has(/노션|콜아웃|토글/),
    cardui: has(/카드/),
  };
}
// 페이지 컨테이너에 덧입히는 배경 텍스처/장식 스타일
function pageDecoStyle(t, kind, P){
  const h = styleHints(t);
  const bg = pageBgFor(kind, P);
  let s = '';
  const fullGrad = /전체 그라데이션|배경 전체/.test([t.texture, t.layoutGuide].join(' '));
  if (h.gradient && (fullGrad || kind === 'cover' || kind === 'slide-title')){
    s += `background-image:linear-gradient(135deg, ${bg}, ${mixHex(P.accent, bg, 0.45)});`;
  } else if (h.dots){
    s += `background-image:radial-gradient(${P.line}40 0.35cqw, transparent 0.45cqw);background-size:3.5cqw 3.5cqw;`;
  } else if (h.grid){
    s += `background-image:repeating-linear-gradient(0deg, transparent 0 8cqw, ${P.line}40 8cqw calc(8cqw + 1px)), repeating-linear-gradient(90deg, transparent 0 8cqw, ${P.line}40 8cqw calc(8cqw + 1px));`;
  } else if (h.scan){
    s += `background-image:repeating-linear-gradient(0deg, transparent 0 3px, ${P.text}12 3px 4px);`;
  }
  return s;
}

// 표지 제목 샘플 — 결과물처럼 보이도록. 제목 폰트가 한글 미지원(라틴 전용)이면 영문 샘플로 글씨체를 드러낸다
const KO_CAPABLE_FONTS = new Set(['Pretendard', 'Pretendard Variable', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Noto Serif KR',
  'Nanum Gothic', 'Nanum Myeongjo', 'Spoqa Han Sans', 'Black Han Sans', 'Jua', 'Gaegu', 'Gowun Dodum', 'Gowun Batang', 'Do Hyeon']);
function titleSample(t){
  const ko = KO_CAPABLE_FONTS.has(((t.fonts && t.fonts.title) || '').trim());
  if (t.docType === 'report') return (t.structure || 'cover') === 'inline'
    ? (ko ? '주간 업무 보고' : 'Weekly Report')
    : (ko ? '2026 상반기 실적 보고서' : 'Annual Report 2026');
  if (t.docType === 'resume') return '홍길동';
  return ko ? '2026 전략 제안' : 'Insight 2026';
}
// 표지 제목의 크기·굵기 — 템플릿 특성 문구에서 스타일 강도를 추출 (대담한 타이포 ↔ 미니멀)
function titleTypo(t, base){
  const scale = titleScaleClass(t);
  let size = base, weight = 800, extra = '';
  if (scale === 'bold'){ size = base * 1.35; weight = 900; }
  else if (scale === 'minimal'){ size = base * 0.72; weight = 600; extra = 'letter-spacing:.05em;'; }
  const src2 = [(t.characteristics || []).join(' '), t.mood || '', t.layoutGuide || ''].join(' ');
  if (/대문자/.test(src2)) extra += 'text-transform:uppercase;';
  if (/자간 넓/.test(src2)) extra += 'letter-spacing:.14em;';
  return `font-size:${size.toFixed(1)}cqw;font-weight:${weight};${extra}`;
}

// 전체 프레임 장식 — 페이지 내부 absolute 요소로 렌더링 (가장자리 3.5% 여백)
function frameHTML(t, kind, P){
  const h = styleHints(t);
  if (!(h.frame || h.dashed)) return '';
  return `<div style="position:absolute;inset:3.5cqw;border:1px ${h.dashed ? 'dashed' : 'solid'} ${mixHex(P.accent, pageBgFor(kind, P), 0.75)};pointer-events:none"></div>`;
}

// 코드/에디터 계열 템플릿 — 실제 결과물처럼 에디터 창 프레임(탭바·라인넘버·상태바)으로 렌더링
function editorChrome(t, kind, P){
  const mono = 'font-family:ui-monospace,Menlo,monospace';
  const bar = mixHex(P.text, P.bg, 0.08);
  const gut = mixHex(P.text, P.bg, 0.3);
  const files = {
    'slide-title':'00_intro.py', 'slide-toc':'01_contents.md', 'slide-body':'02_analysis.py', 'slide-table':'03_results.py',
    'cover':'00_cover.md', 'toc-page':'01_contents.md', 'section-page':'02_section.md', 'body-page':'03_body.md',
    'first-inline':'00_report.md', 'resume':'00_intro.md'
  };
  const pages = { 'slide-title':'01', 'slide-toc':'02', 'slide-body':'03', 'slide-table':'04', 'cover':'01', 'toc-page':'02', 'section-page':'03', 'body-page':'04' };
  const nums = Array.from({ length: 14 }, (_, i) => `<div>${String(i + 1).padStart(2, '0')}</div>`).join('');
  return `
  <div style="position:absolute;inset:0;display:flex;flex-direction:column;${mono}">
    <div style="display:flex;justify-content:space-between;align-items:center;background:${bar};padding:1.6cqw 2.4cqw;font-size:2.2cqw;color:${P.text};flex-shrink:0">
      <span style="display:flex;align-items:center;gap:1.2cqw"><span style="width:1.6cqw;height:1.6cqw;background:${P.accent2};flex-shrink:0"></span>${files[kind] || 'main.py'}</span>
      <span style="opacity:.55">${esc(t.category)}</span>
    </div>
    <div style="flex:1;display:flex;overflow:hidden">
      <div style="width:6.5cqw;padding:2cqw 0;text-align:center;color:${gut};font-size:2cqw;line-height:2;flex-shrink:0;overflow:hidden">${nums}</div>
      <div style="flex:1;position:relative;display:flex;flex-direction:column;padding:3cqw 4cqw 2cqw 1cqw;overflow:hidden">${pageHTML(t, kind)}</div>
    </div>
    <div style="display:flex;justify-content:space-between;background:${bar};padding:1.2cqw 2.4cqw;font-size:2cqw;color:${P.text};flex-shrink:0">
      <span style="opacity:.7">■ main&nbsp;&nbsp;UTF-8&nbsp;&nbsp;Python</span>
      <span style="color:${P.accent}">${pages[kind] || '01'} / 04</span>
    </div>
  </div>`;
}
// A4/기타 페이지 종류를 슬라이드 계열로 정규화 (특수 렌더러용)
function normalizeKind(kind){
  if (kind.startsWith('slide')) return kind;
  return { cover:'slide-title', 'toc-page':'slide-toc', 'section-page':'slide-toc', 'body-page':'slide-body', 'first-inline':'slide-body', resume:'slide-body' }[kind] || 'slide-body';
}

// 터미널 계열 (Matrix·해커 콘솔) — $ 명령어 + 출력 + 커서 블록
function terminalPage(t, kind, P){
  const f = t.fonts;
  const mono = `font-family:'${f.title}',ui-monospace,Menlo,monospace`;
  const bar = mixHex(P.text, P.bg, 0.12);
  const cmd = (c) => `<div style="font-size:2.6cqw;line-height:2"><span style="color:${P.accent}">$</span> <span style="color:${P.text}">${c}</span></div>`;
  const out = (txt, dim) => `<div style="font-size:2.6cqw;line-height:2;color:${P.text};${dim ? 'opacity:.6' : ''}">${txt}</div>`;
  const cursor = `<div style="margin-top:1cqw"><span style="color:${P.accent};font-size:2.6cqw">$</span> <span style="display:inline-block;width:1.6cqw;height:2.8cqw;background:${P.text};vertical-align:middle"></span></div>`;
  const acc = (s) => `<span style="color:${P.accent}">${s}</span>`;
  let body;
  switch (normalizeKind(kind)){
    case 'slide-title': body = cmd('./present --start') +
      out('[' + esc(t.category).toUpperCase() + ' · PRESENTATION]', true) +
      `<div style="color:${P.text};${mono};font-weight:700;font-size:5.5cqw;margin:2cqw 0 1cqw">${esc(titleSample(t))}</div>` +
      out('프롬프트 스타일로 생성된 발표 자료', true) +
      out('2026. 07 · 발표자 이름', true) + cursor; break;
    case 'slide-toc': body = cmd('ls ./contents') +
      out(acc('01') + '&nbsp;&nbsp;실험 설계') + out(acc('02') + '&nbsp;&nbsp;시장 분석') +
      out(acc('03') + '&nbsp;&nbsp;전략 제안') + out(acc('04') + '&nbsp;&nbsp;실행 계획') + cursor; break;
    case 'slide-table': body = cmd('cat results.tsv') +
      out(acc('구분&nbsp;&nbsp;&nbsp;&nbsp;1분기&nbsp;&nbsp;2분기')) +
      out('매출&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;120&nbsp;&nbsp;&nbsp;&nbsp;145') +
      out('비용&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;80&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;92') + cursor; break;
    default: body = cmd('cat analysis.log') +
      out('&gt; 핵심 메시지는 명령어 출력처럼') + out('&gt; 차트는 텍스트 막대로 표현') +
      out('Q1 ' + acc('████████') + '░░ 82%') + out('Q2 ' + acc('██████') + '░░░░ 64%') + cursor;
  }
  return `
  <div style="position:absolute;inset:0;display:flex;flex-direction:column;${mono}">
    <div style="display:flex;align-items:center;gap:1.4cqw;background:${bar};padding:1.6cqw 2.4cqw;flex-shrink:0">
      <span style="width:2cqw;height:2cqw;border-radius:50%;background:${P.accent}"></span>
      <span style="width:2cqw;height:2cqw;border-radius:50%;background:${mixHex(P.text, P.bg, 0.35)}"></span>
      <span style="width:2cqw;height:2cqw;border-radius:50%;background:${mixHex(P.text, P.bg, 0.35)}"></span>
      <span style="margin-left:auto;font-size:2cqw;color:${P.text};opacity:.55">user@host: ~/deck</span>
    </div>
    <div style="flex:1;padding:3cqw 4cqw;overflow:hidden">${body}</div>
  </div>`;
}

// 와이어프레임 계열 (Figma 목업·UI 설계서·청사진) — 점선은 외곽 프레임 1개만, 내부는 실선·회색 면
function wirePage(t, kind, P){
  const f = t.fonts;
  const mono = `font-family:'${f.title}',ui-monospace,Menlo,monospace`;
  const solid = mixHex(P.text, P.bg, 0.4);     // 가는 실선
  const softBar = mixHex(P.text, P.bg, 0.2);   // 텍스트 자리 회색 바
  const cap2 = mixHex(P.text, P.bg, 0.55);     // 라벨
  const frame = `<div style="position:absolute;inset:3cqw;border:1px dashed ${mixHex(P.text, P.bg, 0.45)};pointer-events:none"></div>`;
  const bar = (w, h2, mt) => `<div style="height:${h2 || 1.6}cqw;background:${softBar};width:${w}%;margin-top:${mt == null ? 2.2 : mt}cqw;border-radius:0.3cqw"></div>`;
  const lbl = (txt, size, color) => `<div style="color:${color || cap2};${mono};font-size:${size || 2.4}cqw;letter-spacing:.08em">${txt}</div>`;
  const xbox = (label, h2) => `<div style="border:1px solid ${solid};height:${h2}cqw;display:flex;align-items:center;justify-content:center;background-image:linear-gradient(to top right, transparent 49.6%, ${solid} 49.6%, ${solid} 50.4%, transparent 50.4%), linear-gradient(to bottom right, transparent 49.6%, ${solid} 49.6%, ${solid} 50.4%, transparent 50.4%)"><span style="background:${P.bg};padding:0 1.4cqw;color:${cap2};${mono};font-size:2.2cqw">${label}</span></div>`;
  const hair = `border-bottom:1px solid ${mixHex(P.text, P.bg, 0.18)}`;
  let body;
  switch (normalizeKind(kind)){
    case 'slide-title': body = `
      <div style="margin:auto 0;text-align:center">
        <div style="color:${cap2};${mono};font-size:2.2cqw;letter-spacing:.3em">${esc(t.category).toUpperCase()} · PRESENTATION</div>
        <div style="color:${P.text};${mono};font-weight:700;font-size:5cqw;margin-top:2cqw">[ ${esc(titleSample(t))} ]</div>
        <div style="color:${P.text};${mono};font-size:2.6cqw;opacity:.7;margin-top:2.4cqw">프롬프트 스타일로 생성된 발표 자료</div>
      </div>
      <div style="display:flex;justify-content:space-between;color:${cap2};${mono};font-size:2.2cqw"><span>2026. 07</span><span>발표자 이름</span></div>`; break;
    case 'slide-toc': body = lbl('[CONTENTS]', 3.4, P.text) +
      ['01', '02', '03', '04'].map(n => `<div style="display:flex;align-items:center;gap:2.4cqw;padding:2.4cqw 0.5cqw 1.8cqw;${hair}">
        <span style="color:${cap2};${mono};font-size:2.4cqw">${n}</span>
        <div style="height:1.5cqw;background:${softBar};flex:1;border-radius:0.3cqw"></div>
        <span style="color:${cap2};${mono};font-size:2.2cqw">[00]</span>
      </div>`).join(''); break;
    case 'slide-table': body = lbl('[TABLE]', 3.4, P.text) +
      `<div style="border:1px solid ${solid};margin-top:2.4cqw">
        <div style="display:flex;background:${softBar}">${['[TH]', '[TH]', '[TH]'].map(c => `<span style="flex:1;padding:1.8cqw;color:${cap2};${mono};font-size:2.1cqw;text-align:center">${c}</span>`).join('')}</div>
        ${[0, 1].map(() => `<div style="display:flex;border-top:1px solid ${mixHex(P.text, P.bg, 0.18)}">${['[TD]', '[TD]', '[TD]'].map(c => `<span style="flex:1;padding:1.8cqw;color:${cap2};${mono};font-size:2.1cqw;text-align:center">${c}</span>`).join('')}</div>`).join('')}
      </div>`; break;
    default: body = lbl('[SECTION 01]', 3.4, P.text) +
      `<div style="display:flex;gap:4cqw;margin-top:1cqw">
        <div style="flex:1.1">${bar(88)}${bar(72)}${bar(80)}${bar(45)}</div>
        <div style="flex:1;margin-top:2.2cqw">${xbox('[CHART]', 19)}</div>
      </div>`;
  }
  const ribbonW = normalizeKind(kind) === 'slide-title'
    ? `<div style="position:absolute;top:0;right:7cqw;width:4.5cqw;height:9cqw;background:${P.accent};clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%)"></div>` : '';
  return frame + ribbonW + `<div style="position:absolute;inset:6.5cqw;display:flex;flex-direction:column">${body}</div>`;
}

// 대각선 라인 장식 — 페이지를 가로지르는 얇은 라인 2개 (끝이 사라지는 그라데이션)
function diagHTML(t, kind, P){
  const h = styleHints(t);
  if (!h.diag) return '';
  const line = (right, deg, alpha) => `<div style="position:absolute;top:-25%;right:${right}cqw;width:1px;height:150%;background:linear-gradient(${P.accent}00, ${P.accent}${alpha}, ${P.accent}00);transform:rotate(${deg}deg);pointer-events:none"></div>`;
  return line(22, 28, 'CC') + line(30, 28, '66');
}

// 버블 장식 — 크고 불규칙한 원 2~3개 (미세 도트 패턴 아님)
function bubblesHTML(t, kind, P){
  const h = styleHints(t);
  if (!h.bubble) return '';
  return `
  <div style="position:absolute;width:24cqw;height:24cqw;border-radius:50%;top:-9cqw;right:-7cqw;background:${P.accent}1F;border:1px solid ${P.accent}55;pointer-events:none"></div>
  <div style="position:absolute;width:11cqw;height:11cqw;border-radius:50%;bottom:13cqw;left:6cqw;background:${P.accent}2E;pointer-events:none"></div>
  <div style="position:absolute;width:5.5cqw;height:5.5cqw;border-radius:50%;top:24cqw;left:30cqw;border:1px solid ${P.accent}66;pointer-events:none"></div>`;
}
// 페이지 렌더 진입점 — 터미널 > 와이어프레임 > 코드 에디터 > 일반 순
function pageRender(t, kind, P){
  const h = styleHints(t);
  if (h.terminal) return terminalPage(t, kind, P);
  if (h.wire) return wirePage(t, kind, P);
  if (h.code) return editorChrome(t, kind, P);
  return frameHTML(t, kind, P) + bubblesHTML(t, kind, P) + diagHTML(t, kind, P) + pageHTML(t, kind);
}

function pageHTML(t, kind){
  const P = fullPalette(t), f = t.fonts, h = styleHints(t);
  const tf = `font-family:'${f.title}',Pretendard,sans-serif`;
  const bf = `font-family:'${f.body}',Pretendard,sans-serif`;
  const headTxt = luminance(P.accent) > 0.55 ? '#1a1a1a' : '#ffffff';
  const cap = mixHex(P.text, P.bg, 0.6);
  const glow = h.glow ? `text-shadow:0 0 6px ${P.accent}99;` : '';
  const ribbon = `<div style="position:absolute;top:0;right:7cqw;width:4.5cqw;height:9cqw;background:${P.accent};clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%)"></div>`;
  const alignC = h.center ? 'center' : 'left';
  const barCentered = h.center ? 'margin-left:auto;margin-right:auto;' : '';

  const eyebrow = (txt, color) => `<div style="font-size:2.2cqw;letter-spacing:.3em;font-weight:600;color:${color};opacity:.8;${bf}">${txt}</div>`;
  const para = (txt, color) => `<div class="pv-para" style="color:${color || P.text};${bf}">${txt}</div>`;
  const bullets = (items, color) => items.map(s =>
    `<div style="display:flex;gap:1.8cqw;margin-top:1.8cqw;font-size:2.5cqw;line-height:1.5;color:${color || P.text};${bf}"><span style="color:${P.accent};flex-shrink:0">▪</span><span>${s}</span></div>`).join('');
  const table = `
    <div class="pv-table" style="${bf}">
      <div class="pv-tr head" style="background:${P.accent};color:${headTxt}"><span>구분</span><span>1분기</span><span>2분기</span></div>
      <div class="pv-tr body" style="color:${P.text};border-color:${P.line}"><span>매출</span><span>120</span><span>145</span></div>
      <div class="pv-tr body" style="color:${P.text};border-color:${P.line}"><span>비용</span><span>80</span><span>92</span></div>
      <div class="pv-tr body" style="color:${P.text};border-color:${P.line};background:${P.surface};font-weight:700"><span>이익</span><span>40</span><span>53</span></div>
    </div>`;
  const barChart = () => {
    const bars = [52, 86, 44, 68];
    return `<div style="display:flex;align-items:flex-end;gap:2.2cqw;height:15cqw;border-bottom:1px solid ${P.line};padding:0 1cqw">${
      bars.map((v, i) => `<span style="flex:1;height:${v}%;background:${i === 1 ? P.accent : (i === 3 ? P.accent2 : mixHex(P.line, P.bg, 0.75))};border-radius:0.6cqw 0.6cqw 0 0"></span>`).join('')
    }</div><div style="font-size:2.2cqw;color:${cap};margin-top:1cqw;${bf}">분기별 매출 추이</div>`;
  };
  const callout = `
    <div style="background:${P.surface};border-left:0.9cqw solid ${P.accent};padding:2.2cqw 2.8cqw;margin-top:3cqw;border-radius:0.6cqw">
      <div style="font-size:2.6cqw;font-weight:700;color:${P.text};${bf}">핵심 요약</div>
      <div style="font-size:2.4cqw;color:${P.text};opacity:.85;line-height:1.55;margin-top:0.8cqw;${bf}">전년 대비 매출 21% 성장, 하반기 신규 채널 확장이 주요 동력.</div>
    </div>`;
  const codeBlock = `
    <div style="background:${mixHex(P.text, P.bg, 0.06)};border:1px solid ${P.line};border-radius:1cqw;padding:2.4cqw 2.8cqw;margin-top:3cqw;font-family:ui-monospace,Menlo,monospace;font-size:2.4cqw;line-height:1.75">
      <div style="color:${cap}">1&nbsp;&nbsp;<span style="color:${P.accent}">const</span> <span style="color:${P.text}">deck</span> = <span style="color:${P.accent2}">buildSlides</span>(<span style="color:${P.text}">data</span>)</div>
      <div style="color:${cap}">2&nbsp;&nbsp;<span style="color:${P.text}">deck.render(</span><span style="color:${P.accent}">'2026-H1'</span><span style="color:${P.text}">)</span></div>
      <div style="color:${cap}">3&nbsp;&nbsp;<span style="opacity:.6">// 코드 블록 스타일 — 라인넘버 포함</span></div>
    </div>`;
  const SECTIONS = ['서론', '시장 분석', '전략 제안', '실행 계획'];
  const tocRows = (color, pages) => SECTIONS.map((s, i) =>
    `<div class="pv-toc-row" style="color:${i === 0 ? P.accent : color};${bf};${i === 0 ? 'font-weight:700' : ''}">
      <span>0${i + 1}&nbsp;&nbsp;${s}</span><span class="pv-dots" style="color:${color}"></span><span>${pages[i]}</span>
    </div>`).join('');
  const footer = (right, color) => `<div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;padding-top:2cqw;font-size:2.2cqw;color:${color || cap};${bf}"><span>${esc(titleSample(t))}</span><span>${right}</span></div>`;
  const hairlines = (color) => h.hlines
    ? `<div style="position:absolute;top:4cqw;left:8cqw;right:8cqw;height:1px;background:${color}"></div>
       <div style="position:absolute;bottom:4cqw;left:8cqw;right:8cqw;height:1px;background:${color}"></div>` : '';
  const qTitle = (n, s, first) => `<div style="color:${P.text};${tf};font-weight:700;font-size:3.6cqw;border-left:0.8cqw solid ${P.accent};padding-left:2.4cqw;margin-top:${first ? '0' : '4cqw'}">${n}. ${s}</div>`;

  switch (kind){
    case 'slide-title': return `
      ${ribbon}
      ${hairlines(mixHex(P.coverText, pageBgFor(kind, P), 0.35))}
      <div style="margin:auto 0;text-align:${alignC}">
        ${eyebrow(esc(t.category).toUpperCase() + ' · PRESENTATION', P.coverText)}
        <div style="color:${P.coverText};${tf};${titleTypo(t, 6.5)}line-height:1.25;margin-top:2cqw;${glow}">${esc(titleSample(t))}</div>
        <div style="color:${P.coverText};${bf};font-size:2.6cqw;opacity:.75;margin-top:2.4cqw">프롬프트 스타일로 생성된 발표 자료</div>
      </div>
      <div style="display:flex;justify-content:${h.center ? 'center' : 'space-between'};gap:3cqw;color:${P.coverText};${bf};font-size:2.2cqw;opacity:.6">
        <span>2026. 07</span><span>발표자 이름</span>
      </div>`;
    case 'slide-toc': return `
      <div style="color:${P.sectionText};${tf};font-weight:800;font-size:4.6cqw">목차</div>
      <div style="width:8cqw;height:0.9cqw;background:${P.accent};margin-top:1.6cqw"></div>
      <div style="margin-top:2.5cqw">${tocRows(P.sectionText, ['03', '07', '14', '21'])}</div>
      ${footer('CONTENTS', mixHex(P.sectionText, pageBgFor(kind, P), 0.6))}`;
    case 'slide-body': return `
      <div style="color:${P.text};${tf};font-weight:800;font-size:4.2cqw">1. 시장 분석</div>
      <div style="width:9cqw;height:0.9cqw;background:${P.accent};margin-top:1.4cqw"></div>
      ${h.code
        ? codeBlock + bullets([`핵심 키워드는 <b style="color:${P.accent}">신택스 컬러</b>로 강조`])
        : `<div style="display:flex;gap:4cqw;margin-top:3cqw;align-items:stretch">
        <div style="flex:1.15">${bullets([
          '핵심 메시지는 <b>Bold</b>로 강조',
          '불릿은 3~5개 이내로 간결하게',
          `수치 강조는 <b style="color:${P.accent}">강조색</b> 사용`])}</div>
        <div style="flex:1">${barChart()}</div>
      </div>`}
      ${footer('03', cap)}`;
    case 'slide-table': return `
      <div style="color:${P.text};${tf};font-weight:800;font-size:4.2cqw">2. 분기 실적</div>
      <div style="width:9cqw;height:0.9cqw;background:${P.accent};margin-top:1.4cqw"></div>
      ${table}
      <div style="font-size:2.2cqw;color:${cap};margin-top:1.2cqw;${bf}">표 1. 2026 상반기 실적 (단위: 억 원)</div>
      ${footer('04', cap)}`;
    case 'cover': return `
      ${ribbon}
      ${hairlines(mixHex(P.coverText, pageBgFor(kind, P), 0.35))}
      <div style="margin:auto 0;text-align:${alignC}">
        ${eyebrow('REPORT · ' + esc(t.category).toUpperCase(), P.coverText)}
        <div style="color:${P.coverText};${tf};${titleTypo(t, 6)}line-height:1.3;margin-top:2cqw;${glow}">${esc(titleSample(t))}</div>
        <div style="color:${P.coverText};${bf};font-size:2.8cqw;opacity:.72;margin-top:2.2cqw">2026 상반기 결산 및 하반기 전략</div>
      </div>
      <div style="text-align:${alignC};color:${P.coverText};${bf};font-size:2.4cqw;opacity:.65;line-height:1.7">
        전략기획팀 · 홍길동<br>2026. 07. 23
      </div>`;
    case 'toc-page': return `
      <div style="color:${P.sectionText};${tf};font-weight:700;font-size:4.4cqw">목차</div>
      <div style="width:8cqw;height:0.8cqw;background:${P.accent};margin-top:1.6cqw"></div>
      <div style="margin-top:3cqw">${tocRows(P.sectionText, ['03', '05', '09', '12'])}</div>
      ${footer('CONTENTS', mixHex(P.sectionText, pageBgFor(kind, P), 0.6))}`;
    case 'section-page': return `
      <div style="margin:auto 0">
        <div style="color:${P.accent};${tf};font-weight:800;font-size:13cqw;line-height:1;${glow}">01</div>
        <div style="color:${P.sectionText};${tf};font-weight:700;font-size:5cqw;margin-top:2cqw">서론</div>
        <div style="width:12cqw;height:0.9cqw;background:${P.accent};margin-top:3cqw"></div>
        <div style="color:${P.sectionText};${bf};font-size:2.6cqw;opacity:.7;margin-top:2.4cqw;line-height:1.6">보고 배경과 목적, 조사 범위를 정리합니다.</div>
      </div>`;
    case 'body-page': return `
      <div style="display:flex;justify-content:space-between;font-size:2.2cqw;color:${cap};${bf};margin-bottom:3cqw;padding-bottom:1.4cqw;border-bottom:1px solid ${P.line}">
        <span>${esc(titleSample(t))}</span><span>2026 상반기</span>
      </div>
      ${qTitle(1, '서론', true)}
      ${para('본 보고서는 2026년 상반기 실적을 분석하고 하반기 전략 방향을 제안합니다. 본문 글씨체와 줄간격 160%가 그대로 적용됩니다.')}
      ${h.code ? codeBlock : callout}
      ${table}
      ${footer('03', cap)}`;
    case 'first-inline': return `
      <div style="color:${P.text};${tf};${titleTypo(t, 5)}line-height:1.25">${esc(titleSample(t))}</div>
      <div style="color:${cap};${bf};font-size:2.6cqw;margin-top:1.2cqw">전략기획팀 홍길동 · 2026. 07. 23</div>
      <div style="height:0.7cqw;background:${P.accent};margin:2.6cqw 0 0.5cqw;width:100%"></div>
      ${para('표지와 목차 없이 제목 아래 바로 본문이 시작되는 밀도 있는 구성입니다. 이번 주 핵심 성과를 요약합니다.')}
      ${bullets(['신규 가입 12% 증가 — 목표 초과 달성', `이슈: 배송 지연 <b style="color:${P.accent}">개선 필요</b>`])}
      ${table}
      ${footer('1 / 2', cap)}`;
    case 'resume': {
      const photoBox = t.photo ? `<div class="pv-photo" style="border-color:${P.line};color:${P.text};${bf}">사진</div>` : '';
      const header = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:3cqw">
        <div>
          <div style="color:${P.text};${tf};font-weight:800;font-size:5.2cqw">홍길동</div>
          <div style="color:${cap};${bf};font-size:2.6cqw;margin-top:1cqw">hong@mail.com · 010-0000-0000 · OO대학교 경영학과</div>
        </div>
        ${photoBox}
      </div>
      <div style="height:1px;background:${P.line};margin:3.4cqw 0"></div>`;
      const a1 = `고객 데이터를 근거로 의사결정하는 문화에 매력을 느껴 지원했습니다. 인턴 기간 동안 <b style="color:${P.accent}">전환율을 18% 개선</b>한 경험이 있습니다.`;
      const a2 = '두괄식 첫 문장으로 결론을 제시하고, 근거가 되는 경험을 이어서 서술합니다. 줄간격 160~170%로 유지합니다.';
      let body;
      if (h.boxed){
        const qBox = (n, s, txt) => `<div style="border:1px solid ${P.line};border-radius:0.8cqw;margin-top:3cqw;overflow:hidden">
          <div style="background:${P.surface};padding:1.6cqw 2.4cqw;border-bottom:1px solid ${P.line};display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:3cqw;font-weight:700;color:${P.text};${tf}">${n}. ${s}</span>
            <span style="font-size:2cqw;color:${cap};${bf}">(1,000자 이내)</span>
          </div>
          <div style="padding:0.4cqw 2.4cqw 2cqw">${para(txt)}</div>
        </div>`;
        body = qBox(1, '지원동기', a1) + qBox(2, '성장과정', a2);
      } else if (h.notion){
        const qN = (emoji, s, txt) => `
          <div style="display:flex;gap:1.6cqw;align-items:center;margin-top:3.6cqw">
            <span style="font-size:3.4cqw">${emoji}</span>
            <span style="font-size:3.4cqw;font-weight:700;color:${P.text};${tf}">${s}</span>
          </div>
          <div style="height:1px;background:${P.line};margin:1.4cqw 0 0.2cqw"></div>
          ${para(txt)}`;
        body = qN('🎯', '지원동기', a1)
          + `<div style="background:${P.surface};border-radius:0.8cqw;padding:1.8cqw 2.2cqw;margin-top:2.4cqw;display:flex;gap:1.8cqw;align-items:flex-start">
              <span style="font-size:3cqw">💡</span>
              <span style="font-size:2.5cqw;line-height:1.6;color:${P.text};${bf}">콜아웃: 핵심 성과는 이렇게 회색 블록으로 강조합니다.</span>
            </div>`
          + qN('🌱', '성장과정', a2);
      } else if (h.cardui){
        const qC = (n, s, txt) => `<div style="background:${P.surface};border-radius:1.2cqw;box-shadow:0 1px 4px rgba(0,0,0,.1);padding:2.2cqw 2.6cqw;margin-top:3cqw">
          <div style="font-size:3cqw;font-weight:700;color:${P.text};${tf}">${n}. ${s}</div>
          <div style="margin-top:-0.4cqw">${para(txt)}</div>
        </div>`;
        body = qC(1, '지원동기', a1) + qC(2, '성장과정', a2);
      } else {
        body = qTitle(1, '지원동기', true) + para(a1) + qTitle(2, '성장과정', false) + para(a2);
      }
      return header + body + footer('1 / 2', cap);
    }
  }
  return '';
}
// 프롬프트 결과물의 "맨 첫 페이지" — 카드 썸네일에 사용
function firstPageKind(t){
  if (t.docType === 'report') return (t.structure || 'cover') === 'cover' ? 'cover' : 'first-inline';
  if (t.docType === 'resume') return 'resume';
  return 'slide-title';
}
function pv(t){
  const P = fullPalette(t);
  const item = (cap, cls, kind) => `<div class="pv-item"><div class="${cls}" style="background:${pageBgFor(kind, P)};${pageDecoStyle(t, kind, P)}">${pageRender(t, kind, P)}</div><span class="pv-cap">${cap}</span></div>`;
  if (t.docType === 'report'){
    if ((t.structure || 'cover') === 'cover'){
      return item('표지', 'pv-page', 'cover') + item('목차', 'pv-page', 'toc-page')
        + item('섹션 간지', 'pv-page', 'section-page') + item('본문', 'pv-page', 'body-page');
    }
    return item('첫 페이지 (표지 없음)', 'pv-page', 'first-inline') + item('본문', 'pv-page', 'body-page');
  }
  if (t.docType === 'resume'){
    return item(t.photo ? '사진 포함' : '사진 없음', 'pv-page', 'resume');
  }
  return item('표지', 'pv-slide', 'slide-title') + item('목차', 'pv-slide', 'slide-toc')
    + item('본문·차트', 'pv-slide', 'slide-body') + item('표', 'pv-slide', 'slide-table');
}
function renderPreview(t){
  ensureFonts([t.fonts.title, t.fonts.body]);
  $('docPreview').innerHTML = pv(t);
}

/* ================= 레퍼런스 파일 (프롬프트와 함께 AI에 첨부용) ================= */
function buildReferenceHTML(t){
  const fontsNeeded = [t.fonts.title, t.fonts.body]
    .filter((f, i, arr) => f && !LOCAL_FONTS.has(f) && arr.indexOf(f) === i)
    .map(f => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(f).replace(/%20/g, '+')}&display=swap">`)
    .join('\n');
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>${esc(t.name)} — 스타일 레퍼런스</title>
${fontsNeeded}
<style>
body{margin:0;padding:40px;background:#EFEFEC;font-family:Pretendard,'Apple SD Gothic Neo',sans-serif;color:#333}
h1{font-size:20px;margin:32px 0 8px}
p.note{color:#777;font-size:13.5px;max-width:1120px;line-height:1.6;margin:0}
.doc-preview{display:flex;flex-direction:column;gap:40px;margin-top:24px}
.pv-item{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.pv-cap{font-size:13px;color:#888;font-weight:600}
.pv-page,.pv-slide{border-radius:6px;box-shadow:0 3px 18px rgba(0,0,0,.2);display:flex;flex-direction:column;overflow:hidden;position:relative;border:1px solid rgba(128,128,128,.2);container-type:inline-size;box-sizing:border-box}
.pv-page{width:794px;aspect-ratio:210/297;padding:7%}
.pv-slide{width:1120px;aspect-ratio:16/10;padding:5% 6%}
.pv-para{font-size:4cqw;line-height:1.65;margin-top:3cqw;opacity:.9;word-break:keep-all}
.pv-slide .pv-para{font-size:3.2cqw}
.pv-table{margin-top:3cqw;font-size:3cqw;line-height:1}
.pv-slide .pv-table{font-size:2.4cqw}
.pv-tr{display:flex}
.pv-tr span{flex:1;padding:1.7cqw 2cqw;text-align:center;white-space:nowrap}
.pv-tr span + span{text-align:right}
.pv-tr.head{font-weight:700;border-radius:2px 2px 0 0}
.pv-tr.body{border-bottom:1px solid;opacity:.9}
.pv-tr.body span:first-child{text-align:left}
.pv-toc-row{display:flex;align-items:flex-end;gap:6px;font-size:3.2cqw;margin-top:3.4cqw}
.pv-slide .pv-toc-row{font-size:2.5cqw;margin-top:2.6cqw}
.pv-dots{flex:1;border-bottom:1px dotted;opacity:.5;margin-bottom:2px}
.pv-photo{width:17cqw;height:22cqw;border:1px solid;border-radius:2px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:3cqw;opacity:.75}
pre.prompt{max-width:1120px;white-space:pre-wrap;background:#fff;border:1px solid #ddd;border-radius:10px;padding:24px;font-size:13px;line-height:1.65;box-sizing:border-box}
</style>
</head>
<body>
<h1>${esc(t.name)} — 스타일 레퍼런스</h1>
<p class="note">아래 페이지들이 목표 결과물의 스타일 기준입니다. 이 파일(또는 캡처 이미지)을 디자인 프롬프트와 함께 AI에 첨부하면 재현 정확도가 올라갑니다.</p>
<div class="doc-preview">${pv(t)}</div>
<h1>디자인 프롬프트</h1>
<pre class="prompt">${esc(generatePrompt(t))}</pre>
</body>
</html>`;
}

/* ================= 상태 ================= */
let currentDoc = 'ppt';
let currentCat = '전체';
let query = '';
let detailBase = null;   // 원본 (불변)
let draft = null;        // 편집본

const $ = id => document.getElementById(id);

/* ================= 렌더링 ================= */
function renderTabs(){
  const el = $('docTabs'); el.innerHTML = '';
  DOC_TYPES.forEach(d => {
    const n = allTemplates(d.key).length;
    const b = document.createElement('button');
    b.className = 'doc-tab' + (currentDoc === d.key ? ' on' : '');
    b.innerHTML = d.label + '<span class="cnt">' + n + '</span>';
    b.onclick = () => { currentDoc = d.key; currentCat = '전체'; renderTabs(); renderChips(); renderGrid(); };
    el.appendChild(b);
  });
}

function renderChips(){
  const el = $('chips'); el.innerHTML = '';
  const list = allTemplates(currentDoc);
  const cats = ['전체', ...new Set(list.map(t => t.category))];
  if (customTemplates.some(t => t.docType === currentDoc)) cats.splice(1, 0, '커스텀');
  cats.forEach(c => {
    const n = c === '전체' ? list.length
      : c === '커스텀' ? list.filter(t => t.custom).length
      : list.filter(t => t.category === c).length;
    const b = document.createElement('button');
    b.className = 'chip' + (currentCat === c ? ' on' : '');
    b.innerHTML = `${esc(c)} <span class="cnt">${n}</span>`;
    b.onclick = () => { currentCat = c; renderChips(); renderGrid(); };
    el.appendChild(b);
  });
}

function filtered(){
  const q = query.trim().toLowerCase();
  return allTemplates(currentDoc).filter(t => {
    const mc = currentCat === '전체' || (currentCat === '커스텀' ? t.custom : t.category === currentCat);
    const ms = !q || t.name.toLowerCase().includes(q) || (t.mood||'').toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
    return mc && ms;
  });
}

function renderGrid(){
  const grid = $('grid'); grid.innerHTML = '';
  grid.className = 'grid' + (currentDoc !== 'ppt' ? ' a4' : '');
  const list = filtered();
  $('empty').hidden = list.length > 0;
  ensureFonts(list.flatMap(t => [t.fonts.title, t.fonts.body]));
  const frag = document.createDocumentFragment();
  list.forEach(t => {
    const P = fullPalette(t);
    const kind = firstPageKind(t);
    const card = document.createElement('button');
    card.className = 'card';
    card.setAttribute('aria-label', t.name + ' 템플릿 열기');
    card.innerHTML = `
      <div class="thumb${t.docType !== 'ppt' ? ' a4' : ''}" style="background:${pageBgFor(kind, P)};${pageDecoStyle(t, kind, P)}">
        ${pageRender(t, kind, P)}
        ${t.custom ? `<div class="t-badge" style="background:${P.accent};color:${P.bg}">커스텀</div>` : ''}
      </div>
      <div class="card-meta">
        <div class="nm">${esc(t.name)}</div>
        <div class="sub"><span>${esc(t.category)} · ${esc(t.fonts.title)}</span>
          <span class="dots">
            <span class="dot" style="background:${P.coverBg}"></span>
            <span class="dot" style="background:${P.bg}"></span>
            <span class="dot" style="background:${P.text}"></span>
            <span class="dot" style="background:${P.accent}"></span>
          </span>
        </div>
      </div>`;
    card.onclick = () => openDetail(t);
    frag.appendChild(card);
  });
  grid.appendChild(frag);
}

function esc(s){ return String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

/* ================= 상세/편집 ================= */
function openDetail(t){
  detailBase = t;
  draft = JSON.parse(JSON.stringify(t));
  $('dName').textContent = t.name;
  $('dCat').textContent = DOC_LABEL[t.docType] + ' · ' + t.category;
  $('saveOverBtn').hidden = !t.custom;
  $('deleteBtn').hidden = !t.custom;
  fillEditor();
  $('detailOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDetail(){ $('detailOverlay').classList.remove('open'); document.body.style.overflow = ''; }

function fillEditor(){
  setColorFields('e', fullPalette(draft));
  $('eFontTitle').value = draft.fonts.title; $('eFontBody').value = draft.fonts.body;
  $('eMood').value = draft.mood || '';
  $('eChars').value = (draft.characteristics || []).join('\n');
  $('eTexture').value = draft.texture || '';
  $('eLayout').value = draft.layoutGuide || '';
  renderDocOptions($('eDocOptions'), draft.docType, draft);
  refreshPrompt();
}
function toPickerHex(v){
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{3}$/.test(v)) return '#' + v.slice(1).split('').map(ch => ch+ch).join('');
  return '#888888';
}

function readEditor(){
  draft.colors = Object.assign({}, draft.colors, readColorFields('e'));
  draft.fonts.title = $('eFontTitle').value.trim() || draft.fonts.title;
  draft.fonts.body = $('eFontBody').value.trim() || draft.fonts.body;
  draft.mood = $('eMood').value.trim();
  draft.characteristics = $('eChars').value.split('\n').map(s => s.trim()).filter(Boolean);
  draft.texture = $('eTexture').value.trim();
  draft.layoutGuide = $('eLayout').value.trim();
  readDocOptions($('eDocOptions'), draft.docType, draft);
}
function refreshPrompt(){
  readEditor();
  $('promptBox').textContent = generatePrompt(draft);
  renderPreview(draft);
  const dirty = JSON.stringify({...draft, custom:undefined}) !== JSON.stringify({...detailBase, custom:undefined});
  $('dDirty').classList.toggle('on', dirty);
}

['eFontTitle','eFontBody','eMood','eChars','eTexture','eLayout'].forEach(id => {
  $(id).addEventListener('input', refreshPrompt);
});
buildColorFields('e', $('eColors'), refreshPrompt);

$('dClose').onclick = closeDetail;
$('detailOverlay').addEventListener('click', e => { if (e.target === $('detailOverlay')) closeDetail(); });
$('eDocOptions').addEventListener('change', refreshPrompt);

/* 같은 색 일괄 변경 모달 */
function closeLinkModal(){ $('linkOverlay').classList.remove('open'); pendingLink = null; }
$('linkAllBtn').onclick = () => {
  if (!pendingLink) return closeLinkModal();
  const { prefix, matching, newVal, onInput } = pendingLink;
  const snap = paletteSnapshots[prefix];
  matching.forEach(([k]) => {
    $(prefix + 'col_' + k).value = newVal;
    $(prefix + 'pick_' + k).value = toPickerHex(newVal);
    snap[k] = newVal;
  });
  const cb = onInput;
  closeLinkModal();
  if (cb) cb();
};
$('linkOneBtn').onclick = closeLinkModal;
$('linkOverlay').addEventListener('click', e => { if (e.target === $('linkOverlay')) closeLinkModal(); });

$('copyBtn').onclick = () => copyText(generatePrompt(draft), '프롬프트를 복사했어요');
$('refDlBtn').onclick = () => {
  readEditor();
  const blob = new Blob([buildReferenceHTML(draft)], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (draft.name || 'template') + '-reference.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(a.href);
  showToast('레퍼런스 HTML 저장 — 프롬프트와 함께 AI에 첨부하세요');
};
$('resetBtn').onclick = () => { draft = JSON.parse(JSON.stringify(detailBase)); fillEditor(); showToast('원본으로 되돌렸어요'); };

$('saveAsBtn').onclick = () => {
  readEditor();
  const name = prompt('새 템플릿 이름을 입력하세요', draft.name + ' (내 버전)');
  if (!name) return;
  const t = JSON.parse(JSON.stringify(draft));
  t.id = 'custom_' + Date.now();
  t.name = name.trim();
  t.custom = true;
  customTemplates.unshift(t);
  saveCustom(customTemplates);
  renderTabs(); renderChips(); renderGrid();
  showToast('「' + t.name + '」 저장 완료 — 원본은 그대로예요');
};

$('saveOverBtn').onclick = () => {
  readEditor();
  const i = customTemplates.findIndex(t => t.id === detailBase.id);
  if (i < 0) return;
  const t = JSON.parse(JSON.stringify(draft));
  customTemplates[i] = t;
  saveCustom(customTemplates);
  detailBase = {...t, custom:true};
  refreshPrompt(); renderGrid();
  showToast('변경사항을 저장했어요');
};

$('deleteBtn').onclick = () => {
  if (!confirm('「' + detailBase.name + '」 템플릿을 삭제할까요?')) return;
  customTemplates = customTemplates.filter(t => t.id !== detailBase.id);
  saveCustom(customTemplates);
  closeDetail(); renderTabs(); renderChips(); renderGrid();
  showToast('삭제했어요');
};

/* ================= 새 템플릿 / 분석 ================= */
$('newBtn').onclick = () => {
  $('nDoc').innerHTML = DOC_TYPES.map(d => `<option value="${d.key}" ${d.key===currentDoc?'selected':''}>${d.label}</option>`).join('');
  renderDocOptions($('nDocOptions'), $('nDoc').value, null);
  if (!$('ncol_bg').value) setColorFields('n', fullPalette({ colors: { bg:'#FFFFFF', text:'#1A1A1A', accent:'#CFD4AE' } }));
  $('newOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
};
$('nDoc').addEventListener('change', () => renderDocOptions($('nDocOptions'), $('nDoc').value, null));
function closeNew(){ $('newOverlay').classList.remove('open'); document.body.style.overflow = ''; }
$('nClose').onclick = closeNew;
$('newOverlay').addEventListener('click', e => { if (e.target === $('newOverlay')) closeNew(); });

buildColorFields('n', $('nColors'), null);

const KNOWN_FONTS = ['Pretendard','Noto Sans KR','Noto Serif KR','Apple SD Gothic Neo','Nanum Gothic','Nanum Myeongjo','Spoqa Han Sans','Black Han Sans','Jua','Gaegu','Inter','Helvetica','Helvetica Neue','Arial','Roboto','Roboto Mono','Lato','Montserrat','Poppins','DM Sans','Georgia','Garamond','Times New Roman','Playfair Display','Cormorant','Cormorant Garamond','Bodoni Moda','Libre Baskerville','Crimson Text','Lora','Merriweather','Futura','Outfit','Space Grotesk','Space Mono','Sora','Quicksand','Nunito','Nunito Sans','Varela Round','SF Pro Display','Fira Code','JetBrains Mono','IBM Plex Mono','Courier New','Courier Prime','Orbitron','Righteous','Press Start 2P','Impact','Bebas Neue','Archivo Black','Abril Fatface','Bangers','Comic Neue','Caveat','Dancing Script','Pacifico','Permanent Marker','Indie Flower','Architects Daughter','Special Elite','Cinzel','Poiret One','Josefin Sans','Plus Jakarta Sans'];

function luminance(hex){
  const h = toPickerHex(hex).slice(1);
  const [r,g,b] = [0,2,4].map(i => parseInt(h.slice(i,i+2),16)/255);
  return 0.2126*r + 0.7152*g + 0.0722*b;
}
function saturation(hex){
  const h = toPickerHex(hex).slice(1);
  const [r,g,b] = [0,2,4].map(i => parseInt(h.slice(i,i+2),16)/255);
  const mx = Math.max(r,g,b), mn = Math.min(r,g,b);
  return mx === 0 ? 0 : (mx-mn)/mx;
}

function heuristicAnalyze(text){
  const out = {};
  // 색상: 등장 순서 + 역할 추정
  const hexes = [...new Set((text.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g) || []).map(h => toPickerHex(h).toUpperCase()))];
  if (hexes.length){
    const sorted = [...hexes].sort((a,b) => luminance(b) - luminance(a));
    const bg = sorted[0];
    const rest = hexes.filter(h => h !== bg);
    let textC = rest.length ? rest.reduce((a,b) => Math.abs(luminance(b)-luminance(bg)) > Math.abs(luminance(a)-luminance(bg)) ? b : a) : (luminance(bg) > .5 ? '#1A1A1A' : '#FFFFFF');
    const rest2 = rest.filter(h => h !== textC);
    let accent = rest2.length ? rest2.reduce((a,b) => saturation(b) > saturation(a) ? b : a) : textC;
    out.colors = {bg, text:textC, accent};
  }
  // 폰트
  const found = KNOWN_FONTS.filter(f => new RegExp(f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(text));
  if (found.length){ out.fonts = {title:found[0], body:found[1] || found[0]}; }
  // 무드 라벨류
  const mood = text.match(/(?:무드|mood)\s*[:&\]]?\s*(?:레퍼런스\]?\s*)?\n?([^\n]{2,60})/i);
  if (mood) out.mood = mood[1].replace(/^[\s:•\-\[\]]+/,'').trim();
  return out;
}

function parseAIJson(text){
  let s = text.trim();
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence) s = fence[1].trim();
  const first = s.indexOf('{'), last = s.lastIndexOf('}');
  if (first < 0 || last < 0) return null;
  try { return JSON.parse(s.slice(first, last+1)); } catch(e){ return null; }
}

function applyToForm(d){
  if (d.name) $('nName').value = d.name;
  if (d.docType && DOC_LABEL[d.docType]){
    $('nDoc').value = d.docType;
    renderDocOptions($('nDocOptions'), d.docType, null);
  }
  if (d.category) $('nCat').value = d.category;
  if (d.colors){
    setColorFields('n', fullPalette({ colors: Object.assign({ bg:'#FFFFFF', text:'#1A1A1A', accent:'#CFD4AE' }, d.colors) }));
  }
  if (d.fonts){
    if (d.fonts.title) $('nFontTitle').value = d.fonts.title;
    if (d.fonts.body) $('nFontBody').value = d.fonts.body;
  }
  if (d.mood) $('nMood').value = d.mood;
  if (Array.isArray(d.characteristics)) $('nChars').value = d.characteristics.join('\n');
  if (d.texture) $('nTexture').value = d.texture;
  if (d.layoutGuide) $('nLayout').value = d.layoutGuide;
}

$('analyzeBtn').onclick = () => {
  const text = $('exampleInput').value;
  if (!text.trim()){ showToast('먼저 예시를 붙여넣어 주세요'); return; }
  const json = parseAIJson(text);
  if (json && (json.colors || json.name || json.fonts)){
    applyToForm(json);
    showToast('AI 분석 결과를 폼에 채웠어요 — 확인 후 저장하세요');
    return;
  }
  const h = heuristicAnalyze(text);
  if (!h.colors && !h.fonts && !h.mood){ showToast('색상 코드나 폰트를 찾지 못했어요 — AI 정밀 분석을 써보세요'); return; }
  applyToForm(h);
  showToast('색상·폰트를 추출했어요 — 나머지는 직접 채우거나 AI 분석을 이용하세요');
};

const ANALYSIS_GUIDE = `이 예시(문서/프롬프트/코드/이미지 등 형식 무관)의 디자인 스타일을 분석해서 문서 디자인 템플릿으로 정리해주세요.

필드 규칙:
- name: 짧은 템플릿 이름 (한국어)
- docType: 용도 추정 — "ppt"(발표자료) | "report"(보고서) | "resume"(자기소개서)
- category: 스타일 카테고리 한 단어 (예: 심플, 모던, 럭셔리, 비즈니스)
- colors: 10색 역할 팔레트, 전부 #RRGGBB 형식 — bg(본문 배경)/text(본문 텍스트)/accent(강조)/accent2(보조 강조)/surface(박스 면)/line(구분선)/coverBg·coverText(표지 배경·글자)/sectionBg·sectionText(섹션 간지 배경·글자). 표지가 본문과 같은 색이면 같은 값을 넣는다
- fonts: 제목 글씨체와 본문 글씨체 이름 (실제 폰트명, 예: Pretendard, Noto Serif KR)
- mood: 무드 & 레퍼런스 한 줄
- characteristics: 디자인 특성 4가지
- texture: 텍스처 설명 또는 "없음"
- layoutGuide: 레이아웃 가이드 한두 문장`;

const ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    docType: { type: 'string', enum: ['ppt', 'report', 'resume'] },
    category: { type: 'string' },
    colors: {
      type: 'object',
      properties: {
        bg: { type: 'string' }, text: { type: 'string' }, accent: { type: 'string' }, accent2: { type: 'string' },
        surface: { type: 'string' }, line: { type: 'string' },
        coverBg: { type: 'string' }, coverText: { type: 'string' },
        sectionBg: { type: 'string' }, sectionText: { type: 'string' }
      },
      required: ['bg', 'text', 'accent', 'accent2', 'surface', 'line', 'coverBg', 'coverText', 'sectionBg', 'sectionText'],
      additionalProperties: false
    },
    fonts: {
      type: 'object',
      properties: { title: { type: 'string' }, body: { type: 'string' } },
      required: ['title', 'body'], additionalProperties: false
    },
    mood: { type: 'string' },
    characteristics: { type: 'array', items: { type: 'string' } },
    texture: { type: 'string' },
    layoutGuide: { type: 'string' }
  },
  required: ['name', 'docType', 'category', 'colors', 'fonts', 'mood', 'characteristics', 'texture', 'layoutGuide'],
  additionalProperties: false
};

$('aiPromptBtn').onclick = () => {
  const example = $('exampleInput').value.trim();
  const p = `${ANALYSIS_GUIDE}

다른 설명 없이 아래 형식의 JSON 하나만 출력하세요.

{
  "name": "...", "docType": "ppt|report|resume", "category": "...",
  "colors": { "bg": "#RRGGBB", "text": "#RRGGBB", "accent": "#RRGGBB", "accent2": "#RRGGBB",
              "surface": "#RRGGBB", "line": "#RRGGBB",
              "coverBg": "#RRGGBB", "coverText": "#RRGGBB",
              "sectionBg": "#RRGGBB", "sectionText": "#RRGGBB" },
  "fonts": { "title": "...", "body": "..." },
  "mood": "...", "characteristics": ["...", "...", "...", "..."],
  "texture": "...", "layoutGuide": "..."
}

[예시]
${example || '(여기에 예시를 붙여넣으세요)'}`;
  copyText(p, 'AI 분석 프롬프트를 복사했어요 — Claude에 붙여넣으세요');
};

/* ================= API 설정 ================= */
const SETTINGS_KEY = 'templateHub_settings_v1';
function loadSettings(){ try{ return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}; }catch(e){ return {}; } }
function saveSettings(s){ try{ localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); }catch(e){} }
let settings = loadSettings();

$('settingsBtn').onclick = () => {
  $('sApiKey').value = settings.apiKey || '';
  $('sModel').value = settings.model || 'claude-opus-4-8';
  $('settingsOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
};
function closeSettings(){ $('settingsOverlay').classList.remove('open'); document.body.style.overflow = ''; }
$('sClose').onclick = closeSettings;
$('settingsOverlay').addEventListener('click', e => { if (e.target === $('settingsOverlay')) closeSettings(); });
$('sSaveBtn').onclick = () => {
  settings = { apiKey: $('sApiKey').value.trim(), model: $('sModel').value };
  saveSettings(settings);
  closeSettings();
  showToast(settings.apiKey ? 'API 설정을 저장했어요' : '모델 설정을 저장했어요 (키 없음)');
};
$('sClearBtn').onclick = () => {
  settings = { model: $('sModel').value };
  saveSettings(settings);
  $('sApiKey').value = '';
  showToast('API 키를 삭제했어요');
};

/* ================= 파일 업로드 ================= */
let attachedFile = null; // {name, blockType:'document'|'image'|'text', mediaType?, data?|text?}

$('filePickBtn').onclick = () => $('exampleFile').click();
$('fileClearBtn').onclick = () => { attachedFile = null; $('exampleFile').value = ''; $('fileChip').hidden = true; };

$('exampleFile').addEventListener('change', () => {
  const f = $('exampleFile').files[0];
  if (!f) return;
  if (f.size > 20 * 1024 * 1024){ showToast('파일이 너무 커요 (20MB 이하)'); return; }
  const ext = f.name.toLowerCase().split('.').pop();
  const IMG_TYPES = { png:'image/png', jpg:'image/jpeg', jpeg:'image/jpeg', webp:'image/webp', gif:'image/gif' };
  const reader = new FileReader();
  if (ext === 'pdf'){
    reader.onload = () => {
      attachedFile = { name:f.name, blockType:'document', mediaType:'application/pdf', data: reader.result.split(',')[1] };
      showFileChip(f.name);
    };
    reader.readAsDataURL(f);
  } else if (IMG_TYPES[ext]){
    reader.onload = () => {
      attachedFile = { name:f.name, blockType:'image', mediaType: IMG_TYPES[ext], data: reader.result.split(',')[1] };
      showFileChip(f.name);
    };
    reader.readAsDataURL(f);
  } else {
    reader.onload = () => {
      attachedFile = { name:f.name, blockType:'text', text: String(reader.result).slice(0, 300000) };
      showFileChip(f.name);
    };
    reader.readAsText(f);
  }
});
function showFileChip(name){ $('fileName').textContent = name; $('fileChip').hidden = false; showToast('파일 첨부됨 — [AI로 분석]을 눌러주세요'); }

/* ================= AI 분석 (Anthropic API) ================= */
$('aiAnalyzeBtn').onclick = async () => {
  if (!settings.apiKey){
    showToast('먼저 ⚙ 설정에서 API 키를 등록해주세요');
    $('settingsBtn').click();
    return;
  }
  const pasted = $('exampleInput').value.trim();
  if (!attachedFile && !pasted){ showToast('파일을 첨부하거나 예시를 붙여넣어 주세요'); return; }

  const content = [];
  if (attachedFile){
    if (attachedFile.blockType === 'document'){
      content.push({ type:'document', source:{ type:'base64', media_type: attachedFile.mediaType, data: attachedFile.data } });
    } else if (attachedFile.blockType === 'image'){
      content.push({ type:'image', source:{ type:'base64', media_type: attachedFile.mediaType, data: attachedFile.data } });
    }
  }
  let instruction = ANALYSIS_GUIDE;
  if (attachedFile && attachedFile.blockType === 'text'){
    instruction += `\n\n[예시 파일: ${attachedFile.name}]\n${attachedFile.text}`;
  }
  if (pasted) instruction += `\n\n[추가 설명/예시]\n${pasted}`;
  content.push({ type:'text', text: instruction });

  const btn = $('aiAnalyzeBtn');
  const orig = btn.textContent;
  btn.classList.add('loading'); btn.textContent = '분석 중…';
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': settings.apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: settings.model || 'claude-opus-4-8',
        max_tokens: 2048,
        output_config: { format: { type: 'json_schema', schema: ANALYSIS_SCHEMA } },
        messages: [{ role: 'user', content }]
      })
    });
    if (!res.ok){
      let msg = 'API 오류 (' + res.status + ')';
      try { const err = await res.json(); if (err.error && err.error.message) msg += ': ' + err.error.message.slice(0, 120); } catch(e){}
      if (res.status === 401) msg = 'API 키가 올바르지 않아요 — ⚙ 설정에서 확인해주세요';
      if (res.status === 429) msg = '요청 한도 초과 — 잠시 후 다시 시도해주세요';
      showToast(msg);
      return;
    }
    const data = await res.json();
    if (data.stop_reason === 'refusal'){ showToast('분석이 거부됐어요 — 다른 예시로 시도해주세요'); return; }
    const textBlock = (data.content || []).find(b => b.type === 'text');
    const parsed = textBlock ? parseAIJson(textBlock.text) : null;
    if (!parsed){ showToast('분석 결과를 해석하지 못했어요 — 다시 시도해주세요'); return; }
    applyToForm(parsed);
    showToast('✦ AI 분석 완료 — 폼을 확인하고 저장하세요');
  } catch (e){
    showToast('네트워크 오류 — 인터넷 연결을 확인하고 다시 시도해주세요');
  } finally {
    btn.classList.remove('loading'); btn.textContent = orig;
  }
};

$('nSaveBtn').onclick = () => {
  const name = $('nName').value.trim();
  if (!name){ showToast('템플릿 이름을 입력해주세요'); $('nName').focus(); return; }
  const t = {
    id:'custom_' + Date.now(),
    docType: $('nDoc').value,
    name,
    category: $('nCat').value.trim() || '커스텀',
    colors: Object.assign({ bg:'#FFFFFF', text:'#1A1A1A', accent:'#CFD4AE' }, readColorFields('n')),
    fonts:{ title:$('nFontTitle').value.trim() || 'Pretendard', body:$('nFontBody').value.trim() || 'Pretendard' },
    mood: $('nMood').value.trim(),
    characteristics: $('nChars').value.split('\n').map(s => s.trim()).filter(Boolean),
    texture: $('nTexture').value.trim() || '없음',
    layoutGuide: $('nLayout').value.trim(),
    custom:true
  };
  readDocOptions($('nDocOptions'), t.docType, t);
  customTemplates.unshift(t);
  saveCustom(customTemplates);
  currentDoc = t.docType; currentCat = '전체';
  closeNew(); renderTabs(); renderChips(); renderGrid();
  showToast('「' + t.name + '」 저장 완료');
};

/* ================= 유틸 ================= */
function copyText(text, msg){
  const done = () => showToast(msg);
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}
function fallbackCopy(text, done){
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand('copy'); done(); }catch(e){ showToast('복사에 실패했어요'); }
  document.body.removeChild(ta);
}
let toastTimer = null;
function showToast(msg){
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

$('searchInput').addEventListener('input', e => { query = e.target.value; renderGrid(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape'){
    if ($('linkOverlay').classList.contains('open')) closeLinkModal();
    else if ($('settingsOverlay').classList.contains('open')) closeSettings();
    else if ($('newOverlay').classList.contains('open')) closeNew();
    else if ($('detailOverlay').classList.contains('open')) closeDetail();
  }
});

$('themeBtn').onclick = () => {
  const root = document.documentElement;
  const cur = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = cur === 'dark' ? 'light' : 'dark';
};

/* datalist */
$('fontList').innerHTML = KNOWN_FONTS.map(f => `<option value="${f}">`).join('');
const ALL_CATS = [...new Set([...PPT_TEMPLATES, ...REPORT_TEMPLATES, ...RESUME_TEMPLATES].map(t => t.category))];
$('catList').innerHTML = ALL_CATS.map(c => `<option value="${esc(c)}">`).join('');

/* 초기 렌더 */
renderTabs(); renderChips(); renderGrid();
/* 모든 템플릿의 글씨체를 미리 로드 (Google Fonts, 미설치 폰트 대비) */
ensureFonts(['ppt', 'report', 'resume'].flatMap(d => allTemplates(d)).flatMap(t => [t.fonts.title, t.fonts.body]));
