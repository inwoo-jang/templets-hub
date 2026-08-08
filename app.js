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
    t.style.sectionBg ? { sectionBg:t.style.sectionBg, sectionText:t.style.sectionText || t.style.text } : {},
    // 카드 면·구분선·보조 강조를 직접 지정할 수 있게 (없으면 fullPalette가 파생시킨다)
    t.style.surface ? { surface:t.style.surface } : {},
    t.style.line ? { line:t.style.line } : {},
    t.style.accent2 ? { accent2:t.style.accent2 } : {}
  ),
  fonts:{title:t.style.font, body:t.style.bodyFont || (SERIF_CATS.has(t.category)?'Noto Serif KR':'Pretendard')},
  ...(t.coverFill ? {coverFill:t.coverFill} : {}),
  mood:t.mood, characteristics:t.characteristics, texture:t.texture, layoutGuide:t.layoutGuide
}));

const REPORT_TEMPLATES = [
  {id:'rp_consult', docType:'report', name:'컨설팅 네이비', category:'비즈니스', calloutStyle:'top',
   // 네이비 + 심플 — 강조색을 원색 블루가 아니라 네이비 그 자체로 두어
   // 표지·목차·본문이 한 컨셉으로 이어지게 한다. 파생 색도 무채색 계열로 고정.
   colors:{bg:'#FFFFFF', text:'#1A1A1A', accent:'#10233F', coverBg:'#FFFFFF', coverText:'#10233F',
           sectionBg:'#F5F7FA', sectionText:'#10233F', surface:'#F2F4F7', line:'#DCE0E6'},
   fonts:{title:'Pretendard', body:'Pretendard'},
   coverFill:{mode:'band', side:'bottom', ratio:24, color:'#10233F', text:'#FFFFFF'},
   mood:'McKinsey·BCG 리포트, 전략 컨설팅', characteristics:['표지: 흰 바탕 + 하단 네이비 밴드','네이비 1색 + 무채색만','핵심 메시지 한 줄 요약','차트 중심 본문'],
   texture:'없음', layoutGuide:'표지-목차-Executive Summary-본문-Appendix 구조. 섹션 제목 위에 대문자 소자 라벨을 얹고 장식은 더하지 않는다. 네이비는 표지 하단 밴드·표 헤더·라벨에만 쓰고 지면을 덮지 않으며, 그 외에는 흰 배경과 무채색 회색만 사용한다. 하단 페이지 번호'},
  {id:'rp_weekly', docType:'report', name:'주간 업무보고', category:'실무', calloutStyle:'bar',
   colors:{bg:'#FFFFFF', text:'#2B2B2B', accent:'#3D7A5C'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'사내 위클리 리포트, 노션 스타일', characteristics:['이번 주 성과 / 다음 주 계획 2단 구조','체크리스트 스타일','간결한 표','진행률 표시'],
   texture:'없음', layoutGuide:'상단 기간·작성자 정보 블록, 항목별 카드형 구분, 이슈사항은 강조색 좌측 바'},
  {id:'rp_gov', docType:'report', name:'공공·행정 보고서', category:'공공', calloutStyle:'label',
   colors:{bg:'#FFFFFF', text:'#222222', accent:'#0F4C81'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'정부 부처 보고서, 공문서', characteristics:['개요-추진배경-세부내용-향후계획 구조','□ ○ - 기호 위계','명조 제목 + 고딕 본문','붙임 문서 표기'],
   texture:'없음', layoutGuide:'중앙 정렬 제목, 본문 들여쓰기 위계 엄격히, 표는 실선 테두리'},
  {id:'rp_research', docType:'report', name:'리서치 리포트', category:'연구', calloutStyle:'quote',
   colors:{bg:'#FFFFFF', text:'#33302B', accent:'#9F1239', coverBg:'#FCFBF7', coverText:'#33302B', sectionBg:'#F4EEE0', sectionText:'#33302B'}, fonts:{title:'Noto Serif KR', body:'Noto Serif KR'},
   mood:'학술 저널, 시장조사 보고서', characteristics:['초록(Abstract) 박스','각주·출처 표기','2단 컬럼 옵션','그래프+해석 세트'],
   texture:'아이보리 종이', layoutGuide:'표지도 본문과 같은 아이보리 배경 — 제목·저자·일자를 중앙 배치하고 위아래 얇은 가로선으로만 구획, 본문은 좁은 행폭으로 가독성 확보'},
  {id:'rp_ir', docType:'report', name:'IR·투자 리포트', category:'비즈니스', calloutStyle:'fill',
   colors:{bg:'#FFFFFF', text:'#101B2E', accent:'#0B7A5C', coverBg:'#F2F7F5', coverText:'#101B2E', sectionBg:'#EBF3EF', sectionText:'#101B2E'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'스타트업 IR, 투자 심사용 인쇄 리포트', characteristics:['흰 배경 + 딥그린 지표 강조','큰 숫자 강조','성장 그래프 중심','투자 하이라이트 3가지'],
   texture:'없음', layoutGuide:'핵심 지표 카드 3분할 — 색 면 대신 얇은 테두리로 구획, 지표 숫자는 가장 크게 강조색으로, 캡션은 회색 소자'},
  {id:'rp_marketing', docType:'report', name:'마케팅 성과 리포트', category:'실무', calloutStyle:'fill',
   colors:{bg:'#FFFFFF', text:'#1F2937', accent:'#E1306C'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'퍼포먼스 마케팅, SNS 결산', characteristics:['KPI 스코어카드','전월 대비 증감 표시 ▲▼','채널별 색상 구분','인사이트 코멘트 박스'],
   texture:'없음', layoutGuide:'상단 요약 지표 4칸, 중단 채널별 차트, 하단 다음 액션 제안'},
  {id:'rp_minimal', docType:'report', name:'미니멀 화이트', category:'심플', calloutStyle:'plainline',
   colors:{bg:'#FFFFFF', text:'#111111', accent:'#9CA3AF'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'애플 문서, 건조하고 정확한 톤', characteristics:['장식 없음','여백으로 위계 표현','얇은 구분선만 사용','흑백 + 회색'],
   texture:'없음', layoutGuide:'좌측 정렬 통일, 제목과 본문 사이 넉넉한 여백, 표도 가로선만'},
  {id:'rp_proposal', docType:'report', name:'제안서·기획서', category:'비즈니스', calloutStyle:'quote',
   colors:{bg:'#FFFFFF', text:'#26221C', accent:'#B45309', coverBg:'#F8F7F4', coverText:'#26221C', sectionBg:'#EFEAE1', sectionText:'#26221C'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'브랜딩 에이전시 제안서', characteristics:['문제제기→솔루션→기대효과 스토리라인','섹션 표지 페이지','키워드 대형 타이포','레퍼런스 이미지 그리드'],
   texture:'미세 종이 질감', layoutGuide:'섹션마다 강조색 대형 넘버, 본문은 2단 그리드, 인용구는 들여쓰기+세리프'},
  {id:'rp_esg', docType:'report', name:'ESG·지속가능 보고서', category:'공공', calloutStyle:'icon',
   colors:{bg:'#FFFFFF', text:'#26362B', accent:'#3E7C4F', coverBg:'#F4F8F2', coverText:'#26362B', sectionBg:'#E7F0E4', sectionText:'#26362B'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'기업 지속가능경영 보고서', characteristics:['그린 톤 인포그래픽','목표 대비 달성률','아이콘 + 수치 조합','자연 사진 활용'],
   texture:'재생지 느낌', layoutGuide:'섹션 제목 아래 얇은 선을 짧게 긋는다. 표지는 밝은 재생지 톤 배경에 강조색 그린 가로 밴드 1개 + 하단 자연 이미지 띠, 본문 지표는 원형 게이지로 시각화'},
  {id:'rp_tech', docType:'report', name:'테크 스펙 문서', category:'테크', calloutStyle:'box',
   colors:{bg:'#FFFFFF', text:'#1F2328', accent:'#0B5FCC', surface:'#F4F6F8', line:'#D7DDE4'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'개발 문서, API 스펙, 기술 백서', characteristics:['코드 블록만 연회색 박스로 구분','모노스페이스 수치','다이어그램 중심','버전·변경이력 표'],
   texture:'없음', layoutGuide:'섹션 제목 위에 대문자 소자 라벨을 얹는다. 좌측 목차 사이드바 느낌, 페이지 전체는 흰 배경 유지하고 코드·명령어만 연회색 박스에 모노스페이스로 구분'},
  /* 아래 4종 — "AI가 만든 템플릿" 티를 벗기려고 넣은 개성 서식.
     제목 표기(titleStyleOf)·본문 지면(bodyStyle)·종이 톤을 서로 다르게 잡았다. */
  {id:'rp_kraft', docType:'report', name:'크라프트', category:'개성', calloutStyle:'top', bodyStyle:'default',
   colors:{bg:'#FFFFFF', text:'#2E2822', accent:'#8A6A3E', surface:'#F0E9D9', line:'#DED4BF'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   coverFill:{mode:'band', side:'top', ratio:30, color:'#2E2822', text:'#F8F4EA'},
   mood:'재생지 인쇄물, 활판 느낌의 조사 보고서', characteristics:['재생지 톤 배경','굵은 선과 얇은 선을 겹쳐 사용','제목 아래 얇은 선으로 위계','표는 가로선만'],
   texture:'미세 종이 질감', layoutGuide:'표지는 상단 30%만 진한 먹색 밴드로 채우고 나머지는 재생지 톤으로 비운다. 본문 제목은 아래에 얇은 선을 짧게 그어 위계를 만들고, 굵은 선(2pt)과 얇은 선(0.5pt)을 겹쳐 구획한다'},
  {id:'rp_journal', docType:'report', name:'저널', category:'개성', calloutStyle:'quote', bodyStyle:'twocol',
   colors:{bg:'#FFFFFF', text:'#1C1C1C', accent:'#7A1F2B', surface:'#F4F1F1', line:'#DCD8D8'}, fonts:{title:'Noto Serif KR', body:'Noto Serif KR'},
   mood:'학술 저널 지면, 초록과 각주가 있는 논문', characteristics:['본문 2단 컬럼','첫 문단 드롭캡','명조 제목 아래 얇은 선','각주·출처 표기'],
   texture:'없음', layoutGuide:'본문을 2단 컬럼으로 조판하고 첫 문단은 드롭캡(본문 3배, 3줄 높이)으로 시작한다. 제목은 명조로 쓰고 아래에 강조색 얇은 선을 제목 폭 1/3만큼만 긋는다. 각 컬럼 행폭은 35~40자로 좁게 유지'},
  {id:'rp_margin', docType:'report', name:'마지널', category:'개성', calloutStyle:'plainline', bodyStyle:'marginal',
   colors:{bg:'#FFFFFF', text:'#1F1D19', accent:'#3F5B4A', surface:'#F1F4F0', line:'#DEDCD5'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'리서치 노트·전시 도록의 측주 지면', characteristics:['좌측 26%를 측주로 비움','섹션 라벨을 대문자 소자로','본문은 좁은 행폭','장식 없이 여백으로 위계'],
   texture:'없음', layoutGuide:'본문 지면을 좌측 26% 측주 / 우측 74% 본문으로 나누고 사이에 얇은 세로선 1개. 측주에는 대문자 소자 섹션 라벨과 짧은 주석만 우측 정렬로 넣는다. 제목은 장식 없이 크기와 여백으로만 위계를 만든다'},
  {id:'rp_grid', docType:'report', name:'그리드', category:'개성', calloutStyle:'top', bodyStyle:'marginal',
   colors:{bg:'#FFFFFF', text:'#111111', accent:'#D64000', surface:'#F2F2F2', line:'#D8D8D8'}, fonts:{title:'Helvetica Neue', body:'Pretendard'},
   coverFill:{mode:'band', side:'left', ratio:22, color:'#D64000', text:'#FFFFFF'},
   mood:'스위스 국제 양식, 비대칭 그리드', characteristics:['대문자 소자 라벨 + 넓은 자간','비대칭 좌측 컬럼','원색 강조 1색만','격자 정렬 엄격'],
   texture:'없음', layoutGuide:'표지는 좌측 22%만 강조색 세로 밴드로 채우고 제목은 흰 영역에 좌측 정렬. 본문은 측주형 비대칭 그리드로 잡고, 섹션 라벨은 대문자 자간 0.3em 소자로. 강조색은 밴드와 라벨에만 쓴다'},
  {id:'rp_roman', docType:'report', name:'로만', category:'개성', calloutStyle:'label', bodyStyle:'default',
   colors:{bg:'#FFFFFF', text:'#1E1C19', accent:'#1F3A5F', surface:'#F2F4F7', line:'#D8DCE2'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   coverFill:{mode:'band', side:'top', ratio:26, color:'#1F3A5F', text:'#FFFFFF'},
   mood:'정책 백서·연구 용역 보고서, 격식 있는 공식 문서', characteristics:['대제목에 로마 숫자 I. II. III.','명조 제목 + 고딕 본문','위계 4단(로마→아라비아→한글→불릿)','표는 실선 테두리'],
   texture:'없음', layoutGuide:'대제목은 로마 숫자(I. II. III. IV.)로 번호를 매기고 번호만 강조색으로 쓴다. 하위 위계는 아라비아 숫자 → 한글 기호(가. 나.) → 불릿 순으로 내려간다. 표지는 상단 26%만 강조색 밴드로 채우고 제목은 흰 영역 중앙에. 본문은 명조 제목 + 고딕 본문, 표는 실선 테두리로 격식을 유지'},
  /* 아래 2종 — 실제 문서 파일에서 서식을 추출해 옮긴 것.
     워드: 실제 .docx 내부 스펙(Noto Sans KR / 26·14·12·9pt / 1.→(1) 위계 / 전 셀 실선 표)
     개조식: 한글 공문서 관행(□ ○ - 기호 위계, 명사형 종결, 괘선 표, 붙임 표기) */
  {id:'rp_word', docType:'report', name:'워드', category:'실무', calloutStyle:'box', bodyStyle:'wordish', tableStyle:'ruled',
   colors:{bg:'#FFFFFF', text:'#1A1A1A', accent:'#2B579A', surface:'#F2F2F2', line:'#BFBFBF'}, fonts:{title:'Noto Sans KR', body:'Noto Sans KR'},
   mood:'워드로 작성한 과제·업무 보고서', characteristics:['제목 26pt + 부제·작성자 메타 줄','섹션 제목 14pt, 본문 12pt','위계는 1. 다음 (1)','표는 전 셀 실선 + 회색 헤더'],
   texture:'없음', layoutGuide:'문서 제목을 좌측 정렬 26pt로 크게 쓰고 바로 아래 부제와 작성자·작성일자를 작은 글씨로 붙인다. 섹션 제목은 14pt 볼드, 본문은 12pt 서술형(~합니다) 종결. 번호 위계는 1. → (1) 두 단계만 쓰고, 표는 모든 셀에 실선 테두리와 회색 헤더 음영을 넣는다'},
  {id:'rp_gaejo', docType:'report', name:'개조식', category:'공공', calloutStyle:'box', bodyStyle:'outline', tableStyle:'ruled',
   colors:{bg:'#FFFFFF', text:'#111111', accent:'#1F3A5F', surface:'#F0F0F0', line:'#9A9A9A'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'한글로 작성한 관공서 보고서·공문', characteristics:['□ ○ - 기호 위계','명사형 종결(~함, ~필요)','핵심 요약은 테두리 글상자','하단 붙임 표기'],
   texture:'없음', layoutGuide:'기호 위계를 □ → ○ → - 순으로 쓰고 단계마다 들여쓰기한다. 문장은 명사형으로 종결(~함, ~임, ~필요)하고 서술형을 섞지 않는다. 핵심 요약은 실선 테두리 글상자로 감싸고, 표는 모든 셀에 실선을 넣는다. 마지막에 「붙임」 표기'},
  /* 아래 3종 — Downloads의 실제 워드 보고서 견본에서 서식을 그대로 옮긴 것.
     표지가 없는 1~2장 문서라 structure는 inline 고정. */
  {id:'rp_mint', docType:'report', name:'민트', category:'실무', calloutStyle:'plainline', bodyStyle:'dashed', structure:'inline',
   colors:{bg:'#FFFFFF', text:'#2B2B2B', accent:'#8FBFB4', surface:'#F2F7F6', line:'#DCE5E3'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'워드 프로젝트 현황 보고서', characteristics:['중앙 정렬 제목','라벨: 값 인라인 표기','섹션 라벨 아래 점선 구분선','서술형 문단, 넉넉한 간격'],
   texture:'없음', layoutGuide:'제목은 중앙 정렬 볼드. 상단에 「라벨: 값」 형식으로 정보를 한 줄씩 적고, 각 섹션은 「라벨:」 아래에 강조색 점선(dashed) 구분선을 긋고 그 아래 서술형 문단을 놓는다. 문단 사이는 넉넉히 띄우고 장식은 점선 외에 쓰지 않는다'},
  {id:'rp_azure', docType:'report', name:'애저', category:'실무', calloutStyle:'fill', bodyStyle:'centered', structure:'inline',
   colors:{bg:'#FFFFFF', text:'#333333', accent:'#3A7EBF', surface:'#F0F5FA', line:'#C9C9C9'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'워드 일일 업무 보고서', characteristics:['파란 대형 제목 중앙 정렬','제목 아래 얇은 선 + 메타 한 줄','섹션 제목도 중앙 정렬 파랑','번호 목록 + 하위 · 불릿'],
   texture:'없음', layoutGuide:'제목을 강조색 파랑 대형 볼드로 중앙 정렬하고 아래 얇은 가로선을 긋는다. 그 아래 「일자 / 작성자 / 부서」를 한 줄에 중앙 정렬(라벨은 회색 볼드, 값은 파랑). 섹션 제목도 중앙 정렬 파랑. 본문은 1. 2. 번호 목록으로 항목 사이를 넉넉히 띄우고, 하위는 · 불릿으로 들여쓴다'},
  {id:'rp_classic', docType:'report', name:'클래식', category:'실무', calloutStyle:'label', bodyStyle:'labelcol', structure:'inline',
   colors:{bg:'#FFFFFF', text:'#1A1A1A', accent:'#5A5A5A', surface:'#F4F4F4', line:'#C4C4C4'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'워드 인사 평가서·검토 보고서, 격식 있는 서식', characteristics:['스몰캡스 세리프 제목','섹션 헤더 상하 실선','라벨/값 2열 (라벨은 이탤릭 세리프)','하단 서명·일자란'],
   texture:'없음', layoutGuide:'제목은 세리프 스몰캡스(font-variant:small-caps)로 좌측 정렬. 섹션 헤더는 대문자로 쓰고 위아래에 실선을 둘러 띠처럼 만든다. 본문은 라벨/값 2열로 — 라벨은 이탤릭 세리프 볼드 30% 폭, 값은 고딕. 하단에 작성자·일자 서명란을 실선 위에 나란히 배치'},
  /* 아래 4종 — 첨부해 준 실제 문서 견본(Canva 계열)의 서식을 옮긴 것 */
  {id:'rp_process', docType:'report', name:'딥네이비', category:'실무', calloutStyle:'icon', bodyStyle:'default', tableStyle:'ruled',
   colors:{bg:'#FFFFFF', text:'#1F2933', accent:'#0F3060', surface:'#E9ECF1', line:'#C9D0DA'}, fonts:{title:'Pretendard', body:'Pretendard'},
   coverFill:{mode:'band', side:'top', ratio:26, color:'#E9ECF1', text:'#0F3060'},
   mood:'프로세스 문서·업무 매뉴얼, 정돈된 사내 문서', characteristics:['상단 연회색 블록에 대문자 제목','섹션 제목 우측에 원형 아이콘','표는 네이비 헤더 + 회색 줄무늬','작성자·최종수정일 메타 줄'],
   texture:'없음', layoutGuide:'상단 26%를 연회색 블록으로 두고 그 안에 로고 배지와 대문자 제목을 중앙 배치, 제목 아래 강조색 가로선. 섹션 제목은 강조색으로 쓰고 우측 끝에 원형 아이콘을 두며 제목 아래 얇은 선을 긋는다. 표는 네이비 헤더 + 흰 글자, 본문 행은 연회색 줄무늬'},
  {id:'rp_forest', docType:'report', name:'포레스트', category:'개성', calloutStyle:'icon', bodyStyle:'default',
   colors:{bg:'#FFFFFF', text:'#1F2A24', accent:'#1E3A2F', surface:'#DDE6E0', line:'#CBD6CE'}, fonts:{title:'Noto Serif KR', body:'Pretendard'},
   coverFill:{mode:'band', side:'top', ratio:30, color:'#1E3A2F', text:'#FFFFFF'},
   mood:'계약서·약관 문서, 격식 있는 법무 서식', characteristics:['상단 딥그린 밴드 + 대형 세리프 제목','안내문은 아이콘 + 연한 박스','핵심 용어는 형광펜 하이라이트','조항 번호는 이탤릭 세리프'],
   texture:'없음', layoutGuide:'표지 상단 30%를 딥그린으로 채우고 대형 세리프 제목을 흰 글자로 넣는다. 조항 제목은 「1. 정의」 형식의 이탤릭 세리프. 설명 안내문은 좌측 아이콘 + 연한 그린그레이 박스로, 정의되는 핵심 용어는 연한 노란 형광펜 배경으로 강조한다'},
  {id:'rp_pastel', docType:'report', name:'파스텔', category:'실무', calloutStyle:'label', bodyStyle:'default', tableStyle:'ruled',
   colors:{bg:'#FFFFFF', text:'#2B2B2B', accent:'#3F3F3F', surface:'#EFEFEA', line:'#C9C9C9'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'전략 기획서·워크북, 항목별 색으로 구분한 문서', characteristics:['좌측 라벨 셀마다 다른 파스텔 색','전 셀 실선 표 서식','항목명은 볼드 중앙 정렬','내용은 불릿으로 나열'],
   texture:'없음', layoutGuide:'문서 전체를 좌측 라벨 / 우측 내용 2열 표로 구성한다. 좌측 라벨 셀은 항목마다 다른 파스텔 색(연초록·연노랑·연분홍·연파랑·연회색)을 순환 적용하고 글자는 검정 볼드 중앙 정렬. 우측 내용 셀은 흰 배경에 불릿으로 나열하며 표 전체에 실선 테두리를 넣는다'},
  {id:'rp_memo', docType:'report', name:'메모', category:'실무', calloutStyle:'label', bodyStyle:'default', structure:'inline',
   colors:{bg:'#FFFFFF', text:'#1A1A1A', accent:'#1B3FD1', surface:'#FCE7F1', line:'#E8C9DA'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'사내 공지·메모, 밝고 친근한 기업 톤', characteristics:['상단 컬러 배너에 대형 제목','수신·발신·제목 라벨 표','라벨 셀은 연분홍 배경','본문은 불릿 공지 형식'],
   texture:'없음', layoutGuide:'최상단에 강조색 배너를 가로로 두고 그 안에 대형 제목을 넣는다. 그 아래 「일자 / 수신 / 발신 / 제목」 4행 라벨 표를 두되 라벨 셀만 연분홍 배경으로 칠하고 값 셀은 흰 배경에 아래 얇은 선만. 본문은 인사말 → 불릿 공지 → 맺음말 순서로 서술한다'},
  /* 아래 3종 — 첨부 견본 2차분(서신·린캔버스·마케팅 전략)의 서식을 옮긴 것.
     기존 보고서가 네이비·그레이에 몰려 있어 색을 밝은 쪽으로 벌렸다. */
  {id:'rp_letter', docType:'report', name:'레터', category:'실무', calloutStyle:'plainline', bodyStyle:'letter', structure:'inline',
   colors:{bg:'#FFFFFF', text:'#2B2F36', accent:'#5B84B1', surface:'#EEF3F8', line:'#D5DEE7'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'공식 서신·통지문, 격식 있는 대외 문서', characteristics:['좌상단 세리프 이탤릭 발신인','우상단 자간 넓힌 문서명','수신 블록 / 우측 일자','하단 3분할 연락처 줄'],
   texture:'없음', layoutGuide:'좌상단에 발신인 이름을 세리프 이탤릭 대형으로, 같은 줄 우측 끝에 문서명을 자간 0.24em 대문자로 놓고 그 아래 얇은 강조색 가로선을 긋는다. 아래에 수신처(세리프 이탤릭 볼드)와 우측 정렬 일자를 나란히 두고, 본문은 인사말 → 서술형 문단 3개 → 맺음말 → 서명 순으로 이어간다. 문단 행폭은 92% 이내로 좁게 유지하고, 지면 맨 아래는 부서·작성자·일자를 3분할해 각 칸 위에 얇은 선을 긋는다'},
  {id:'rp_rose', docType:'report', name:'로즈', category:'개성', calloutStyle:'quote', bodyStyle:'twocol',
   colors:{bg:'#FFFFFF', text:'#2E2126', accent:'#A85277', surface:'#FAEEF3', line:'#E7D3DC', sectionBg:'#FAEEF3', sectionText:'#7C3554'}, fonts:{title:'Noto Serif KR', body:'Pretendard'},
   coverFill:{mode:'band', side:'top', ratio:28, color:'#A85277', text:'#FDF6F0'},
   mood:'워크북·캔버스형 기획 문서, 부드러운 브랜드 톤', characteristics:['상단 로즈 밴드 + 대형 세리프 제목','섹션 제목은 세리프 이탤릭','제목 아래 얇은 선으로 구획','본문 2단 + 드롭캡'],
   texture:'없음', layoutGuide:'표지 상단 28%를 로즈 밴드로 채우고 제목은 세리프로 크게, 두 번째 줄은 이탤릭에 반투명으로 겹쳐 쓴다. 섹션 제목은 세리프 이탤릭으로 쓰고 바로 아래 얇은 선을 그어 구획하며, 본문은 2단 컬럼에 첫 문단 드롭캡으로 시작한다. 로즈는 밴드·제목·드롭캡에만 쓰고 본문 글자는 검정을 유지'},
  {id:'rp_amber', docType:'report', name:'앰버', category:'비즈니스', calloutStyle:'icon', bodyStyle:'default', tableStyle:'ruled',
   colors:{bg:'#FFFFFF', text:'#2B2620', accent:'#D97B22', surface:'#FDF2E4', line:'#E6D8C4', coverBg:'#FDF8F0', coverText:'#2B2620', sectionBg:'#FDF2E4', sectionText:'#8A4E12'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'마케팅 전략 문서, 밝은 크림 톤 기업 자료', characteristics:['크림 표지에 2색 대형 제목','대문자 소자 라벨 + 넓은 자간','항목별 파스텔 셀로 구분한 표','원형 차트 + 캡션 세트'],
   texture:'없음', layoutGuide:'표지는 크림 배경에 제목을 두 단어로 끊어 앞은 검정, 뒤는 앰버로 쓴다. 섹션 제목 위에는 대문자 소자 라벨을 자간 0.3em으로 얹는다. 표는 좌측 항목 열에만 연한 파스텔 색을 항목마다 바꿔 칠하고 나머지 셀은 흰 배경 + 실선 테두리. 지표는 원형 차트로 그리고 아래에 회색 소자 캡션을 붙인다'},
];


/* ================= 이력서 (A4) =================
   서식은 실제 사용 중인 이력서 양식을 따른다 — 제목 → 사진+인적사항 → 좌측 항목명/우측 내용 2단 →
   섹션 사이 얇은 가로 구분선 → 업무 스킬은 막대 게이지.
   템플릿 이름은 색으로만 부르고, 색 자체는 2026년 실제 지원한 기업의 브랜드 컬러에서 가져왔다. */
const CV_TEMPLATES = [
  {id:'cv_mono', docType:'cv', name:'모노 블랙', category:'기본', calloutStyle:'plainline',
   colors:{bg:'#FFFFFF', text:'#1A1A1A', accent:'#1A1A1A', surface:'#F4F4F5', line:'#D4D4D8'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'격식 있는 표준 이력서, 인사담당자 친화', characteristics:['제목 「이력서」 중앙 배치','좌측 항목명 + 우측 내용 2단','흑백 + 회색 보조만','업무 스킬 막대 게이지'],
   texture:'없음', layoutGuide:'상단 제목 아래 굵은 가로선, 좌측 증명사진과 우측 인적사항을 한 블록으로, 항목명은 좌측 열에 볼드로 고정하고 내용은 우측 열에 정렬, 섹션 사이는 얇은 가로선으로만 구분'},
  {id:'cv_yellow', docType:'cv', name:'옐로우', category:'테크', calloutStyle:'fill',
   colors:{bg:'#FFFFFF', text:'#191919', accent:'#FEE500', surface:'#FFFBE5', line:'#E4E4E7'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'IT 플랫폼 기업, 밝고 명확한 톤', characteristics:['항목명에 옐로우 배경 라벨','산세리프 통일','넉넉한 행간','스킬 게이지 옐로우'],
   texture:'없음', layoutGuide:'항목명을 옐로우 배경 라벨로 처리하고 글자는 검정으로, 강조색이 밝으므로 글자색은 항상 검정 유지, 구분선은 아주 얇게'},
  {id:'cv_blue', docType:'cv', name:'블루', category:'금융', calloutStyle:'bar',
   colors:{bg:'#FFFFFF', text:'#191F28', accent:'#3182F6', surface:'#F2F7FF', line:'#E5E8EB'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'핀테크, 간결하고 신뢰감 있는 톤', characteristics:['항목명 좌측 정렬 + 강조색 세로 바','숫자 성과 볼드','여백 중심','스킬 게이지 블루'],
   texture:'없음', layoutGuide:'항목명 왼쪽에 강조색 세로 바 3pt, 인적사항은 라벨/값 2열 정렬, 경력의 기간은 우측 정렬로 흘려 맞춘다'},
  {id:'cv_cobalt', docType:'cv', name:'코발트', category:'금융', calloutStyle:'top',
   colors:{bg:'#FFFFFF', text:'#1B2A41', accent:'#0046FF', surface:'#EEF3FF', line:'#DDE2EA'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'증권·캐피탈, 보수적이고 단정한 톤', characteristics:['명조 제목 + 고딕 본문','항목명 위 얇은 강조선','과장 없는 여백','표는 가로선만'],
   texture:'없음', layoutGuide:'제목은 명조로 중앙 배치, 각 섹션 항목명 위에 강조색 얇은 선을 얹어 위계를 만들고 본문은 고딕으로 정렬'},
  {id:'cv_silver', docType:'cv', name:'실버', category:'제조', calloutStyle:'fill',
   colors:{bg:'#FFFFFF', text:'#002C5F', accent:'#002C5F', surface:'#EEF1F4', line:'#C9D1D9'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'제조·모빌리티 대기업, 정돈된 기술 문서 톤', characteristics:['네이비 + 실버 그레이 2색','항목명 실버 배경 띠','정렬 엄격','스킬 게이지 네이비'],
   texture:'없음', layoutGuide:'항목명을 실버 그레이 배경 띠로 감싸고 내용은 흰 배경에, 네이비는 제목·항목명·게이지에만 써서 면적을 절제한다'},
  {id:'cv_crimson', docType:'cv', name:'크림슨', category:'테크', calloutStyle:'box',
   colors:{bg:'#FFFFFF', text:'#1F1F1F', accent:'#A50034', surface:'#FBF0F3', line:'#E3E3E3'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'SI·IT 서비스 기업, 선명하고 절제된 톤', characteristics:['크림슨 포인트 1색만','항목명 크림슨 볼드','얇은 구분선','핵심 수치 크림슨 강조'],
   texture:'없음', layoutGuide:'강조색은 항목명과 핵심 수치에만 쓰고 면으로 채우지 않는다, 구분선은 회색으로 유지'},
  /* 아래 4종은 Desktop/자기계발/템플릿/이력서템플릿 의 서식을 각각 유형화한 것 */
  {id:'cv_ink', docType:'cv', name:'잉크', category:'서식', calloutStyle:'label', layout:'form',
   colors:{bg:'#FFFFFF', text:'#111111', accent:'#111111', surface:'#F2F2F2', line:'#D9D9D9'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'공식 제출용 표준 서식, 관공서·공채', characteristics:['「이력서」 회색 + 이름 검정 좌상단','우상단 증명사진','항목명 / 라벨 / 값 3열 표','하단 사실확인 문구'],
   texture:'없음', layoutGuide:'좌상단에 「이력서」를 연회색 라이트체로, 그 아래 이름을 검정 대형 볼드로 겹쳐 배치하고 우상단에 증명사진. 각 섹션은 좌측 항목명 + 우측 표(라벨/값), 표의 각 행은 얇은 가로선으로만 구분하고 섹션 상단은 굵은 선. 맨 아래 굵은 선 위에 사실확인 문구를 우측 정렬'},
  {id:'cv_gray', docType:'cv', name:'그레이', category:'2단', calloutStyle:'plainline', layout:'sidebar',
   colors:{bg:'#FFFFFF', text:'#3A3A3A', accent:'#6B7280', surface:'#EDEEF0', line:'#DCDEE2'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'영문 이력서, 디자이너·개발자 지원용', characteristics:['상단 회색 헤더에 원형 사진 + 대형 이름','좌측 좁은 컬럼 / 우측 넓은 컬럼','영문 대문자 섹션명 자간 넓게','컬럼 사이 세로 구분선'],
   texture:'없음', layoutGuide:'상단에 회색 배경 헤더 블록을 풀블리드로 두고 원형 증명사진과 이름·직무를 나란히. 본문은 좌측 34% (CONTACT·SKILLS·LANGUAGE) / 우측 66% (PROFILE·EXPERIENCE·EDUCATION) 2단으로 나누고 사이에 세로 구분선. 섹션명은 영문 대문자 + 자간 0.22em'},
  {id:'cv_ash', docType:'cv', name:'애쉬', category:'2단', calloutStyle:'fill', layout:'headerblock',
   colors:{bg:'#FFFFFF', text:'#2B2B2B', accent:'#8A8A8A', surface:'#E8E8E8', line:'#DDDDDD'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'신입 지원, 단정하고 여백 있는 톤', characteristics:['상단 회색 블록에 태그라인 + 「OOO 입니다」','우측 사각 증명사진','영문 대문자 섹션명 + 3열 중앙정렬 표','행 사이 얇은 선'],
   texture:'없음', layoutGuide:'상단 회색 블록에 한 줄 태그라인 → 이름(대형 볼드) + 「입니다」(가는 글씨) → 라벨/값 정보를 배치하고 우측에 사각 증명사진. 본문은 좌측에 영문 대문자 섹션명, 우측에 3열 중앙정렬 표(기관 / 내용 / 기간)'},
  {id:'cv_beige', docType:'cv', name:'베이지', category:'서식', calloutStyle:'top', layout:'elegant',
   colors:{bg:'#FFFFFF', text:'#3B322C', accent:'#A89078', surface:'#E9E1D9', line:'#DED5CB'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'차분하고 우아한 톤, 디자인·기획 직군', characteristics:['상단 베이지 띠에 세리프 「이력서」','원형 사진이 띠에 걸치게','섹션마다 굵은 상단선 + 3열 표','하단 2단 분할(언어·자격증)'],
   texture:'없음', layoutGuide:'상단 베이지 띠에 세리프로 「이력서」를 크게, 원형 증명사진을 띠 경계에 걸치게 우측 배치. 각 섹션은 제목 아래 강조색 굵은 상단선 + 3열 표. 마지막은 언어 능력 / 자격증 2단 분할'},
  /* 아래 3종 — "AI가 만든 템플릿" 티를 벗기려고 넣은 개성 서식.
     대칭·균등 카드 대신 비대칭 여백, 굵기 다른 규칙선, 점선 리더, 괘선 서식을 쓴다. */
  {id:'cv_editorial', docType:'cv', name:'에디토리얼', category:'개성', calloutStyle:'plainline', layout:'editorial', photo:false,
   colors:{bg:'#FDFCFA', text:'#1A1815', accent:'#8C2F1F', surface:'#F4F1EA', line:'#DCD7CC'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'문예지·전시 도록의 지면, 편집 디자인', characteristics:['좌측 30%를 비운 비대칭 지면','항목명을 우측 정렬 측주로','대형 세리프 이름','좁은 행폭으로 가독성'],
   texture:'없음', layoutGuide:'좌측 30%를 측주 영역으로 비우고 우측 70%에만 본문을 앉힌다. 두 영역 사이에 얇은 세로선 1개. 이름은 세리프로 지면을 압도할 만큼 크게, 그 아래 굵은 선과 얇은 선을 겹쳐 긋는다. 항목명은 측주에 대문자 소자로 우측 정렬'},
  {id:'cv_press', docType:'cv', name:'활판', category:'개성', calloutStyle:'box', layout:'letterpress',
   colors:{bg:'#F7F3EA', text:'#2A2620', accent:'#7A6A4A', surface:'#EFE9DC', line:'#D9D1BF'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'활판 인쇄물, 오래된 증서', characteristics:['굵기 다른 규칙선을 겹쳐 사용','항목을 점선 리더로 연결','대문자 자간 넓은 섹션명','하단 날인 자리'],
   texture:'미세 종이 질감', layoutGuide:'제목은 굵은 선과 얇은 선 사이에 자간을 크게 벌려 중앙 배치. 각 항목은 좌측 내용과 우측 연도를 점선 리더(······)로 연결한다. 섹션명은 좌우 짧은 선으로 감싸고 자간을 넓힌다. 하단 우측에 날인 자리(점선 원)'},
  {id:'cv_type', docType:'cv', name:'타이프', category:'개성', calloutStyle:'label', layout:'typewriter',
   colors:{bg:'#FBFAF7', text:'#24211C', accent:'#4A4A4A', surface:'#F0EEE9', line:'#B8B4AC'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'관공서 괘선 서식, 타이프라이터 서류', characteristics:['모든 칸에 실선 괘선','모노스페이스 전면 사용','섹션명은 검정 띠에 흰 글자','하단 날짜·서명란'],
   texture:'없음', layoutGuide:'전체를 모노스페이스로 조판하고 인적사항·학력·경력을 실선 괘선 표로 구획한다. 라벨 칸은 연회색 배경, 섹션명은 검정 배경 띠에 흰 글자. 하단에 사실확인 문구와 날짜, 서명란 밑줄'},
  {id:'cv_olive', docType:'cv', name:'올리브', category:'개성', calloutStyle:'top', layout:'elegant',
   colors:{bg:'#FFFFFF', text:'#2E3327', accent:'#6E7A4F', surface:'#EBEEE2', line:'#DCE0D0'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'차분하고 단정한 톤, 브랜드·콘텐츠 직군', characteristics:['상단 올리브 띠에 세리프 「이력서」','원형 사진이 띠에 걸치게','섹션마다 강조색 굵은 상단선','하단 2단 분할(언어·자격증)'],
   texture:'없음', layoutGuide:'상단 올리브 띠에 세리프로 「이력서」를 크게, 원형 증명사진을 띠 경계에 걸치게 우측 배치. 각 섹션은 제목 아래 강조색 굵은 상단선 + 3열 표. 마지막은 언어 능력 / 자격증 2단 분할'},
  /* 아래 4종 — 첨부 견본의 밝은 컬러 서식을 옮긴 것.
     기존 14종이 무채색·저채도에 몰려 있어 색과 서식을 함께 벌렸다. */
  {id:'cv_azure', docType:'cv', name:'하늘', category:'개성', calloutStyle:'fill', layout:'numbered',
   colors:{bg:'#FFFFFF', text:'#1B2233', accent:'#3E63DD', surface:'#E7EDFC', line:'#DDE3F0'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'디자인·크리에이티브 직군, 밝고 선명한 자기소개', characteristics:['상단 연하늘 블록에 원형 사진 + 태그라인','섹션마다 01·02·03·04 번호','스킬은 도넛 게이지 3개','정보는 원형 불릿 2열'],
   texture:'없음', layoutGuide:'상단 연한 강조색 블록에 원형 증명사진을 좌측에 두고, 우측에 한 줄 태그라인(강조색 볼드)과 「OOO 입니다」를 대형으로 앉힌다. 각 섹션은 01·02·03·04 번호를 강조색으로 제목 앞에 붙이고 그 아래 얇은 가로선으로 구획한다. 기본 정보는 강조색 원형 불릿을 붙여 2열로, 업무 스킬은 좌측 역량 목록 + 우측 도넛 게이지 3개로 나눈다'},
  {id:'cv_coral', docType:'cv', name:'코랄', category:'2단', calloutStyle:'top', layout:'headerblock',
   colors:{bg:'#FFFFFF', text:'#2B211D', accent:'#DD5B39', surface:'#FCEAE3', line:'#EDD9D1'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'서비스·마케팅 직군, 따뜻하고 활기 있는 톤', characteristics:['상단 코랄 블록에 태그라인 + 「OOO 입니다」','우측 사각 증명사진','영문 대문자 섹션명 + 3열 중앙정렬 표','행 사이 얇은 선'],
   texture:'없음', layoutGuide:'상단 연코랄 블록에 한 줄 태그라인 → 이름(대형 볼드) + 「입니다」(가는 글씨) → 라벨/값 정보를 배치하고 우측에 사각 증명사진. 본문은 좌측에 영문 대문자 섹션명, 우측에 3열 중앙정렬 표(기관 / 내용 / 기간). 코랄은 상단 블록과 섹션 상단선에만 쓰고 본문 글자는 검정을 유지'},
  {id:'cv_mint', docType:'cv', name:'민트', category:'테크', calloutStyle:'fill', layout:'label',
   colors:{bg:'#FFFFFF', text:'#16211E', accent:'#0E9384', surface:'#DFF3F0', line:'#DCE5E3'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'스타트업·프로덕트 직군, 산뜻하고 명확한 톤', characteristics:['항목명에 민트 배경 라벨','산세리프 통일','넉넉한 행간','스킬 게이지 민트'],
   texture:'없음', layoutGuide:'항목명을 민트 배경 라벨로 처리하고 글자는 흰색으로, 구분선은 아주 얇게 유지한다. 강조색은 항목명 라벨과 스킬 게이지에만 쓰고 본문은 검정으로 둔다'},
  {id:'cv_plum', docType:'cv', name:'플럼', category:'2단', calloutStyle:'plainline', layout:'sidebar',
   colors:{bg:'#FFFFFF', text:'#2A1F2A', accent:'#8E3B62', surface:'#F6E8EF', line:'#E6D6DE'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'브랜드·콘텐츠 직군, 차분하면서 선명한 톤', characteristics:['상단 연플럼 헤더에 원형 사진 + 대형 이름','좌측 좁은 컬럼 / 우측 넓은 컬럼','영문 대문자 섹션명 자간 넓게','컬럼 사이 세로 구분선'],
   texture:'없음', layoutGuide:'상단에 연한 플럼 배경 헤더 블록을 풀블리드로 두고 원형 증명사진과 이름·직무를 나란히. 본문은 좌측 34% (CONTACT·SKILLS·LANGUAGE) / 우측 66% (PROFILE·EXPERIENCE·EDUCATION) 2단으로 나누고 사이에 세로 구분선. 섹션명은 영문 대문자 + 자간 0.22em'},
];

/* ================= 포트폴리오 (A4) =================
   실제 사용 중인 A4 포트폴리오 구조를 따른다 — 이름+Portfolio 헤더 / 우측 연락처·링크 →
   인트로 박스(좌측 강조 세로바) → 3분할 강점 카드 → 경력 표 → 사이드 프로젝트 + 기술 태그 칩 → 푸터. */
const FOLIO_TEMPLATES = [
  {id:'fo_sky', docType:'folio', name:'스카이', category:'기본', calloutStyle:'bar',
   colors:{bg:'#FFFFFF', text:'#1F2937', accent:'#2563EB', surface:'#F1F5FB', line:'#E3E8EF'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'PM 포트폴리오, 담백한 웹 문서 톤', characteristics:['인트로 박스에 강조색 좌측 세로 바','3분할 강점 카드','경력은 표로 정리','기술 스택 태그 칩'],
   texture:'없음', layoutGuide:'상단에 이름+Portfolio를 크게, 우측에 연락처·링크를 작게 우측 정렬. 굵은 가로선으로 헤더를 끊고, 섹션 제목마다 얇은 밑선. 태그는 연한 강조색 배경의 작은 칩으로'},
  {id:'fo_black', docType:'folio', name:'블랙', category:'럭셔리', calloutStyle:'box',
   colors:{bg:'#FFFFFF', text:'#111111', accent:'#C6A87C', surface:'#F7F5F1', line:'#E0DCD4'}, fonts:{title:'Playfair Display', body:'Pretendard'},
   mood:'뷰티·럭셔리 브랜드, 절제된 고급감', characteristics:['블랙 + 샴페인 골드 2색','세리프 대형 이름','얇은 골드 헤어라인','카드는 테두리만'],
   texture:'없음', layoutGuide:'이름은 세리프로 크게, 골드는 헤어라인과 태그 테두리에만 쓴다. 카드는 배경 면 없이 얇은 테두리로만 구획해 여백을 살린다'},
  {id:'fo_prism', docType:'folio', name:'블루', category:'테크', calloutStyle:'fill',
   colors:{bg:'#FFFFFF', text:'#202124', accent:'#1A73E8', surface:'#F1F3F4', line:'#DADCE0'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'글로벌 테크 기업, 밝고 기능적인 톤', characteristics:['블루 단색 포인트','둥근 모서리 카드','섹션 제목 좌측 정렬','태그 칩 연블루'],
   texture:'없음', layoutGuide:'강조는 블루 한 색으로만 통일하고 장식 바는 넣지 않는다. 카드 모서리는 8px 라운드로 부드럽게'},
  {id:'fo_purple', docType:'folio', name:'퍼플', category:'커머스', calloutStyle:'fill',
   colors:{bg:'#FFFFFF', text:'#221E2B', accent:'#5F0080', surface:'#F6F1F9', line:'#E5DEEA'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'커머스 플랫폼, 선명한 브랜드 컬러', characteristics:['딥 퍼플 단색 포인트','인트로 박스 퍼플 좌측 바','표 헤더 퍼플','태그 칩 연퍼플'],
   texture:'없음', layoutGuide:'퍼플은 섹션 제목·표 헤더·태그에만 쓰고 본문은 검정 유지. 표 헤더는 퍼플 배경 + 흰 글자'},
  {id:'fo_rainbow', docType:'folio', name:'레인보우', category:'커머스', calloutStyle:'top',
   colors:{bg:'#FFFFFF', text:'#212121', accent:'#E52528', surface:'#FFF4F4', line:'#E8E8E8'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'이커머스·물류 플랫폼, 활기 있고 직관적인 톤', characteristics:['헤더 아래 무지개 얇은 바','레드 포인트','성과 숫자 크게','태그 칩 레드 테두리'],
   texture:'없음', layoutGuide:'헤더 아래에 무지개 그라데이션 얇은 바(2pt)를 한 줄만 넣고, 나머지 강조는 레드 단색으로 통일한다. 성과 숫자는 본문보다 1.5배 크게'},
  /* 아래 3종은 이력서와 같은 서식 계열을 포트폴리오에 적용한 것 */
  {id:'fo_charcoal', docType:'folio', name:'차콜', category:'2단', calloutStyle:'plainline', layout:'sidebar',
   colors:{bg:'#FFFFFF', text:'#2E3033', accent:'#4B5157', surface:'#EDEEEF', line:'#DCDEE0'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'영문 이력서형 포트폴리오, 담백한 실무 톤', characteristics:['상단 헤더에 원형 사진 + 이름','좌측 좁은 컬럼 / 우측 넓은 컬럼','영문 대문자 섹션명 자간 넓게','프로젝트는 표로'],
   texture:'없음', layoutGuide:'상단 회색 헤더 블록을 풀블리드로 두고 원형 사진과 이름·태그라인을 나란히. 본문은 좌측 33%(CONTACT·STRENGTHS·TOOLS) / 우측 67%(ABOUT·PROJECTS·SELECTED) 2단으로 나누고 사이에 세로 구분선'},
  {id:'fo_ivory', docType:'folio', name:'아이보리', category:'기본', calloutStyle:'top', layout:'headerblock',
   colors:{bg:'#FFFFFF', text:'#3A342C', accent:'#8C7A5F', surface:'#F2EDE4', line:'#E2DACD'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'차분한 종이 톤, 기획·운영 직군', characteristics:['상단 아이보리 블록에 태그라인 + 이름','우측 사각 사진','영문 대문자 섹션명 + 좌측 고정 열','프로젝트 표 가운데 정렬'],
   texture:'없음', layoutGuide:'상단 아이보리 블록에 태그라인 → 이름 → 링크를 배치하고 우측에 사각 사진. 본문은 좌측에 영문 대문자 섹션명, 우측에 내용을 두는 2단 정렬'},
  {id:'fo_olive', docType:'folio', name:'올리브', category:'럭셔리', calloutStyle:'quote', layout:'elegant',
   colors:{bg:'#FFFFFF', text:'#2E3327', accent:'#6E7A4F', surface:'#EBEEE2', line:'#DCE0D0'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'차분하고 단정한 톤, 브랜드·콘텐츠 직군', characteristics:['상단 띠에 세리프 Portfolio','원형 사진이 띠에 걸치게','섹션마다 강조색 굵은 상단선','하단 2단 분할(강점·도구)'],
   texture:'없음', layoutGuide:'상단 올리브 띠에 세리프로 Portfolio를 크게, 원형 사진을 띠 경계에 걸치게 우측 배치. 각 섹션은 제목 아래 강조색 굵은 상단선. 마지막은 강점 / 도구 2단 분할'},
  /* 아래 2종 — 편집 지면 감각의 개성 서식 */
  {id:'fo_margin', docType:'folio', name:'마지널', category:'개성', calloutStyle:'plainline', layout:'marginalia',
   colors:{bg:'#FFFEFB', text:'#1F1D1A', accent:'#3D5A4C', surface:'#F1F3EF', line:'#DDDCD6'}, fonts:{title:'Noto Serif KR', body:'Noto Sans KR'},
   mood:'전시 도록·리서치 노트의 측주 지면', characteristics:['좌측 24%를 측주로 비움','섹션 번호를 크게 흘려 배치','대문자 소자 라벨','좁은 행폭 본문'],
   texture:'없음', layoutGuide:'좌측 24%를 측주 영역으로 두고 섹션 번호를 아주 크게 연한 강조색으로 놓는다. 그 아래 대문자 소자 라벨과 연도 주석. 우측 본문은 세로선으로 구분하고 행폭을 92% 이내로 좁게 유지'},
  {id:'fo_mag', docType:'folio', name:'매거진', category:'개성', calloutStyle:'quote', layout:'magazine',
   colors:{bg:'#FFFFFF', text:'#141414', accent:'#A8341F', surface:'#F5F2F0', line:'#E0DCD9'}, fonts:{title:'Playfair Display', body:'Pretendard'},
   mood:'잡지 피처 기사 지면', characteristics:['전폭 대형 세리프 이름','드롭캡으로 시작하는 인트로','2단 컬럼 본문','중앙 풀쿼트'],
   texture:'없음', layoutGuide:'상단에 이름을 지면 폭 전체로 아주 크게, 아래 굵은 선으로 끊는다. 인트로 첫 글자는 드롭캡(본문 3.5배, 강조색)으로 3줄 높이. 본문은 2단 컬럼. 중간에 좌우 여백을 크게 준 중앙 정렬 풀쿼트를 이탤릭 세리프로 넣는다'},
  /* 아래 4종 — 첨부 견본의 컬러 서식을 옮긴 것.
     canvas는 신규 서식(상단 컬러 밴드 + 세리프 이탤릭 섹션 제목 + 2열 블록). */
  {id:'fo_rose', docType:'folio', name:'로즈', category:'개성', calloutStyle:'fill', layout:'canvas',
   colors:{bg:'#FFFFFF', text:'#2E2126', accent:'#A85277', surface:'#FAEEF3', line:'#E7D3DC'}, fonts:{title:'Noto Serif KR', body:'Pretendard'},
   mood:'캔버스형 한 장 요약, 부드러운 브랜드 톤', characteristics:['상단 로즈 밴드에 세리프 2줄 제목','우측 알약 배지 + 링크','섹션 제목은 세리프 이탤릭','2열 블록 그리드'],
   texture:'없음', layoutGuide:'상단 강조색 밴드에 이름을 세리프로 크게, 바로 아래 줄에 Portfolio를 이탤릭 반투명으로 겹쳐 쓴다. 밴드 우측에는 직무를 알약형 테두리 배지로, 그 아래 링크를 작게 우측 정렬. 소개는 좌측에 진한 색 세로 블록을 붙인 연한 배경 박스로. 섹션 제목은 세리프 이탤릭 + 바로 아래 얇은 선이고, 내용은 2열 블록 그리드로 나눈다'},
  {id:'fo_amber', docType:'folio', name:'앰버', category:'기본', calloutStyle:'top', layout:'standard',
   colors:{bg:'#FFFFFF', text:'#2B2620', accent:'#D97B22', surface:'#FDF2E4', line:'#E6D8C4'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'마케팅·브랜드 직군, 밝은 크림 톤', characteristics:['앰버 포인트 1색','인트로는 상단 굵은 선만','3분할 강점 카드','태그 칩 연앰버'],
   texture:'없음', layoutGuide:'상단에 이름+Portfolio를 크게, 우측에 연락처·링크를 작게 우측 정렬. 인트로는 박스 없이 위쪽 굵은 강조색 선 하나로만 구획한다. 강점은 연한 크림 배경 카드 3분할, 태그는 연앰버 배경 칩으로'},
  {id:'fo_forest', docType:'folio', name:'포레스트', category:'2단', calloutStyle:'box', layout:'headerblock',
   colors:{bg:'#FFFFFF', text:'#1F2A24', accent:'#2F6B4F', surface:'#E4EFE8', line:'#D3E0D8'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'기획·운영 직군, 차분한 그린 톤', characteristics:['상단 연그린 블록에 태그라인 + 이름','영문 대문자 섹션명 + 좌측 고정 열','카드는 테두리만','표 헤더 딥그린'],
   texture:'없음', layoutGuide:'상단 연그린 블록에 태그라인 → 이름 → 링크를 배치한다. 본문은 좌측에 영문 대문자 섹션명, 우측에 내용을 두는 2단 정렬. 강점 카드는 배경 없이 얇은 테두리로만 구획하고, 프로젝트 표 헤더는 딥그린 배경 + 흰 글자'},
  {id:'fo_cobalt', docType:'folio', name:'코발트', category:'개성', calloutStyle:'plainline', layout:'marginalia',
   colors:{bg:'#FFFFFF', text:'#1A1F2B', accent:'#2447C4', surface:'#E9EDFA', line:'#DCE1EE'}, fonts:{title:'Pretendard', body:'Pretendard'},
   mood:'리서치 노트형 측주 지면, 선명한 블루 포인트', characteristics:['좌측 24%를 측주로 비움','섹션 번호를 크게 흘려 배치','대문자 소자 라벨','좁은 행폭 본문'],
   texture:'없음', layoutGuide:'좌측 24%를 측주 영역으로 두고 섹션 번호를 아주 크게 연한 강조색으로 놓는다. 그 아래 대문자 소자 라벨과 연도 주석. 우측 본문은 세로선으로 구분하고 행폭을 92% 이내로 좁게 유지한다'},
];

// 포트폴리오는 증명사진 없음이 기본 (상세 화면에서 켤 수 있다)
FOLIO_TEMPLATES.forEach(t => { if (t.photo === undefined) t.photo = false; });

// PPT·보고서는 '분량 자동'이 기본 — 내용에 맞춰 구조가 접힌다
PPT_TEMPLATES.forEach(t => { t.volume = 'auto'; });

// 이력서는 증명사진 포함이 기본
CV_TEMPLATES.forEach(t => { if (t.photo === undefined) t.photo = true; });
// 기존 6종은 좌측 항목명 / 우측 내용 2단 서식
CV_TEMPLATES.forEach(t => { if (!t.layout) t.layout = 'label'; });

// 문서 옵션 기본값 — 보고서는 전부 '커버페이지 + 목차 분리'가 기본 (상세 화면에서 변경 가능)
REPORT_TEMPLATES.forEach(t => { if (!t.structure) t.structure = 'cover'; t.volume = 'auto'; });

const DOC_TYPES = [
  {key:'ppt', label:'PPT', builtin:PPT_TEMPLATES},
  {key:'report', label:'보고서', builtin:REPORT_TEMPLATES},
  {key:'cv', label:'이력서', builtin:CV_TEMPLATES},
  {key:'folio', label:'포트폴리오', builtin:FOLIO_TEMPLATES},
];
const DOC_LABEL = {ppt:'PPT', report:'보고서', cv:'이력서', folio:'포트폴리오'};
// A4 세로 규격으로 렌더링하는 문서 유형
const A4_DOCS = new Set(['report', 'cv', 'folio']);

/* ================= 저장소 ================= */
const LS_KEY = 'templateHub_custom_v1';
function loadCustom(){ try{ return JSON.parse(localStorage.getItem(LS_KEY)) || []; }catch(e){ return []; } }
function saveCustom(list){ try{ localStorage.setItem(LS_KEY, JSON.stringify(list)); }catch(e){ showToast('저장 공간 오류: 저장하지 못했어요'); } }
let customTemplates = loadCustom();

/* 즐겨찾기 — 템플릿 id 목록 */
const FAV_KEY = 'templateHub_favs_v1';
function loadFavs(){ try{ return new Set(JSON.parse(localStorage.getItem(FAV_KEY)) || []); }catch(e){ return new Set(); } }
function saveFavs(){ try{ localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); }catch(e){ showToast('저장 공간 오류: 즐겨찾기를 저장하지 못했어요'); } }
let favs = loadFavs();
function isFav(id){ return favs.has(id); }
function toggleFav(id){
  if (favs.has(id)) favs.delete(id); else favs.add(id);
  saveFavs();
  return favs.has(id);
}

/* 등록 시각 — 기본 템플릿은 파일 안 순서, 커스텀은 저장 시각(id에 타임스탬프가 들어 있다) */
function regTime(t){
  if (t.createdAt) return t.createdAt;
  const m = /^custom_(\d+)$/.exec(t.id || '');
  if (m) return Number(m[1]);
  return null;   // 기본 템플릿 — 시각 없음, 목록 순서로 판단
}

function allTemplates(docType){
  const dt = DOC_TYPES.find(d => d.key === docType);
  const builtin = (dt ? dt.builtin : []).map((t, i) => ({...t, _seq:i}));
  const custom = customTemplates
    .filter(t => t.docType === docType)
    .map((t, i) => ({...t, custom:true, _seq:builtin.length + (customTemplates.length - i)}));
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

/* ===== 표지 배경 채움 방식 =====
   기본은 coverBg 풀블리드. 템플릿이 coverFill을 가지면 표지에만 다르게 칠한다.
   { mode:'band',  side:'bottom'|'top'|'left', ratio:24, color:'#10233F', text:'#FFFFFF' }
     → 색면을 표지 일부(ratio%)에만 — 인쇄 잉크 면적을 줄이면서 브랜드 색은 유지
   { mode:'photo', photo:'assets/photos/x.jpg', overlay:'#1E2022', opacity:.55,
     fade:'none'|'right'|'left', position:'center', text:'#FFFFFF' }
     → 사진 풀블리드 + 반투명 오버레이. fade를 주면 한쪽만 사진이 드러나고 반대쪽은 단색으로 덮인다 */
function coverFillOf(t, kind){
  const cf = t && t.coverFill;
  if (!cf || !cf.mode) return null;
  if (kind !== 'cover' && kind !== 'slide-title') return null;
  return cf;
}
// 표지 텍스트 색 — 사진/밴드 위에 얹히는 글자는 coverFill.text를 우선한다
function coverTextFor(t, kind, P){
  const cf = coverFillOf(t, kind);
  return (cf && cf.mode === 'photo' && cf.text) ? cf.text : P.coverText;
}
// 표지 하단 메타(작성자·날짜) 색 — 하단 밴드가 있으면 밴드 위 글자색
function coverMetaColor(t, kind, P){
  const cf = coverFillOf(t, kind);
  if (cf && cf.mode === 'band' && (cf.side || 'bottom') === 'bottom' && cf.text) return cf.text;
  return coverTextFor(t, kind, P);
}
function hexToRgba(hex, a){
  const h = String(hex || '#000000').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16) || 0;
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}
function coverFillCSS(cf){
  if (cf.mode === 'band'){
    const r = Math.max(5, Math.min(60, cf.ratio || 24));
    // 180deg=아래로(밴드가 위) / 0deg=위로(밴드가 아래) / 90deg=오른쪽으로(밴드가 왼쪽)
    const dir = cf.side === 'top' ? '180deg' : cf.side === 'left' ? '90deg' : '0deg';
    return `background-image:linear-gradient(${dir}, ${cf.color} 0 ${r}%, transparent ${r}%);`;
  }
  if (cf.mode === 'photo'){
    const ov = cf.overlay || '#000000';
    const op = cf.opacity == null ? 0.5 : cf.opacity;
    const strong = Math.min(op + 0.32, 0.96), weak = Math.max(op - 0.42, 0);
    const grad = cf.fade === 'right'
      ? `linear-gradient(90deg, ${hexToRgba(ov, strong)} 0 34%, ${hexToRgba(ov, op)} 58%, ${hexToRgba(ov, weak)} 100%)`
      : cf.fade === 'left'
      ? `linear-gradient(270deg, ${hexToRgba(ov, strong)} 0 34%, ${hexToRgba(ov, op)} 58%, ${hexToRgba(ov, weak)} 100%)`
      : `linear-gradient(0deg, ${hexToRgba(ov, op)}, ${hexToRgba(ov, op)})`;
    // 경로는 인라인 style 안으로 들어가므로 따옴표·괄호를 막는다
    const src = String(cf.photo || '').replace(/["'()\\<>]/g, '');
    const pos = /^[\w %.-]+$/.test(cf.position || '') ? cf.position : 'center';
    // 인라인 style="..." 안에 들어가므로 url()은 홑따옴표로 감싼다 (겹따옴표는 속성을 끊는다)
    return `background-image:${grad}, url('${src}');background-size:cover;`
      + `background-position:${pos};background-repeat:no-repeat;`;
  }
  return '';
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
  const ovalNote = hints.oval
    ? ' 표지 제목은 얇은 이중 타원(오벌) 라인 안에 넣는다 — 선 굵기 0.75pt 이하, 색은 표지 글자색의 60% 투명도, 타원은 표지에만 사용한다.'
    : '';

  /* 표지 채움 — 색 밴드 / 배경 사진 */
  const cf = t.coverFill && t.coverFill.mode ? t.coverFill : null;
  const cfSide = cf && cf.mode === 'band'
    ? ({ top: '상단', left: '좌측' }[cf.side] || '하단') : '';
  const coverBgDesc = !cf
    ? `배경 ${P.coverBg} 풀블리드`
    : cf.mode === 'band'
      ? `배경 ${P.coverBg} — 색 밴드는 ${cfSide}에만`
      : `배경 사진 풀블리드 + ${cf.overlay} 오버레이`;
  const coverTextDesc = cf && cf.mode === 'photo' && cf.text ? cf.text : P.coverText;
  const coverNote = !cf ? ''
    : cf.mode === 'band'
      ? `\n• 표지 색 채움 — 면적 최소화: 표지 전체를 ${cf.color}로 덮지 않는다.
  ${cfSide}에 ${cf.color} 밴드를 표지 ${cf.ratio || 24}% 크기로 한 줄만 넣고, 나머지는 ${P.coverBg} 바탕으로 비운다.
  제목·부제는 ${P.coverBg} 영역에 ${P.coverText}로, 작성자·날짜 등 메타 정보만 밴드 안에 ${cf.text} 글자로 배치한다.
  (인쇄를 전제로 한 구성 — 진한 색 면이 지면을 덮지 않게 한다)`
      : `\n• 표지 배경 사진 — 사진을 배경으로 깔고 그 위에 글자를 얹는다
  ① 사진 선택: ${cf.subject || '주제와 맞는 풍경·사물 사진'}. 인물 얼굴이나 복잡한 패턴이 제목 자리에 오지 않게 — 제목이 놓일 영역은 시각적으로 비어 있어야 한다
  ② 오버레이: 사진 위에 ${cf.overlay}를 불투명도 ${Math.round((cf.opacity == null ? 0.5 : cf.opacity) * 100)}%로 전면에 덮어 사진을 가라앉힌다${
    cf.fade === 'right' ? ' — 단, 좌→우 방향 그라데이션으로 좌측은 거의 불투명하게 덮고 우측으로 갈수록 사진이 드러나게 한다'
    : cf.fade === 'left' ? ' — 단, 우→좌 방향 그라데이션으로 우측은 거의 불투명하게 덮고 좌측으로 갈수록 사진이 드러나게 한다'
    : ' — 전면 균일하게 덮는다'}
  ③ 사진 보정: ${cf.mono ? '흑백(채도 0) 변환 후 사용한다' : '채도를 20~30% 낮춰 색이 튀지 않게 한다'}${cf.blur ? ', 약한 블러(2~4px)를 적용해 배경으로 물러나게 한다' : ''}
  ④ 글자: 표지 글자는 ${coverTextDesc}, 사진 위 가독성을 위해 아주 옅은 그림자(0 1px 8px, 검정 45%)만 허용 — 글자 뒤에 박스를 깔지 않는다
  ⑤ 사진은 표지(와 마무리 슬라이드)에만 쓴다. 목차·본문·표 페이지는 사진 없이 ${P.bg} 단색 배경으로 — 배경 사진이 본문 가독성을 해치면 안 된다
  ⑥ 사진 위에 리본·라인·바 같은 장식 도형을 겹치지 않는다 — 사진과 글자만으로 구성한다`;
  const codeNote = hints.terminal
    ? `\n• 터미널 화면 구성: 모든 페이지를 터미널 창처럼 — 상단 창 타이틀바(원형 버튼 3개 + "user@host" 라벨, 배경 ${mixHex(P.text, P.bg, 0.12)}), 본문은 "$ 명령어" 입력과 출력 형태, 각 페이지 마지막 줄에 커서 블록(█)
• 제목은 명령 실행 결과처럼, 목차는 "$ ls ./contents" 출력처럼, 표는 ASCII 정렬 텍스트로, 차트는 텍스트 막대(████░░ 82%)로 표현
• 전부 모노스페이스, 색은 배경 ${P.bg} + 텍스트 ${P.text} + 프롬프트 기호·강조 ${P.accent}만 사용`
    : hints.wire
    ? `\n• 와이어프레임 목업 구성: 실제 문구 대신 구조를 보여준다 — 제목은 [TITLE] 형태의 대괄호 플레이스홀더(모노스페이스), 본문 텍스트 자리는 회색 바 블록
• 점선은 페이지 외곽 프레임 1개에만 사용한다 — 내부 요소는 가는 실선과 회색 면으로 절제 (점선 박스 남발 금지)
• 이미지·차트 자리만 대각선 X가 그어진 실선 박스([CHART]), 표는 가는 실선 그리드에 헤더 행만 회색 면([TH]/[TD])
• 표지에도 강조색 면·리본 장식을 넣지 않는다 — 선·회색 면·대괄호 라벨만으로 구성한다`
    : hints.code
    ? `\n• 코드 에디터 프레임: 모든 페이지를 에디터 창처럼 구성한다 — 상단에 파일명 탭 바(페이지별 00_intro.py, 01_contents.md 형식 + 우측에 프로젝트명), 좌측에 라인넘버 거터(01~), 하단에 상태바(좌측 "main · UTF-8 · 언어" / 우측 페이지 번호 ${P.accent})
• 상단 탭 바·상태바 배경: ${mixHex(P.text, P.bg, 0.08)} · 라인넘버 색: ${mixHex(P.text, P.bg, 0.3)}
• 소제목·라벨은 # 주석 스타일(모노스페이스), 데이터·예시는 표 대신 코드 블록(라인넘버 + 신택스 하이라이트: 강조색 ${P.accent} + 보조 강조 ${P.accent2})으로 표현한다`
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

  /* ━━━ 폰트 지정 ━━━
     결과물이 매번 비슷하게 나오게 하려면 폰트를 "이름만" 적어선 안 된다.
     로드 경로 · 숫자 웨이트 · 한글 글리프 유무 · 대체 순서까지 못 박아야
     환경이 달라도 같은 결과가 나온다. */
  // Pretendard는 널리 쓰이지만 기본 설치 폰트가 아니다 — CDN 주소를 명시해야 재현된다
  const fontSrc = (fn) => /^Pretendard/.test(fn)
    ? 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css'
    : LOCAL_FONTS.has(fn)
      ? 'OS 기본 설치 폰트 (macOS/Windows 기본 제공, 별도 로드 불필요)'
      : `Google Fonts — https://fonts.google.com/specimen/${fn.replace(/ /g, '+')}`;
  const koOK = (fn) => KO_CAPABLE_FONTS.has((fn || '').trim());
  const SERIF_RE = /Serif|Playfair|Cormorant|Garamond|Georgia|Times|Baskerville|Bodoni|Crimson|Lora|Merriweather|Cinzel|Abril|Libertine|Libre/i;
  const koPair = (fn) => SERIF_RE.test(fn) ? 'Noto Serif KR' : 'Noto Sans KR';
  const koNote = [
    !koOK(f.title) ? `• 한글 처리 — 제목: "${f.title}"에는 한글 글리프가 없다. 한글은 "${koPair(f.title)}"로 조판하고 영문·숫자만 "${f.title}"을 적용한다 (임의 폰트로 대체하지 말 것)` : '',
    !koOK(f.body) ? `• 한글 처리 — 본문: "${f.body}"에는 한글 글리프가 없다. 한글은 "${koPair(f.body)}"로 조판하고 영문·숫자만 "${f.body}"을 적용한다` : '',
  ].filter(Boolean).join('\n');
  const fontBlock = `━━━ 폰트 지정 (재현성의 핵심 — 임의 대체 금지) ━━━
• 제목 폰트: "${f.title}" · 로드: ${fontSrc(f.title)}
• 본문 폰트: "${f.body}" · 로드: ${fontSrc(f.body)}${koNote ? '\n' + koNote : ''}
• 웨이트는 숫자로 지정한다 — Light 300 / Regular 400 / Medium 500 / SemiBold 600 / Bold 700 / ExtraBold 800
  (아래 "Bold"는 700, "SemiBold"는 600을 뜻한다. 굵기를 눈대중으로 조절하지 않는다)
• 위 폰트를 쓸 수 없는 환경이면 마음대로 고르지 말고 이 순서로만 대체한다
  제목 → ${koPair(f.title)} → Apple SD Gothic Neo → 시스템 ${SERIF_RE.test(f.title) ? '세리프' : '산세리프'}
  본문 → ${koPair(f.body)} → Apple SD Gothic Neo → 시스템 산세리프
• 지정된 두 폰트 외에 제3의 폰트를 추가하지 않는다 (아이콘·숫자용 별도 폰트 포함)
• 글자 크기는 아래 pt 값을 절대 기준으로 지킨다 — 칸에 맞추려고 자동 축소(shrink to fit)하지 않는다

━━━ 폰트를 실제로 적용하는 방법 (출력 형식에 따라) ━━━
① HTML·웹 결과물로 만들 때 (가장 재현이 정확함 — 설치 불필요):
   <head>에 아래를 그대로 넣고, CSS font-family에 지정 폰트를 첫 번째로 쓴다.
${[f.title, f.body].filter((x, i, a) => x && a.indexOf(x) === i).map(fn =>
  /^Pretendard/.test(fn)
    ? '   <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">'
    : LOCAL_FONTS.has(fn) ? `   /* "${fn}" — OS 기본 폰트, 로드 불필요 */`
    : `   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${fn.replace(/ /g, '+')}:wght@400;600;700&display=swap">`
).join('\n')}
   CSS 예: font-family:${[f.body, koPair(f.body), 'Apple SD Gothic Neo']
     .filter((x, i, a) => a.indexOf(x) === i).map(x => `'${x}'`).join(',')},sans-serif;
② PPTX·Word·Google Slides로 만들 때 (폰트가 로컬에 있어야 함):
   먼저 위 폰트를 설치하도록 안내하고, 설치 전에는 대체 순서대로 조판한다.
   설치 경로 — ${[f.title, f.body].filter((x, i, a) => x && a.indexOf(x) === i).map(fn => `"${fn}": ${fontSrc(fn)}`).join(' / ')}
   PowerPoint는 [파일 → 옵션 → 저장 → 파일에 폰트 포함]으로 폰트를 파일에 넣어야 다른 PC에서도 같게 보인다.
③ 이미지·PDF로 내보낼 때: 내보내기 전에 폰트가 실제 적용됐는지 확인한다 — 대체 폰트로 렌더된 상태로 내보내면 되돌릴 수 없다.`;

  /* ━━━ 분량 적응 ━━━
     구조를 고정하면 1~2장 과제에 표지·목차·간지가 붙어 15페이지가 나온다.
     실제 내용 분량에 따라 "페이지 구조"만 접히고 컬러·폰트·표 스타일은 유지되게 한다. */
  const VOL = t.volume || 'auto';
  const scaleBlock = (() => {
    if (t.docType === 'ppt'){
      const rows = {
        brief:    ' 핵심 메시지 3~5개   │ 1장  │ 없음 │ 없음      │ 1장    │ 5~8장',
        standard: ' 핵심 메시지 6~12개  │ 1장  │ 1장  │ 없음      │ 1장    │ 10~15장',
        full:     ' 핵심 메시지 13개+   │ 1장  │ 1장  │ 섹션마다  │ 1장    │ 18~30장',
      };
      const head = ` 내용 분량            │ 표지 │ 목차 │ 섹션 간지 │ 마무리 │ 총 슬라이드\n ─────────────────────┼──────┼──────┼───────────┼────────┼────────────`;
      const body = VOL === 'auto' ? Object.values(rows).join('\n') : rows[VOL];
      return `━━━ 분량 적응 — 내용에 맞춰 구조를 접는다 (다른 규칙보다 우선) ━━━
${VOL === 'auto'
  ? '전달할 핵심 메시지 개수를 먼저 세고, 아래 표에서 해당하는 행 하나만 골라 그 구조로 만든다.'
  : '아래 구조로 만든다.'}
${head}
${body}

• 목차·섹션 간지가 "없음"이면 그 슬라이드를 만들지 않는다 — 빈 페이지로 채우지 않는다
• 슬라이드 수를 맞추려고 한 장에 들어갈 내용을 쪼개거나, 여러 장 분량을 한 장에 밀어넣지 않는다
• 어느 분량이든 컬러·폰트·표·차트 스타일은 위 스펙을 그대로 유지한다 — 접히는 건 페이지 구조뿐이다`;
    }
    if (t.docType === 'report'){
      const rows = {
        brief:    ' 1~2장 (짧은 보고·과제)  │ 없음 │ 없음 │ 없음      │ 마지막 3줄 │ 1~2장',
        standard: ' 3~8장 (일반 보고서)     │ 1장  │ 없음 │ 없음      │ 1/3장      │ 3~8장',
        full:     ' 9장 이상 (제안서·백서)  │ 1장  │ 1장  │ 섹션마다  │ 1장        │ 10~20장',
      };
      const head = ` 본문 분량                │ 표지 │ 목차 │ 섹션 간지 │ 결론       │ 총 페이지\n ─────────────────────────┼──────┼──────┼───────────┼────────────┼───────────`;
      const body = VOL === 'auto' ? Object.values(rows).join('\n') : rows[VOL];
      return `━━━ 분량 적응 — 내용에 맞춰 구조를 접는다 (다른 규칙보다 우선) ━━━
${VOL === 'auto'
  ? '본문이 몇 장 분량인지 먼저 판단하고, 아래 표에서 해당하는 행 하나만 골라 그 구조로 만든다.\n구조를 채우려고 내용을 늘리지 말고, 내용이 많다고 구조를 건너뛰지도 않는다.'
  : '아래 구조로 만든다.'}
${head}
${body}

${[
  ['brief', `• 1~2장 구성: 표지·목차·간지를 만들지 않는다. 첫 페이지 최상단에 제목 → 작성자·날짜 한 줄 →
  강조색 ${P.accent} 구분선 → 곧바로 본문. 섹션은 소제목으로만 구분하고, 마지막에 결론 3줄을 붙인다.`],
  ['standard', `• 3~8장 구성: 표지는 만들되 목차·간지는 생략한다. 섹션은 제목 + 좌측 ${P.accent} 세로 바로 구분한다.`],
  ['full', `• 9장 이상 구성: 표지 → 목차 → 섹션마다 간지 → 본문 → 결론 1장 순서로 전부 넣는다.`],
].filter(([k]) => VOL === 'auto' || VOL === k).map(([, v]) => v).join('\n')}
• 페이지 수를 맞추려고 여백을 늘리거나 글자 크기를 키우지 않는다 — 타이포 규격은 고정이다
• 어느 분량이든 컬러·폰트·표 스타일은 위 스펙을 그대로 유지한다 — 접히는 건 페이지 구조뿐이다`;
    }
    return '';
  })();

  /* 섹션 제목 스타일 — 렌더러(titleStyleOf)와 같은 규칙으로 판정해 프롬프트에 적는다 */
  const secTitleSpec = (() => {
    const picked = {
      rule:      `제목 아래에 ${P.accent} 짧고 굵은 라인(길이 20mm, 두께 3pt)을 긋는다`,
      underline: `제목 아래에 ${P.line} 얇은 밑줄(0.5pt)을 제목 폭 전체에 긋는다`,
      plain:     `제목은 장식 없이 크기(본문의 1.6배)와 위쪽 여백(본문 1.5줄)으로만 위계를 만든다. **세로 바·밑줄·배경 띠를 붙이지 않는다**`,
      caps:      `제목 위에 "SECTION 01" 형식의 대문자 소자 라벨(자간 0.3em, ${capColor})을 얹고 제목은 장식 없이 크게만`,
      bar:       `제목 좌측에 ${P.accent} 세로 바(3pt)를 붙이고 번호 + 제목 형식으로 쓴다`,
      band:      `제목을 ${P.surface} 연한 배경 띠로 감싼다. 세로 바·밑줄은 덧붙이지 않는다`,
      mark:      `제목 앞에 ${P.accent} 색 □ 기호를 붙인다 (하위 항목은 ○ → - 순서로 위계)`,
      bignum:    `제목 왼쪽에 대형 섹션 번호("01", 제목의 1.8배 크기)를 나란히 놓는다`,
      roman:     `대제목 번호를 로마 숫자 대문자(I. II. III.)로 쓰고 번호만 ${P.accent} 색으로 한다`,
    }[t.titleStyle];
    if (picked) return picked;
    const s2 = [(t.characteristics || []).join(' '), t.mood || '', t.layoutGuide || ''].join(' ');
    if (/로마 숫자|로마숫자|Ⅰ\. |I\. II\./.test(s2))
      return `대제목 번호를 **로마 숫자 대문자(I. II. III. IV.)** 로 쓰고 번호만 ${P.accent} 색으로, 번호와 제목 사이는 글자 2개 폭만큼 띄운다.
  하위 위계는 아라비아 숫자(1. 2.) → 한글 기호(가. 나.) → 불릿(-) 순서로 내려간다. 세로 바·밑줄은 쓰지 않는다`;
    if (/세로 바|좌측 바/.test(s2))
      return `제목 좌측에 ${P.accent} 세로 바(3pt)를 붙이고 번호 + 제목 형식으로 쓴다`;
    if (/□|○|기호 위계|공문|행정/.test(s2))
      return `제목 앞에 ${P.accent} 색 □ 기호를 붙인다 (하위 항목은 ○ → - 순서로 위계). 세로 바·밑줄은 쓰지 않는다`;
    if (/넘버링|01\/02|대형 넘버|섹션 번호/.test(s2))
      return `제목 왼쪽에 대형 섹션 번호("01", ${mixHex(P.accent, P.bg, 0.4)}, 제목의 1.8배 크기)를 나란히 놓는다. 세로 바는 쓰지 않는다`;
    if (/제목 아래 얇은 선|명조|세리프|우아|학술|저널|초록/.test(s2))
      return `제목 아래에 ${P.accent} 얇은 선(0.75pt)을 제목 폭의 1/3만큼만 긋는다. 세로 바는 쓰지 않는다`;
    if (/제목 배경 띠|제목을 띠로/.test(s2))
      return `제목을 ${P.surface} 연한 배경 띠로 감싼다. 세로 바·밑줄은 덧붙이지 않는다`;
    if (/대문자|자간|소자 라벨/.test(s2))
      return `제목 위에 "SECTION 01" 형식의 대문자 소자 라벨(자간 0.3em, ${capColor})을 얹고 제목은 장식 없이 크게만. 세로 바·밑줄은 쓰지 않는다`;
    return `제목은 장식 없이 크기(본문의 1.6배)와 위쪽 여백(본문 1.5줄)으로만 위계를 만든다. **세로 바·밑줄·배경 띠를 붙이지 않는다**`;
  })();

  /* 요약·인용 박스 표기 — 렌더러(calloutBox)와 같은 값을 읽어 프롬프트에 적는다 */
  const calloutSpec = ({
    box:       `얇은 테두리(0.75pt, ${P.line})만 두르고 배경은 칠하지 않는다`,
    fill:      `${P.surface} 연한 배경 면만 쓰고 테두리·세로 바는 넣지 않는다 (모서리 라운드 6px)`,
    icon:      `좌측에 원형 아이콘 자리(지름 8mm, ${P.accent} 얇은 테두리)를 두고 우측에 내용, 전체는 ${P.surface} 연한 배경`,
    highlight: `박스를 만들지 않는다. 제목 글자에만 ${mixHex(P.accent, P.bg, 0.22)} 형광펜 배경을 깔고 본문은 지면 위에 그대로 쓴다`,
    quote:     `박스 대신 좌측에 큰 따옴표(본문 3배 크기, 연한 강조색)를 두고 본문은 이탤릭으로, 출처는 아래에 작게`,
    top:       `상단에 ${P.accent} 굵은 선(2pt)만 긋고 그 아래 내용 — 배경·테두리 없음`,
    label:     `좌측 26% 라벨 칸(${P.surface} 배경) + 우측 내용 칸으로 나눈 표 형태, 전체 실선 테두리`,
    plainline: `위아래 얇은 가로선(0.5pt)만 두고 배경·세로 바는 넣지 않는다`,
    bar:       `좌측 ${P.accent} 굵은 세로 바(4pt) + ${P.surface} 연한 배경`,
  })[t.calloutStyle || 'bar'];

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
• 캡션: 표 위 또는 아래, ${capColor} 색, 본문의 80% 크기
• 열 너비: 첫 열(항목명)만 내용에 맞춰 좁게 잡고 **나머지 데이터 열은 균등 분할**한다.
  글자수가 유난히 긴 열이 있으면 그 열만 조금 넓히되, 셀 안에서 글자가 잘리거나 한 글자씩 줄바꿈되지 않게 한다`;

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
      ? `━━━ 페이지별 디자인 규격 (해당 페이지를 만들 때만 적용) ━━━
※ 어떤 페이지를 만들지는 위 '분량 적응'이 정한다. 아래는 그 페이지를 만들 때의 디자인 규격이다.
① 표지(커버페이지): ${coverBgDesc}, 글자 ${coverTextDesc}.
   표지에는 강조색 라인·바·리본 같은 장식 도형을 넣지 않는다 — 배경색과 타이포만으로 구성한다.
   문서 제목은 "${f.title}" Bold 26~32pt로 상단 1/3 지점 또는 정중앙, 부제는 제목의 50% 크기.${titleScaleNote}${frameNote}${ovalNote}
   하단에 작성자·날짜·소속(9pt). 표지에는 본문 내용을 넣지 않는다.${coverNote}
② 목차: 배경 ${P.sectionBg}, 글자 ${P.sectionText}. "목차" 헤더("${f.title}" Bold 18pt) 아래
   섹션 번호 + 제목 + 점선 리더(·····) + 페이지 번호(우측 정렬), 행간 넉넉하게.
③ 섹션 간지: 배경 ${P.sectionBg}에 대형 섹션 번호("01", ${P.accent}, 60pt급)와
   섹션명("${f.title}" Bold, ${P.sectionText})만 여백 있게 — 새 섹션이 시작될 때마다 삽입.
④ 본문: 배경 ${P.bg}. 섹션 제목은 "${f.title}" SemiBold 14~16pt.
   섹션 제목 표기 — ${secTitleSpec}
   (이 표기를 모든 섹션 제목에 동일하게 적용하고, 다른 장식을 섞지 않는다)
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

━━━ 인쇄 전제 (보고서는 출력해서 배포한다) ━━━
• 본문 페이지 배경은 ${P.bg}를 끝까지 유지하고, 페이지 전체를 덮는 큰 색 면을 깔지 않는다
• 본문 글자와 배경의 명도 대비를 4.5:1 이상 유지 — 회색조 출력에서도 읽혀야 한다
• 강조는 색 면 채우기보다 얇은 테두리·가로선·Bold로 처리한다

${scaleBlock}

${structureBlock}

${layoutBlock}

${colorBlock}

${fontBlock}

━━━ 타이포그래피 (크기 비율 반드시 유지) ━━━
• 문서 제목: "${f.title}" Bold
• 섹션 제목: "${f.title}" SemiBold — 본문의 1.4배 크기
• 본문: "${f.body}" Regular 10~11pt, 줄간격 165%, 좌측 정렬
• 캡션·주석: "${f.body}" 8~9pt, ${capColor} 색
• 강조: 본문 안에서는 Bold 또는 강조색 ${P.accent}, 밑줄 금지

━━━ 가독성 규격 (보고서는 읽히는 게 목적 — 아래 수치를 밑돌면 안 된다) ━━━
• 본문 줄간격 165% — **1.6 미만으로 좁히지 않는다.** 분량을 줄이려고 행간을 압축하는 것 금지
• 문단 사이 간격: 본문 한 줄 높이만큼(약 1.6em) 띄운다. 문단을 붙여쓰지 않는다
• 한 줄 길이: 한글 기준 40~45자. 이보다 길어지면 좌우 여백을 늘려서 행폭을 줄인다
• 자간: 0 또는 -0.01em. **한글 본문은 자간을 벌리지 않는다** (대문자 라벨·제목만 예외로 넓게)
• 제목과 그 아래 본문 사이: 본문 1.2줄 이상. 제목이 본문에 붙으면 위계가 무너진다
• 불릿 항목 사이: 0.6em. 항목 안에서 줄바꿈될 때도 줄간격 165% 유지
• 표 셀 안 줄간격은 140%, 셀 안쪽 여백은 상하 1.5mm 이상
• 빈 줄로 여백을 만들지 말고 문단 간격 값으로 처리한다

━━━ 요약·인용 박스 (한 가지 표기로 통일) ━━━
• 핵심 요약·인용·안내 박스는 ${calloutSpec}
• 문서 전체에서 이 표기 하나만 쓴다 — 박스마다 다른 스타일을 섞지 않는다
• 지정된 것 외의 장식(그림자·둥근 말풍선·아이콘 남발)을 더하지 않는다

${tableBlock}${codeNote}${bubbleNote}${diagNote}

${moodBlock}

${banBlock('• 차트는 강조색 ' + P.accent + ' + 보조 강조 ' + P.accent2 + ' 2색 이내, 3D 효과 금지')}

위 스펙만 따르면 결과물이 거의 동일하게 재현되어야 합니다. 표·차트·박스 등 모든 요소가 같은 컬러 시스템을 따릅니다.`;
  }

  if (t.docType === 'cv') {
    const C = SAMPLE.cv;
    return `[이력서 문서 디자인 요청]

당신은 채용 서류 디자이너입니다. 아래 스펙을 그대로 재현한 A4 세로 이력서 서식을 만들어주세요.
스타일: ${t.name} (${t.category}) · 용지: A4 세로, 여백 상하 18mm / 좌우 16mm, 1~2페이지

━━━ 인쇄 전제 (이력서는 출력해서 제출·검토된다) ━━━
• 배경은 ${P.bg}를 끝까지 유지하고 페이지를 덮는 색 면을 만들지 않는다
• 강조색 ${P.accent}는 항목명·게이지·구분선에만 — 전체 잉크 면적 10% 이내
• 흑백 출력에서도 항목 위계가 유지되도록 굵기·크기 차이로 위계를 먼저 만든다

━━━ 문서 구조 (순서 그대로) ━━━
① 문서 제목: "${C.docTitle}" — "${f.title}" Bold 18~20pt, 페이지 상단 중앙. 바로 아래 ${P.text} 굵은 가로선(1.5~2pt)
② 인적사항 블록: ${t.photo
  ? `좌측에 증명사진 자리(3:4 비율, 폭 28~32mm, ${P.line} 색 0.5pt 테두리), 우측에 이름과 정보`
  : `사진 없이 좌측 정렬 — 이름 아래에 정보를 바로 배치`}
   이름은 "${f.title}" Bold 16~18pt. 정보는 라벨/값 2열로 정렬 — 라벨(${capColor}) 폭을 고정하고 값의 좌측 시작선을 모두 맞춘다
   항목: ${C.info.map(([k]) => k).join(' · ')}
③ 이하 모든 섹션은 "좌측 항목명 / 우측 내용" 2단 고정 — 항목명 열 폭 20%, 내용 열 80%, 좌측 항목명의 시작선을 전부 맞춘다
   항목 순서: ${C.labels.join(' → ')}
   항목명 표기: ${/배경 라벨|배경 띠/.test(t.layoutGuide || '') ? `${P.accent} 배경 라벨(글자는 대비되는 색)` : /세로 바/.test(t.layoutGuide || '') ? `좌측 ${P.accent} 세로 바(3pt) + 볼드 텍스트` : /얇은 강조선|위에 강조색/.test(t.layoutGuide || '') ? `항목명 위 ${P.accent} 얇은 선(1.5pt) + 볼드 텍스트` : '볼드 텍스트만'}
④ 섹션 사이는 ${P.line} 색 얇은 가로선(0.5pt) 1개로만 구분 — 박스로 감싸지 않는다
⑤ 경력사항: 회사명 Bold 12~13pt(좌) + 재직기간(우, ${capColor} 9pt)을 같은 행에 양끝 정렬,
   그 아래 줄에 직무명(${capColor} 9pt), 그 아래 성과를 "–" 불릿으로 3~5개. 성과의 수치는 Bold
⑥ 자격증: 자격명(11pt) + 발급기관(${capColor} 8.5pt, 자격명 아래 줄) + 취득년월(우측 정렬)
⑦ 업무 스킬: 항목명 + 분류 라벨(${capColor} 8pt) + 우측에 막대 게이지
   게이지는 배경 바 ${P.line} 위에 ${P.accent} 채움, 높이 3~4pt, 모서리 각지게 — 퍼센트 숫자는 쓰지 않는다

${layoutBlock}

${colorBlock}

${fontBlock}

━━━ 타이포그래피 (크기 비율 반드시 유지) ━━━
• 문서 제목: "${f.title}" Bold 18~20pt, 자간 넓게
• 이름: "${f.title}" Bold 16~18pt
• 항목명(좌측 열): "${f.title}" Bold 11~12pt
• 본문·값: "${f.body}" Regular 10~10.5pt, 줄간격 155~165%
• 보조 정보(기관·기간·분류): "${f.body}" 8.5~9pt, ${capColor} 색
• 강조: 회사명·자격명·성과 수치만 Bold, 밑줄·형광펜 금지

━━━ 요약·인용 박스 (한 가지 표기로 통일) ━━━
• 핵심 요약·인용·안내 박스는 ${calloutSpec}
• 문서 전체에서 이 표기 하나만 쓴다 — 박스마다 다른 스타일을 섞지 않는다
• 지정된 것 외의 장식(그림자·둥근 말풍선·아이콘 남발)을 더하지 않는다

${tableBlock}

${moodBlock}

${banBlock('• 아이콘·이모지·프로필 배경 도형 사용 금지 — 서식의 정확함이 우선\n• 항목명 열의 시작선이 어긋나면 안 된다 (전 섹션 동일 좌표)')}

한 눈에 항목을 찾을 수 있는 정렬이 가장 중요합니다. 위 스펙만 따르면 결과물이 거의 동일하게 재현되어야 합니다.`;
  }

  if (t.docType === 'folio') {
    const F = SAMPLE.folio;
    const barNote = /무지개/.test(t.layoutGuide || '')
      ? `\n• 헤더 굵은 선 바로 아래에 무지개 그라데이션 얇은 바(2pt) 1줄 — 문서 전체에서 유일한 다색 요소`
      : '';
    return `[포트폴리오 문서 디자인 요청]

당신은 포트폴리오 에디토리얼 디자이너입니다. 아래 스펙을 그대로 재현한 A4 세로 포트폴리오를 만들어주세요.
스타일: ${t.name} (${t.category}) · 용지: A4 세로, 여백 상하 18mm / 좌우 16mm, 2~4페이지

━━━ 인쇄 전제 (포트폴리오는 출력본으로도 검토된다) ━━━
• 배경은 ${P.bg} 유지, 페이지를 덮는 색 면·배경 사진 금지
• 카드·박스는 ${P.surface} 연한 면 또는 ${P.line} 얇은 테두리로만 구획한다
• 강조색 ${P.accent}는 섹션 제목·표 헤더·태그·좌측 세로 바에만 사용

━━━ 문서 구조 (1페이지 순서 그대로) ━━━
① 헤더: 좌측에 "이름 + ${F.title}" ("${f.title}" Bold 22~26pt), 그 아래 한 줄 태그라인(${capColor}, 이탤릭 9.5pt)
   우측 같은 높이에 연락처·링크를 우측 정렬로 2~3줄(9pt) — 링크만 ${P.accent} 색
   ${t.photo
     ? '증명사진 포함: 헤더 안에 사진 자리(폭 20~26mm)를 두고 이름·태그라인과 하나의 블록으로 정렬한다'
     : '증명사진 없음: 사진 자리를 만들지 않는다. 헤더는 텍스트만으로 구성하고, 남는 폭은 여백으로 둔다 (빈 사각형·아바타 아이콘으로 채우지 않는다)'}
   아래에 ${P.text} 굵은 가로선(1.5pt)${barNote}
② 인트로 박스: 좌측에 ${P.accent} 세로 바(3pt) + ${P.surface} 배경, 안에 2~3줄 자기소개(10.5pt, 줄간격 160%)
③ 강점 카드 3분할: 가로 3등분, 각 카드에 소제목 Bold 11pt + 설명 2줄(9.5pt, ${capColor})
   카드는 ${/테두리로만|테두리만/.test(t.layoutGuide || '') ? `배경 없이 ${P.line} 얇은 테두리만` : `${P.surface} 배경면 + 모서리 라운드 ${/라운드|둥근/.test(t.layoutGuide || '') ? '8px' : '4px'}`}
④ 섹션 제목: "${f.title}" Bold 13~14pt + 아래 ${P.line} 얇은 밑선 — 모든 섹션에 동일 적용
⑤ 경력: 회사명 Bold(좌) + 기간(우, ${capColor})을 양끝 정렬, 그 아래 프로젝트 표
   표 헤더 [${F.projHead.join(' / ')}] — 배경 ${P.accent} + 글자 ${headTxt} Bold, 본문 행은 ${P.line} 가로선만
   표의 헤더·본문 모든 셀은 가운데 정렬 (좌측·우측 정렬 섞지 않는다)
⑥ 프로젝트: 카드 안에 프로젝트명 Bold(좌) + 기간(우), 한 줄 설명,
   그 아래 기술 스택을 작은 태그 칩으로 — 칩은 ${/테두리로만|테두리만/.test(t.layoutGuide || '') ? `${P.accent} 얇은 테두리 + 배경 없음` : `${P.surface} 배경 + ${P.accent} 글자`}, 모서리 둥글게, 8pt
⑦ 하단 푸터: 좌측 연락처 / 우측 최종 수정일 (${capColor} 8.5pt), 얇은 구분선 위

━━━ 콘텐츠 밀도 규칙 ━━━
• 한 페이지에 블록 4~6개 — 그 이상이면 다음 페이지로 넘긴다
• 프로젝트 설명은 "무엇을 / 어떻게 / 내가 한 것" 3요소를 한 줄씩
• 성과는 반드시 수치로, 수치는 Bold 처리

${layoutBlock}

${colorBlock}

${fontBlock}

━━━ 타이포그래피 (크기 비율 반드시 유지) ━━━
• 이름·문서 제목: "${f.title}" Bold 22~26pt
• 섹션 제목: "${f.title}" Bold 13~14pt
• 카드·프로젝트 제목: "${f.title}" Bold 11~12pt
• 본문: "${f.body}" Regular 10~10.5pt, 줄간격 160%
• 태그·푸터·보조 정보: "${f.body}" 8~9pt, ${capColor} 색

━━━ 요약·인용 박스 (한 가지 표기로 통일) ━━━
• 핵심 요약·인용·안내 박스는 ${calloutSpec}
• 문서 전체에서 이 표기 하나만 쓴다 — 박스마다 다른 스타일을 섞지 않는다
• 지정된 것 외의 장식(그림자·둥근 말풍선·아이콘 남발)을 더하지 않는다

${tableBlock}

${moodBlock}

${banBlock('• 배경 사진·워터마크·큰 아이콘 일러스트 금지 — 내용과 정렬로 보여준다\n• 태그 칩 색을 기술별로 다르게 칠하지 않는다 (한 가지 스타일로 통일)')}

읽는 사람이 30초 안에 "무엇을 만들었고 무엇을 기여했는지" 파악되어야 합니다. 위 스펙만 따르면 결과물이 거의 동일하게 재현되어야 합니다.`;
  }

  return `[슬라이드 디자인 요청 — NotebookLM/AI 슬라이드 생성용]

당신은 전문 프레젠테이션 디자이너입니다. 아래 스펙을 그대로 재현한 16:9 슬라이드를 만들어주세요.
스타일: ${t.name} (${t.category})

${scaleBlock}

${colorBlock}

${fontBlock}

━━━ 타이포그래피 (크기 비율 반드시 유지: 제목 2 : 본문 1 : 캡션 0.7) ━━━
• 슬라이드 제목: "${f.title}" Bold 32~40pt — 슬라이드당 1개
• 소제목: "${f.title}" SemiBold — 제목의 60% 크기
• 본문: "${f.body}" Regular 16~20pt, 줄간격 155% (1.5 미만 금지), 불릿은 3~5개 이내
• 캡션·출처: "${f.body}" — 본문의 70% 크기, ${capColor} 색

━━━ 중제목 표기 (모든 슬라이드 동일하게) ━━━
• ${secTitleSpec}
• 슬라이드마다 다른 표기를 섞지 않는다

━━━ 슬라이드별 디자인 규격 (해당 슬라이드를 만들 때만 적용) ━━━
※ 어떤 슬라이드를 만들지는 위 '분량 적응'이 정한다.
① 표지: ${coverBgDesc} + 글자 ${coverTextDesc}. 제목 + 부제, 텍스트 최소 — 강조색 라인·밑줄 바·리본 같은 장식 도형은 표지에 사용하지 않는다.${titleScaleNote}${frameNote}${ovalNote}${coverNote}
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

/* ================= 문서 옵션 UI (보고서 구성 / 이력서 사진) ================= */
const VOLUMES = {
  ppt:    [['auto','자동 — 내용 분량에 맞춰 AI가 판단 (권장)'],['brief','짧게 — 5~8장'],['standard','보통 — 10~15장'],['full','길게 — 18~30장']],
  report: [['auto','자동 — 내용 분량에 맞춰 AI가 판단 (권장)'],['brief','1~2장 — 표지·목차 없이 본문만'],['standard','3~8장 — 표지 + 본문'],['full','9장 이상 — 표지·목차·간지 전체']],
};
const CALLOUTS = [['bar','좌측 굵은 바 + 연한 배경'],['fill','연한 배경 면만'],['box','얇은 테두리만'],
  ['top','상단 굵은 선만'],['icon','좌측 아이콘 + 연한 배경'],['highlight','제목만 형광펜'],
  ['quote','큰 따옴표 인용구'],['label','좌측 라벨칸 + 우측 내용'],['plainline','위아래 선만 (박스 없음)']];
const TITLE_STYLES = [['auto','자동 — 템플릿 성격에 맞춰'],['rule','제목 아래 짧은 굵은 라인'],
  ['underline','제목 아래 얇은 밑줄'],['plain','장식 없이 크기·여백만'],['caps','위에 대문자 소자 라벨'],
  ['bar','좌측 세로 바'],['band','연한 배경 띠'],['mark','□ 기호 (공문서)'],
  ['bignum','큰 번호 01'],['roman','로마 숫자 I. II.']];
function titleSelect(el, v){
  return `<label style="margin-top:10px">중제목 표기</label><select name="${el.id}_title">`
    + TITLE_STYLES.map(([k, lb]) => `<option value="${k}"${(v || 'auto') === k ? ' selected' : ''}>${lb}</option>`).join('')
    + '</select>';
}
function calloutSelect(el, v){
  return `<label style="margin-top:10px">요약·인용 박스</label><select name="${el.id}_callout">`
    + CALLOUTS.map(([k, lb]) => `<option value="${k}"${(v || 'bar') === k ? ' selected' : ''}>${lb}</option>`).join('')
    + '</select>';
}
function volSelect(el, docType, v){
  const list = VOLUMES[docType]; if (!list) return '';
  return `<label>분량</label><select name="${el.id}_volume">`
    + list.map(([k, lb]) => `<option value="${k}"${(v || 'auto') === k ? ' selected' : ''}>${lb}</option>`).join('')
    + '</select>';
}
function renderDocOptions(el, docType, t){
  if (docType === 'report'){
    const v = t && t.structure === 'inline' ? 'inline' : 'cover';
    el.hidden = false;
    el.innerHTML = `<label>문서 구성</label>
      <div class="opt-row">
        <label class="opt"><input type="radio" name="${el.id}_structure" value="cover" ${v === 'cover' ? 'checked' : ''}> 커버페이지 + 목차 분리</label>
        <label class="opt"><input type="radio" name="${el.id}_structure" value="inline" ${v === 'inline' ? 'checked' : ''}> 제목 아래 바로 본문</label>
      </div>
      ${volSelect(el, 'report', t && t.volume)}${titleSelect(el, t && t.titleStyle)}${calloutSelect(el, t && t.calloutStyle)}`;
  } else if (docType === 'ppt'){
    el.hidden = false;
    el.innerHTML = volSelect(el, 'ppt', t && t.volume) + titleSelect(el, t && t.titleStyle);
  } else if (docType === 'cv' || docType === 'folio'){
    const v = !!(t && t.photo);
    const cs = (t && t.careerStyle) === 'bullet' ? 'bullet' : 'table';
    el.hidden = false;
    el.innerHTML = `<label>증명사진</label>
      <div class="opt-row">
        <label class="opt"><input type="radio" name="${el.id}_photo" value="no" ${!v ? 'checked' : ''}> 사진 없음</label>
        <label class="opt"><input type="radio" name="${el.id}_photo" value="yes" ${v ? 'checked' : ''}> 사진 포함</label>
      </div>`
      + (docType === 'folio' ? `<label style="margin-top:10px">경력·프로젝트 표기</label>
      <div class="opt-row">
        <label class="opt"><input type="radio" name="${el.id}_career" value="table" ${cs === 'table' ? 'checked' : ''}> 표로 정리</label>
        <label class="opt"><input type="radio" name="${el.id}_career" value="bullet" ${cs === 'bullet' ? 'checked' : ''}> 불릿으로 나열</label>
      </div>` : '') + calloutSelect(el, t && t.calloutStyle);
  } else {
    el.hidden = true; el.innerHTML = '';
  }
}
function readDocOptions(el, docType, target){
  const vs = el.querySelector(`select[name="${el.id}_volume"]`);
  if (vs) target.volume = vs.value;
  const cs2 = el.querySelector(`select[name="${el.id}_callout"]`);
  if (cs2) target.calloutStyle = cs2.value;
  const ts = el.querySelector(`select[name="${el.id}_title"]`);
  if (ts) target.titleStyle = ts.value;
  if (docType === 'report'){
    const r = el.querySelector(`input[name="${el.id}_structure"]:checked`);
    if (r) target.structure = r.value;
  } else if (docType === 'cv' || docType === 'folio'){
    const r = el.querySelector(`input[name="${el.id}_photo"]:checked`);
    if (r) target.photo = r.value === 'yes';
    const c = el.querySelector(`input[name="${el.id}_career"]:checked`);
    if (c) target.careerStyle = c.value;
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
    frame: has(/프레임|테두리 장식|액자|아치/) && !has(/타원/),
    oval: has(/타원|오벌/),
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
  // 표지 채움(밴드·사진)은 다른 텍스처보다 우선한다 — 배경 레이어가 겹치면 안 되므로 즉시 반환
  const cf = coverFillOf(t, kind);
  if (cf) return coverFillCSS(cf);
  const fullGrad = /전체 그라데이션|배경 전체/.test([t.texture, t.layoutGuide].join(' '));
  if (h.gradient && (fullGrad || kind === 'cover' || kind === 'slide-title')){
    s += `background-image:linear-gradient(135deg, ${bg}, ${mixHex(P.accent, bg, 0.45)});`;
  } else if (h.dots){
    // 도트는 "패턴"이 아니라 "종이 질감"으로 — 촘촘하고 아주 옅게 깔아 배경에 가라앉힌다.
    // (넓은 간격 + 진한 점은 하프톤 인쇄물처럼 보여 값싸 보인다)
    // 여기에 아주 약한 방사형 명암을 더해 평면이 아닌 깊이를 만든다.
    s += `background-image:radial-gradient(${hexToRgba(P.text, .07)} 0.12cqw, transparent 0.13cqw),`
       + `radial-gradient(120% 90% at 50% 0%, ${hexToRgba(P.bg, 0)} 40%, ${hexToRgba(P.text, .05)} 100%);`
       + `background-size:1.5cqw 1.5cqw, 100% 100%;`;
  } else if (h.grid){
    // 그리드도 한 톤 낮추고 간격을 넓혀 도면 느낌만 남긴다
    const g = hexToRgba(P.text, .07);
    s += `background-image:repeating-linear-gradient(0deg, transparent 0 9cqw, ${g} 9cqw calc(9cqw + 1px)),`
       + `repeating-linear-gradient(90deg, transparent 0 9cqw, ${g} 9cqw calc(9cqw + 1px));`;
  } else if (h.scan){
    s += `background-image:repeating-linear-gradient(0deg, transparent 0 3px, ${hexToRgba(P.text, .055)} 3px 4px);`;
  }
  return s;
}

/* ================= 미리보기 샘플 내용 — 모든 템플릿이 공유 =================
   템플릿을 나란히 놓고 비교할 때 "내용"이 아니라 "디자인"만 달라 보여야 한다.
   그래서 문구·숫자는 전부 여기 한 곳에서만 정의하고, 어떤 렌더러(일반·와이어프레임·
   터미널·에디터)든 이 값을 가져다 쓴다. 새 템플릿을 추가해도 손댈 필요 없다. */
const SAMPLE = {
  subtitle:    '프롬프트 스타일로 생성된 발표 자료',
  reportSub:   '2026 상반기 결산 및 하반기 전략',
  date:        '2026. 07',
  fullDate:    '2026. 07. 23',
  author:      '발표자 이름',
  reportBy:    '전략기획팀 · 홍길동',
  author2:     '홍길동',
  sections:    ['서론', '시장 분석', '전략 제안', '실행 계획'],
  slidePages:  ['03', '07', '14', '21'],
  docPages:    ['03', '05', '09', '12'],
  bodyTitle:   '1. 시장 분석',
  tableTitle:  '2. 분기 실적',
  sectionDesc: '보고 배경과 목적, 조사 범위를 정리합니다.',
  para:        '본 보고서는 2026년 상반기 실적을 분석하고 하반기 전략 방향을 제안합니다. 본문 글씨체와 줄간격 165%가 그대로 적용됩니다.',
  inlinePara:  '표지와 목차 없이 제목 아래 바로 본문이 시작되는 밀도 있는 구성입니다. 이번 주 핵심 성과를 요약합니다.',
  bullets:     ['핵심 메시지는 Bold로 강조', '불릿은 3~5개 이내로 간결하게', '수치 강조는 강조색 사용'],
  inlineBullets: ['신규 가입 12% 증가 — 목표 초과 달성', '이슈: 배송 지연 개선 필요'],
  calloutTitle: '핵심 요약',
  calloutBody: '전년 대비 매출 21% 성장, 하반기 신규 채널 확장이 주요 동력.',
  table:       { head:['구분', '1분기', '2분기'],
                 rows:[['매출', '120', '145'], ['비용', '80', '92']],
                 total:['이익', '40', '53'] },
  tableCap:    '표 1. 2026 상반기 실적 (단위: 억 원)',
  dept:        '전략기획팀',
  attach:      '${SAMPLE.attach}',
  // 서식 구획명·메타 라벨 — 렌더러마다 다른 말을 쓰지 않도록 여기서만 정의
  lb: { info:'기본 정보', body:'내용', kind:'보고 구분',
        author:'작성자', writeDate:'작성일', date:'일자', dept:'부서',
        to:'수신', greet:'담당자 귀하,', closing:'감사합니다.' },
  chart:       { cap:'분기별 매출 추이', bars:[52, 86, 44, 68], labels:['Q1', 'Q2', 'Q3', 'Q4'] },
  code:        [['const', 'deck', '=', 'buildSlides', '(data)'], 'deck.render(\'2026-H1\')', '// 코드 블록 스타일 — 라인넘버 포함'],

  // 이력서 — 항목 구성만 실제 양식을 따르고, 내용은 범용 자리표시 문구
  cv: {
    docTitle: '이력서',
    name: '홍길동',
    info: [['생년월일', '1996. 01. 01'], ['이메일', 'hong@example.com'],
           ['연락처', '010-0000-0000'], ['주소', '서울특별시 OO구']],
    labels: ['학력사항', '경력사항', '자격증', '어학', '업무 스킬'],
    edu: [['2015.03 – 2019.02', 'OO대학교 OO학과 졸업'], ['2012.03 – 2015.02', 'OO고등학교 졸업']],
    career: { company: '(주)OO', period: '2021.03 ~ 현재 (4년)', role: 'OO팀 · 대리',
      items: ['담당 업무 내용을 한 줄로 작성하는 영역입니다',
              '성과는 수치와 함께 기재합니다',
              '협업 범위와 본인 역할을 밝힙니다'] },
    certs: [['OO자격증 1급', 'OO협회', '2023.05'], ['OO능력시험', 'OO진흥원', '2022.11']],
    skills: [['문서 작성', 'OA', 90], ['협업 도구', 'Tool', 80], ['데이터 분석', 'Tool', 65]],
    // 레이아웃별로 더 필요한 항목들
    jobTitle: 'OO 직무',
    tagline: '한 줄 소개 문구가 들어가는 자리입니다',
    profile: '경력과 강점을 2~3문장으로 요약하는 영역입니다. 지원 직무와 이어지는 경험을 앞쪽에 배치합니다.',
    skillList: ['업무 역량 1', '업무 역량 2', '업무 역량 3', '업무 역량 4', '업무 역량 5', '업무 역량 6'],
    langs: [['영어', '상급'], ['제2외국어', '중급']],
    careers2: [['2021–현재', '(주)OO · OO팀', '담당 업무와 성과를 한 줄로'],
               ['2019–2021', '(주)OO · OO팀', '담당 업무와 성과를 한 줄로']],
    oath: '위에 기재한 사항은 사실과 다름없습니다.',
  },

  // 포트폴리오 — 블록 구성만 따르고, 내용은 범용 자리표시 문구
  folio: {
    title: 'Portfolio',
    tagline: '한 줄 소개 문구가 들어가는 자리입니다',
    links: ['hong@example.com', 'portfolio.example.com'],
    intro: '어떤 일을 해왔고 무엇을 잘하는지 2~3문장으로 요약하는 영역입니다. 읽는 사람이 먼저 알아야 할 것을 앞에 둡니다.',
    cards: [['강점 1', '짧은 설명을 한 줄로'], ['강점 2', '짧은 설명을 한 줄로'], ['강점 3', '짧은 설명을 한 줄로']],
    projHead: ['프로젝트', '내용', '기여'],
    projRows: [['프로젝트 A', '무엇을 만들었는지 한 줄', '담당 역할과 범위'],
               ['프로젝트 B', '무엇을 만들었는지 한 줄', '담당 역할과 범위'],
               ['프로젝트 C', '무엇을 만들었는지 한 줄', '담당 역할과 범위']],
    side: { name: '프로젝트 D', period: '2025.01 ~ 진행중',
            desc: '프로젝트를 한 줄로 설명하는 영역입니다',
            tags: ['도구 1', '도구 2', '도구 3', '도구 4'] },
    footer: 'Last update · 2026. 07',
  },
};

// 표지 제목 샘플 — 결과물처럼 보이도록. 제목 폰트가 한글 미지원(라틴 전용)이면 영문 샘플로 글씨체를 드러낸다
const KO_CAPABLE_FONTS = new Set(['Pretendard', 'Pretendard Variable', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Noto Serif KR',
  'Nanum Gothic', 'Nanum Myeongjo', 'Spoqa Han Sans', 'Black Han Sans', 'Jua', 'Gaegu', 'Gowun Dodum', 'Gowun Batang', 'Do Hyeon']);
function titleSample(t){
  const ko = KO_CAPABLE_FONTS.has(((t.fonts && t.fonts.title) || '').trim());
  // 구성(표지 유무)에 따라 제목이 달라지면 템플릿끼리 비교가 안 된다 — 하나로 통일
  if (t.docType === 'report') return ko ? '2026 상반기 실적 보고서' : 'Annual Report 2026';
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
    'first-inline':'00_report.md'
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
  return { cover:'slide-title', 'toc-page':'slide-toc', 'section-page':'slide-toc', 'body-page':'slide-body', 'first-inline':'slide-body', cv:'slide-body', folio:'slide-body' }[kind] || 'slide-body';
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
  // 내용은 SAMPLE에서 — 표현만 터미널 문법으로 바꾼다
  const pad = (s2, n) => esc(s2) + '&nbsp;'.repeat(Math.max(1, n - [...s2].length * 2));
  switch (normalizeKind(kind)){
    case 'slide-title': body = cmd('./present --start') +
      out('[' + esc(t.category).toUpperCase() + ' · PRESENTATION]', true) +
      `<div style="color:${P.text};${mono};font-weight:700;font-size:5.5cqw;margin:2cqw 0 1cqw">${esc(titleSample(t))}</div>` +
      out(esc(SAMPLE.subtitle), true) +
      out(esc(SAMPLE.date) + ' · ' + esc(SAMPLE.author), true) + cursor; break;
    case 'slide-toc': body = cmd('ls ./contents') +
      SAMPLE.sections.map((s2, i) => out(acc('0' + (i + 1)) + '&nbsp;&nbsp;' + esc(s2))).join('') + cursor; break;
    case 'slide-table': body = cmd('cat results.tsv') +
      out(acc(SAMPLE.table.head.map((c, i) => pad(c, i === 0 ? 12 : 10)).join(''))) +
      SAMPLE.table.rows.map(r => out(r.map((c, i) => pad(c, i === 0 ? 12 : 10)).join(''))).join('') + cursor; break;
    default: body = cmd('cat analysis.log') +
      SAMPLE.bullets.slice(0, 2).map(b => out('&gt; ' + esc(b))).join('') +
      SAMPLE.chart.bars.slice(0, 2).map((v, i) => {
        const on = Math.round(v / 10), off = 10 - on;
        return out(esc(SAMPLE.chart.labels[i]) + ' ' + acc('█'.repeat(on)) + '░'.repeat(off) + ' ' + v + '%');
      }).join('') + cursor;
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
        <div style="color:${P.text};${mono};font-size:2.6cqw;opacity:.7;margin-top:2.4cqw">${SAMPLE.subtitle}</div>
      </div>
      <div style="display:flex;justify-content:space-between;color:${cap2};${mono};font-size:2.2cqw"><span>${SAMPLE.date}</span><span>${SAMPLE.author}</span></div>`; break;
    // 내용은 SAMPLE 그대로, 표기만 와이어프레임 문법(대괄호 라벨·모노스페이스·실선)으로
    case 'slide-toc': body = lbl('[ CONTENTS ]', 3.4, P.text) +
      SAMPLE.sections.map((s2, i) => `<div style="display:flex;align-items:center;gap:2.4cqw;padding:2.2cqw 0.5cqw 1.6cqw;${hair}">
        <span style="color:${P.accent};${mono};font-size:2.4cqw">0${i + 1}</span>
        <span style="color:${P.text};${mono};font-size:2.5cqw;flex:1">${esc(s2)}</span>
        <span style="color:${cap2};${mono};font-size:2.2cqw">[${SAMPLE.slidePages[i]}]</span>
      </div>`).join(''); break;
    case 'slide-table': body = lbl('[ ' + esc(SAMPLE.tableTitle) + ' ]', 3.4, P.text) +
      `<div style="border:1px solid ${solid};margin-top:2.4cqw">
        <div style="display:flex;background:${softBar}">${SAMPLE.table.head.map(c => `<span style="flex:1;padding:1.7cqw;color:${P.text};${mono};font-size:2.1cqw;text-align:center">${esc(c)}</span>`).join('')}</div>
        ${SAMPLE.table.rows.concat([SAMPLE.table.total]).map(r => `<div style="display:flex;border-top:1px solid ${mixHex(P.text, P.bg, 0.18)}">${r.map(c => `<span style="flex:1;padding:1.7cqw;color:${cap2};${mono};font-size:2.1cqw;text-align:center">${esc(c)}</span>`).join('')}</div>`).join('')}
      </div>
      <div style="color:${cap2};${mono};font-size:2cqw;margin-top:1.4cqw">${esc(SAMPLE.tableCap)}</div>`; break;
    default: body = lbl('[ ' + esc(SAMPLE.bodyTitle) + ' ]', 3.4, P.text) +
      `<div style="display:flex;gap:4cqw;margin-top:2cqw">
        <div style="flex:1.1">${SAMPLE.bullets.map(b => `<div style="display:flex;gap:1.6cqw;margin-top:1.8cqw;color:${P.text};${mono};font-size:2.3cqw;line-height:1.5"><span style="color:${P.accent}">-</span><span>${esc(b)}</span></div>`).join('')}</div>
        <div style="flex:1;margin-top:2.2cqw">${xbox('[ ' + esc(SAMPLE.chart.cap) + ' ]', 19)}</div>
      </div>`;
  }
  // 리본은 pageRender가 최상위 레이어에 그린다
  return frame + `<div style="position:absolute;inset:6.5cqw;display:flex;flex-direction:column">${body}</div>`;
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
/* ================= 이력서 레이아웃 =================
   Desktop/자기계발/템플릿/이력서템플릿 의 서식들을 유형화한 것.
   label      — 좌측 항목명 / 우측 내용 2단 (실제 사용 중인 양식)
   form       — 「이력서」+이름 좌상단, 우상단 사진, 3열 표 서식, 하단 사실확인 문구
   sidebar    — 상단 헤더(원형 사진+대형 이름+직무) + 좌측 좁은 컬럼 / 우측 넓은 컬럼
   headerblock— 상단 회색 블록(태그라인+이름+정보+사진) + 영문 대문자 섹션명 3열 표
   elegant    — 상단 띠에 세리프 「이력서」+원형 사진, 섹션마다 굵은 상단선 3열 표, 하단 2단 */
function cvPageHTML(t, P){
  const f = t.fonts;
  const tf = `font-family:'${f.title}',Pretendard,sans-serif`;
  const bf = `font-family:'${f.body}',Pretendard,sans-serif`;
  const cap = mixHex(P.text, P.bg, 0.6);
  const soft = mixHex(P.text, P.bg, 0.12);
  const C = SAMPLE.cv;
  const layout = t.layout || 'label';
  const headTxt = luminance(P.accent) > 0.55 ? '#1a1a1a' : '#ffffff';
  const photo = (w, shape) => t.photo === false ? '' : `<div style="width:${w};${shape === 'circle' ? 'aspect-ratio:1;border-radius:50%;' : 'aspect-ratio:3/4;'}background:${P.surface};border:1px solid ${P.line};display:flex;align-items:center;justify-content:center;font-size:2cqw;color:${cap};${bf};flex-shrink:0;overflow:hidden">사진</div>`;
  const footer = (right) => `<div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;padding-top:2cqw;font-size:2cqw;color:${cap};${bf}"><span>${esc(C.name)}</span><span>${right}</span></div>`;

  if (layout === 'form'){
    // 3열 표 서식 — 항목명 / 라벨 / 값, 각 행 얇은 선
    const trow = (label, value, indent) => `
      <div style="display:flex;border-bottom:1px solid ${P.line};padding:1.1cqw 0">
        <span style="width:${indent ? 30 : 22}%;flex-shrink:0;font-size:2.2cqw;color:${cap};${bf}">${label}</span>
        <span style="flex:1;font-size:2.2cqw;color:${P.text};${bf}">${value}</span>
      </div>`;
    const sec = (name, rows) => `
      <div style="display:flex;gap:2.5cqw;margin-top:2.2cqw">
        <div style="width:22%;flex-shrink:0;border-top:0.5cqw solid ${P.accent};padding-top:1.1cqw;${tf};font-weight:700;font-size:2.4cqw;color:${P.text};letter-spacing:.08em">${name}</div>
        <div style="flex:1;border-top:0.5cqw solid ${P.text}">${rows}</div>
      </div>`;
    return `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:3cqw">
        <div>
          <div style="${tf};font-weight:300;font-size:5cqw;color:${soft};letter-spacing:.14em">${C.docTitle}</div>
          <div style="${tf};font-weight:800;font-size:6cqw;color:${P.text};margin-top:-0.6cqw">${C.name}</div>
        </div>
        ${photo('24%')}
      </div>
      ${sec('인 적 사 항', C.info.map(([k, v]) => trow(k, v)).join(''))}
      ${sec('학 력 사 항', C.edu.map(([d, s]) => trow(d, s)).join(''))}
      ${sec('직 장 경 력', trow('회사', C.career.company) + trow('직무 및 직급', C.career.role)
        + C.career.items.slice(0, 2).map(s => trow('', s, true)).join(''))}
      <div style="border-top:0.5cqw solid ${P.text};margin-top:2.4cqw;padding-top:1.2cqw;text-align:right;font-size:2cqw;color:${P.text};${bf}">${C.oath}</div>
      ${footer('1 / 2')}`;
  }

  if (layout === 'sidebar'){
    // 상단 헤더 + 좌측 좁은 컬럼 / 우측 넓은 컬럼, 섹션명은 영문 대문자 자간 넓게
    const secL = (txt) => `<div style="${tf};font-weight:800;font-size:2.5cqw;color:${P.text};letter-spacing:.22em;margin-top:2.6cqw">${txt}</div>`;
    const li = (s) => `<div style="display:flex;gap:1.2cqw;margin-top:0.9cqw;font-size:2cqw;line-height:1.45;color:${P.text};${bf}"><span style="color:${P.accent}">•</span><span>${s}</span></div>`;
    return `
      <div style="display:flex;align-items:center;gap:3.5cqw;background:${P.surface};margin:-7% -7% 0;padding:5% 7%">
        ${photo('22%', 'circle')}
        <div>
          <div style="${tf};font-weight:800;font-size:6cqw;color:${P.text};line-height:1.1">${C.name}</div>
          <div style="${bf};font-size:2.8cqw;color:${cap};margin-top:0.8cqw">${C.jobTitle}</div>
        </div>
      </div>
      <div style="display:flex;gap:3.5cqw;margin-top:3cqw;flex:1">
        <div style="width:34%;flex-shrink:0;border-right:1px solid ${P.line};padding-right:3cqw">
          ${secL('CONTACT')}
          ${C.info.slice(1).map(([, v]) => `<div style="font-size:2cqw;color:${P.text};margin-top:0.9cqw;${bf}">${v}</div>`).join('')}
          ${secL('SKILLS')}
          ${C.skillList.map(li).join('')}
          ${secL('LANGUAGE')}
          ${C.langs.map(([k, v]) => li(k + ' — ' + v)).join('')}
        </div>
        <div style="flex:1">
          ${secL('PROFILE')}
          <div style="font-size:2.1cqw;line-height:1.65;color:${P.text};margin-top:1cqw;${bf}">${C.profile}</div>
          ${secL('EXPERIENCE')}
          ${C.careers2.map(([d, co, desc]) => `
            <div style="margin-top:1.6cqw">
              <div style="${tf};font-weight:700;font-size:2.2cqw;color:${P.text}">${co}</div>
              <div style="font-size:2cqw;color:${cap};${bf}">${d}</div>
              <div style="font-size:2cqw;color:${P.text};opacity:.9;margin-top:0.5cqw;${bf}">${desc}</div>
            </div>`).join('')}
          ${secL('EDUCATION')}
          ${C.edu.map(([d, s]) => `<div style="margin-top:1.2cqw"><div style="${tf};font-weight:700;font-size:2.1cqw;color:${P.text}">${s}</div><div style="font-size:2cqw;color:${cap};${bf}">${d}</div></div>`).join('')}
        </div>
      </div>`;
  }

  if (layout === 'headerblock'){
    // 상단 색 블록 안에 태그라인+이름+정보+사진, 아래는 영문 섹션명 + 3열 중앙정렬 표
    const r3 = (a, b, c) => `<div style="display:flex;border-bottom:1px solid ${P.line};padding:1.2cqw 0;font-size:2.1cqw;${bf}">
      <span style="flex:1;text-align:center;color:${P.text}">${a}</span>
      <span style="flex:1.3;text-align:center;color:${P.text}">${b}</span>
      <span style="flex:1;text-align:center;color:${cap}">${c}</span></div>`;
    const sec = (name, rows) => `<div style="display:flex;gap:2.5cqw;margin-top:2.6cqw">
      <div style="width:20%;flex-shrink:0;${tf};font-weight:800;font-size:2.2cqw;color:${P.text};letter-spacing:.12em;padding-top:1.2cqw">${name}</div>
      <div style="flex:1">${rows}</div></div>`;
    return `
      <div style="background:${P.surface};margin:-7% -7% 0;padding:5.5% 7%;display:flex;justify-content:space-between;gap:3cqw;align-items:flex-start">
        <div style="flex:1">
          <div style="${bf};font-size:2.3cqw;color:${P.text};opacity:.85">${C.tagline}</div>
          <div style="${tf};font-weight:800;font-size:5.4cqw;color:${P.text};margin-top:0.6cqw">${C.name} <span style="font-weight:400;font-size:3.4cqw">입니다.</span></div>
          <div style="margin-top:1.8cqw">${C.info.map(([k, v]) => `<div style="display:flex;gap:1.6cqw;font-size:2cqw;line-height:1.75;${bf}"><span style="width:22%;font-weight:700;color:${P.text};flex-shrink:0">${k}</span><span style="color:${cap}">${v}</span></div>`).join('')}</div>
        </div>
        ${photo('26%')}
      </div>
      ${sec('EDUCATION', C.edu.map(([d, s]) => r3(s.split(' ')[0], s, d)).join(''))}
      ${sec('EXPERIENCE', C.careers2.map(([d, co, desc]) => r3(co.split(' · ')[0] + '<br>(' + d + ')', desc, co.split(' · ')[1] || '')).join(''))}
      ${sec('CERTIFICATE', C.certs.map(([n, org, d]) => r3(n, org, d)).join(''))}
      ${footer('1 / 2')}`;
  }

  if (layout === 'elegant'){
    // 상단 띠 + 세리프 제목 + 원형 사진, 섹션마다 굵은 상단선, 하단 2단 분할
    const sec = (name, rows) => `
      <div style="${tf};font-weight:700;font-size:2.8cqw;color:${P.text};margin-top:2.8cqw">${name}</div>
      <div style="border-top:0.4cqw solid ${P.accent};margin-top:1cqw">${rows}</div>`;
    const r3 = (a, b, c) => `<div style="display:flex;border-bottom:1px solid ${P.line};padding:1.1cqw 0;font-size:2.1cqw;${bf}">
      <span style="flex:1;text-align:center;font-weight:700;color:${P.text}">${a}</span>
      <span style="flex:1.5;text-align:center;color:${P.text}">${b}</span>
      <span style="flex:1;text-align:center;color:${cap}">${c}</span></div>`;
    const half = (name, rows) => `<div style="flex:1">
      <div style="${tf};font-weight:700;font-size:2.5cqw;color:${P.text}">${name}</div>
      <div style="border-top:0.35cqw solid ${P.accent};margin-top:0.8cqw">${rows}</div></div>`;
    const r2 = (a, b) => `<div style="display:flex;border-bottom:1px solid ${P.line};padding:1cqw 0;font-size:2cqw;${bf}">
      <span style="flex:1.4;text-align:center;font-weight:700;color:${P.text}">${a}</span>
      <span style="flex:1;text-align:center;color:${cap}">${b}</span></div>`;
    return `
      <div style="background:${P.surface};margin:-7% -7% 0;padding:4.5% 7% 3.5%;position:relative">
        <div style="${tf};font-weight:400;font-size:6cqw;color:${P.text};letter-spacing:.06em">${C.docTitle}</div>
        <div style="position:absolute;right:7%;top:22%;width:22%">${photo('100%', 'circle')}</div>
      </div>
      <div style="margin-top:2.6cqw">
        <div style="${tf};font-weight:700;font-size:3.6cqw;color:${P.text}">${C.name}</div>
        ${C.info.slice(1).map(([k, v]) => `<div style="font-size:2.1cqw;color:${cap};margin-top:0.7cqw;${bf}">${k} : ${v}</div>`).join('')}
      </div>
      ${sec('교육사항', C.edu.map(([d, s]) => r3(s.includes('대학') ? '대학교' : '학점은행제', s, d)).join(''))}
      ${sec('경력사항', C.careers2.map(([d, co, desc]) => r3(d, co, desc)).join(''))}
      <div style="display:flex;gap:3.5cqw;margin-top:2.8cqw">
        ${half('언어 능력', C.langs.map(([k, v]) => r2(k, v)).join(''))}
        ${half('자격증', C.certs.map(([n, , d]) => r2(n.split(' ')[0], d)).join(''))}
      </div>
      ${footer('1 / 2')}`;
  }

  if (layout === 'editorial'){
    // 편집 디자인식 비대칭 — 좌측을 크게 비우고 측주를 두고, 본문은 좁은 행폭으로
    const rule = (w, c) => `<div style="height:${w}cqw;background:${c || P.text}"></div>`;
    const tiny = (txt) => `<div style="font-size:1.8cqw;letter-spacing:.34em;text-transform:uppercase;color:${cap};${bf}">${txt}</div>`;
    // 좌측 측주 / 우측 본문 — 7:3 비대칭
    const sec = (label, note, content) => `
      <div style="display:flex;gap:4cqw;margin-top:3.4cqw">
        <div style="width:30%;flex-shrink:0;text-align:right">
          ${tiny(label)}
          ${note ? `<div style="font-size:1.9cqw;color:${cap};margin-top:0.6cqw;line-height:1.5;${bf}">${note}</div>` : ''}
        </div>
        <div style="flex:1;border-left:1px solid ${P.line};padding-left:4cqw">${content}</div>
      </div>`;
    return `
      ${tiny('Curriculum Vitae')}
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:3cqw;margin-top:1.2cqw">
        <div style="${tf};font-weight:400;font-size:9.5cqw;line-height:0.95;color:${P.text};letter-spacing:-.02em">${C.name}</div>
        ${t.photo === false ? '' : photo('16%')}
      </div>
      <div style="margin-top:2cqw">${rule(0.5)}<div style="height:0.5cqw"></div>${rule(0.12, P.line)}</div>
      <div style="display:flex;gap:4cqw;margin-top:2.2cqw">
        <div style="width:30%;flex-shrink:0;text-align:right">${tiny(C.jobTitle)}</div>
        <div style="flex:1;border-left:1px solid ${P.line};padding-left:4cqw">
          <div style="font-size:2.2cqw;line-height:1.75;color:${P.text};${bf};max-width:88%">${C.profile}</div>
        </div>
      </div>
      ${sec('Contact', '', C.info.slice(1).map(([k, v]) => `<div style="font-size:2.1cqw;line-height:1.7;color:${P.text};${bf}"><span style="color:${cap}">${k}</span>&nbsp;&nbsp;${v}</div>`).join(''))}
      ${sec('Experience', C.careers2.map(([d]) => d).join('<br>'), C.careers2.map(([, co, desc]) => `
        <div style="margin-bottom:1.8cqw">
          <div style="${tf};font-weight:700;font-size:2.5cqw;color:${P.text}">${co}</div>
          <div style="font-size:2.1cqw;color:${P.text};opacity:.85;margin-top:0.4cqw;line-height:1.6;${bf};max-width:92%">${desc}</div>
        </div>`).join(''))}
      ${sec('Education', C.edu.map(([d]) => d.split(' – ')[0]).join('<br>'), C.edu.map(([, s]) => `<div style="font-size:2.1cqw;line-height:1.7;color:${P.text};${bf}">${s}</div>`).join(''))}
      ${sec('Skills', '', `<div style="font-size:2.1cqw;line-height:1.8;color:${P.text};${bf}">${C.skillList.join(' · ')}</div>`)}
      ${footer('')}`;
  }

  if (layout === 'letterpress'){
    // 활판 인쇄 느낌 — 종이 톤, 굵기 다른 규칙선 혼용, 점선 리더, 대문자 자간
    const dotted = (l, r) => `<div style="display:flex;align-items:baseline;gap:1cqw;font-size:2.2cqw;${bf};margin-top:1.1cqw">
      <span style="color:${P.text}">${l}</span>
      <span style="flex:1;border-bottom:1px dotted ${mixHex(P.text, P.bg, 0.45)};transform:translateY(-0.3cqw)"></span>
      <span style="color:${cap}">${r}</span></div>`;
    const sec = (name) => `<div style="display:flex;align-items:center;gap:2cqw;margin-top:3cqw">
      <span style="width:4cqw;height:1px;background:${P.accent}"></span>
      <span style="${tf};font-weight:700;font-size:2.5cqw;letter-spacing:.28em;color:${P.text}">${name}</span>
      <span style="flex:1;height:1px;background:${P.line}"></span></div>`;
    return `
      <div style="height:0.7cqw;background:${P.text}"></div>
      <div style="height:0.18cqw;background:${P.text};margin-top:0.5cqw"></div>
      <div style="text-align:center;${tf};font-weight:400;font-size:5.2cqw;letter-spacing:.42em;color:${P.text};margin:2.4cqw 0 1.4cqw;text-indent:.42em">${C.docTitle}</div>
      <div style="height:0.18cqw;background:${P.text}"></div>
      <div style="display:flex;gap:3.5cqw;align-items:flex-start;margin-top:3cqw">
        ${t.photo === false ? '' : photo('19%')}
        <div style="flex:1">
          <div style="${tf};font-weight:700;font-size:4.4cqw;color:${P.text};letter-spacing:.06em">${C.name}</div>
          <div style="font-size:2cqw;color:${cap};letter-spacing:.16em;text-transform:uppercase;margin-top:0.6cqw;${bf}">${C.jobTitle}</div>
          <div style="margin-top:1.4cqw">${C.info.slice(1).map(([k, v]) => dotted(k, v)).join('')}</div>
        </div>
      </div>
      ${sec('학력')}
      ${C.edu.map(([d, s]) => dotted(s, d)).join('')}
      ${sec('경력')}
      ${C.careers2.map(([d, co, desc]) => dotted(co + ' <span style="color:' + cap + '">— ' + desc + '</span>', d)).join('')}
      ${sec('자격')}
      ${C.certs.map(([n, org, d]) => dotted(n + ' <span style="color:' + cap + '">(' + org + ')</span>', d)).join('')}
      <div style="margin-top:auto;display:flex;justify-content:flex-end;align-items:center;gap:2.4cqw;padding-top:3cqw">
        <span style="font-size:2cqw;color:${P.text};${bf}">${C.oath}</span>
        <span style="width:9cqw;height:9cqw;border:1px dashed ${mixHex(P.text, P.bg, 0.4)};border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.7cqw;color:${cap};${bf}">(인)</span>
      </div>`;
  }

  if (layout === 'typewriter'){
    // 관공서 괘선 서식 + 타이프라이터 — 모든 칸에 실선, 전체 모노스페이스
    const mono = `font-family:ui-monospace,'Courier New',Menlo,monospace`;
    const cell = (label, value, lw) => `
      <div style="display:flex;border-bottom:1px solid ${P.line}">
        <span style="width:${lw || 24}%;flex-shrink:0;background:${P.surface};border-right:1px solid ${P.line};padding:1.2cqw 1.6cqw;font-size:2.1cqw;color:${P.text};${mono}">${label}</span>
        <span style="flex:1;padding:1.2cqw 1.6cqw;font-size:2.1cqw;color:${P.text};${mono}">${value}</span>
      </div>`;
    const band = (name) => `<div style="background:${P.text};color:${P.bg};padding:0.9cqw 1.6cqw;font-size:2.1cqw;letter-spacing:.2em;${mono};margin-top:2.4cqw">${name}</div>`;
    return `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:2cqw">
        <div style="${mono};font-size:5cqw;letter-spacing:.5em;color:${P.text};text-indent:.5em">${C.docTitle}</div>
        ${t.photo === false ? '' : `<div style="width:17%;flex-shrink:0"><div style="aspect-ratio:3/4;border:1px solid ${P.text};display:flex;align-items:center;justify-content:center;font-size:1.8cqw;color:${cap};${mono};text-align:center">사진<br>(3×4)</div></div>`}
      </div>
      <div style="height:0.5cqw;background:${P.text};margin-top:1.2cqw"></div>
      <div style="height:0.16cqw;background:${P.text};margin-top:0.4cqw"></div>
      ${band('인 적 사 항')}
      <div style="border:1px solid ${P.line};border-bottom:none">
        ${cell('성명', C.name)}${C.info.map(([k, v]) => cell(k, v)).join('')}
      </div>
      ${band('학 력 사 항')}
      <div style="border:1px solid ${P.line};border-bottom:none">
        ${C.edu.map(([d, s]) => cell(d, s, 34)).join('')}
      </div>
      ${band('경 력 사 항')}
      <div style="border:1px solid ${P.line};border-bottom:none">
        ${C.careers2.map(([d, co, desc]) => cell(d, co + ' / ' + desc, 34)).join('')}
      </div>
      <div style="margin-top:auto;padding-top:2.6cqw;text-align:right;${mono};font-size:2.1cqw;color:${P.text}">
        <div>${C.oath}</div>
        <div style="margin-top:1.6cqw">${SAMPLE.fullDate}</div>
        <div style="margin-top:1cqw">작성자 ${C.name} <span style="display:inline-block;width:14cqw;border-bottom:1px solid ${P.text}"></span></div>
      </div>`;
  }

  if (layout === 'numbered'){
    // 상단 연강조색 블록(원형 사진 + 태그라인 + 「OOO 입니다」) + 번호 붙은 섹션 + 도넛 게이지
    const tint = mixHex(P.accent, P.bg, 0.14);
    const sec = (no, name, inner) => `
      <div style="margin-top:2.6cqw">
        <div style="display:flex;align-items:baseline;gap:1.2cqw">
          <span style="${tf};font-weight:800;font-size:2.5cqw;color:${P.accent}">${no}</span>
          <span style="${tf};font-weight:800;font-size:2.5cqw;color:${P.text}">${name}</span>
        </div>
        <div style="border-top:1px solid ${P.line};margin-top:0.9cqw;padding-top:1.4cqw">${inner}</div>
      </div>`;
    const subL = (txt) => `<div style="${tf};font-weight:700;font-size:2.1cqw;color:${P.accent};letter-spacing:.04em">${txt}</div>`;
    // 도넛 게이지 — 막대 게이지만 쓰면 다른 이력서와 구분이 안 된다
    const donut = ([nm, , v]) => `
      <div style="text-align:center;flex:1">
        <div style="width:10.5cqw;aspect-ratio:1;border-radius:50%;margin:0 auto;background:conic-gradient(${P.accent} ${v}%, ${tint} 0);display:flex;align-items:center;justify-content:center">
          <span style="width:70%;aspect-ratio:1;border-radius:50%;background:${P.bg};display:flex;align-items:center;justify-content:center;font-size:2cqw;font-weight:700;color:${P.text};${bf}">${v}%</span>
        </div>
        <div style="font-size:1.9cqw;color:${cap};margin-top:0.7cqw;${bf}">${nm}</div>
      </div>`;
    const dot = (k, v) => `<div style="display:flex;align-items:flex-start;gap:1.2cqw;font-size:2.1cqw;line-height:1.6;margin-top:0.9cqw;${bf}">
      <span style="width:2.4cqw;height:2.4cqw;border-radius:50%;background:${P.accent};flex-shrink:0;margin-top:0.3cqw"></span>
      <span><span style="color:${cap}">${k}</span> <span style="color:${P.text}">${v}</span></span></div>`;
    const li = (s) => `<div style="font-size:2.1cqw;line-height:1.7;color:${P.text};${bf}">${s}</div>`;
    const half = (inner) => `<div style="flex:1">${inner}</div>`;
    return `
      <div style="background:${tint};margin:-7% -7% 0;padding:5% 7%;display:flex;align-items:center;gap:3.5cqw">
        ${photo('21%', 'circle')}
        <div style="flex:1">
          <div style="${bf};font-size:2.5cqw;font-weight:700;color:${P.accent}">${C.tagline}</div>
          <div style="${tf};font-weight:800;font-size:6.2cqw;color:${P.text};line-height:1.15;margin-top:0.4cqw">${C.name} <span style="font-weight:400;font-size:3.8cqw">입니다</span></div>
        </div>
      </div>
      ${sec('01', SAMPLE.lb.info, `<div style="display:flex;gap:3cqw">
        ${half(C.info.slice(0, 2).map(([k, v]) => dot(k, v)).join(''))}
        ${half(C.info.slice(2).map(([k, v]) => dot(k, v)).join(''))}
      </div>`)}
      ${sec('02', C.labels[4], `<div style="display:flex;gap:3.5cqw;align-items:center">
        <div style="flex:1.1">${subL('SKILLS')}<div style="margin-top:0.8cqw">${C.skillList.slice(0, 4).map(li).join('')}</div></div>
        <div style="flex:1">${subL('TOOLS')}<div style="display:flex;gap:1.4cqw;margin-top:1.2cqw">${C.skills.map(donut).join('')}</div></div>
      </div>`)}
      ${sec('03', C.labels[0] + ' 및 ' + C.labels[2], `<div style="display:flex;gap:3.5cqw">
        <div style="flex:1">${subL(C.labels[0])}<div style="margin-top:0.8cqw">${C.edu.map(([d, s]) => li(s + `<br><span style="color:${cap};font-size:1.9cqw">${d}</span>`)).join('')}</div></div>
        <div style="flex:1">${subL(C.labels[2])}<div style="margin-top:0.8cqw">${C.certs.map(([n, org, d]) => li(`${d} | ${n} <span style="color:${cap}">(${org})</span>`)).join('')}</div></div>
      </div>`)}
      ${sec('04', C.labels[1], `<div style="display:flex;gap:3.5cqw">
        ${C.careers2.map(([d, co, desc]) => `<div style="flex:1">
          ${subL(co)}
          <div style="font-size:1.9cqw;color:${cap};margin-top:0.4cqw;${bf}">${d}</div>
          <div style="font-size:2.1cqw;line-height:1.65;color:${P.text};margin-top:0.8cqw;${bf}">${desc}</div>
        </div>`).join('')}
      </div>`)}
      ${footer('1 / 2')}`;
  }

  // label — 좌측 항목명 / 우측 내용 2단 (기본, 실제 사용 중인 양식)
  const src = [(t.characteristics || []).join(' '), t.layoutGuide || ''].join(' ');
  const labelStyle = /배경 라벨|배경 띠/.test(src) ? 'fill' : /세로 바/.test(src) ? 'bar'
    : /얇은 강조선|위에 강조색/.test(src) ? 'rule' : 'plain';
  const secLabel = (txt) => {
    const base = `${tf};font-weight:700;font-size:2.7cqw;color:${P.text};`;
    if (labelStyle === 'fill') return `<div style="${base}background:${P.accent};color:${headTxt};padding:0.7cqw 1.4cqw;border-radius:0.4cqw;display:inline-block">${txt}</div>`;
    if (labelStyle === 'bar')  return `<div style="${base}border-left:0.8cqw solid ${P.accent};padding-left:1.4cqw">${txt}</div>`;
    if (labelStyle === 'rule') return `<div style="${base}border-top:0.5cqw solid ${P.accent};padding-top:1cqw">${txt}</div>`;
    return `<div style="${base}">${txt}</div>`;
  };
  const row = (label, content, first) => `
    <div style="display:flex;gap:3cqw;padding:${first ? '2.4cqw' : '2.8cqw'} 0 2.4cqw;${first ? '' : `border-top:1px solid ${P.line};`}">
      <div style="width:20%;flex-shrink:0">${secLabel(label)}</div>
      <div style="flex:1">${content}</div>
    </div>`;
  const kv = (k, v) => `<div style="display:flex;gap:2cqw;font-size:2.4cqw;line-height:1.9;${bf}">
    <span style="width:26%;color:${cap};flex-shrink:0">${k}</span><span style="color:${P.text}">${v}</span></div>`;
  const gauge = ([nm, kind2, v]) => `
    <div style="display:flex;align-items:center;gap:1.6cqw;margin-top:1.4cqw;font-size:2.3cqw;${bf}">
      <span style="color:${P.text};width:42%;flex-shrink:0">${nm} <span style="color:${cap};font-size:1.9cqw">${kind2}</span></span>
      <span style="flex:1;height:0.8cqw;background:${P.line};position:relative">
        <span style="position:absolute;inset:0 auto 0 0;width:${v}%;background:${P.accent}"></span></span>
    </div>`;
  return `
    <div style="text-align:center;${tf};font-weight:800;font-size:4.6cqw;color:${P.text};letter-spacing:.1em">${C.docTitle}</div>
    <div style="height:0.6cqw;background:${P.text};margin:1.6cqw 0 3cqw"></div>
    <div style="display:flex;gap:3.5cqw;align-items:flex-start">
      ${photo('22%')}
      <div style="flex:1">
        <div style="${tf};font-weight:700;font-size:4.2cqw;color:${P.text};margin-bottom:1.4cqw">${C.name}</div>
        ${C.info.map(([k, v]) => kv(k, v)).join('')}
      </div>
    </div>
    ${row(C.labels[0], C.edu.map(([d, s]) => `<div style="display:flex;gap:2.4cqw;font-size:2.4cqw;line-height:1.9;${bf}"><span style="color:${cap};width:42%;flex-shrink:0">${d}</span><span style="color:${P.text}">${s}</span></div>`).join(''), false)}
    ${row(C.labels[1], `
      <div style="display:flex;justify-content:space-between;align-items:baseline;${bf}">
        <span style="font-weight:700;font-size:2.7cqw;color:${P.text}">${C.career.company}</span>
        <span style="font-size:2.2cqw;color:${cap}">${C.career.period}</span>
      </div>
      <div style="font-size:2.2cqw;color:${cap};margin-top:0.4cqw;${bf}">${C.career.role}</div>
      ${C.career.items.map(s => `<div style="display:flex;gap:1.4cqw;margin-top:1.2cqw;font-size:2.3cqw;line-height:1.5;color:${P.text};${bf}"><span style="color:${P.accent}">–</span><span>${s}</span></div>`).join('')}`, false)}
    ${row(C.labels[4], C.skills.map(gauge).join(''), false)}
    ${footer('1 / 2')}`;
}

/* ================= 포트폴리오 레이아웃 =================
   이력서와 같은 서식 계열을 포트폴리오에도 적용한다.
   standard   — 헤더 → 인트로 박스 → 3분할 강점 카드 → 경력 표 → 프로젝트 카드
   sidebar    — 상단 헤더 + 좌측 좁은 컬럼(연락처·강점·도구) / 우측 넓은 컬럼(소개·프로젝트)
   headerblock— 상단 색 블록(이름·태그라인·링크) + 영문 대문자 섹션명 + 3열 표
   elegant    — 상단 띠에 세리프 제목 + 원형 사진, 섹션마다 굵은 상단선 + 표, 하단 2단 */
function folioPageHTML(t, P){
  const f = t.fonts;
  const tf = `font-family:'${f.title}',Pretendard,sans-serif`;
  const bf = `font-family:'${f.body}',Pretendard,sans-serif`;
  const cap = mixHex(P.text, P.bg, 0.6);
  const headTxt = luminance(P.accent) > 0.55 ? '#1a1a1a' : '#ffffff';
  const F = SAMPLE.folio, C = SAMPLE.cv;
  const layout = t.layout || 'standard';
  const src2 = [(t.characteristics || []).join(' '), t.layoutGuide || ''].join(' ');
  const cardOutline = /테두리로만|테두리만/.test(src2);
  const radius = /라운드|둥근/.test(src2) ? 1.2 : 0.5;
  const chip = (s2) => cardOutline
    ? `<span style="font-size:1.9cqw;color:${P.text};border:1px solid ${P.accent};border-radius:999px;padding:0.3cqw 1.2cqw;${bf}">${s2}</span>`
    : `<span style="font-size:1.9cqw;color:${P.accent};background:${P.surface};border-radius:0.4cqw;padding:0.4cqw 1.2cqw;${bf}">${s2}</span>`;
  const card = (inner, grow) => `<div style="${grow ? 'flex:1;' : ''}${cardOutline ? `border:1px solid ${P.line};` : `background:${P.surface};`}border-radius:${radius}cqw;padding:1.8cqw 2cqw">${inner}</div>`;
  // 경력·프로젝트 표기 — 표가 기본이지만 불릿형이 더 자연스러운 경우도 많다
  const projBullets = () => F.projRows.map(r => `
    <div style="display:flex;gap:1.6cqw;margin-top:1.4cqw;${bf}">
      <span style="color:${P.accent};flex-shrink:0;font-size:2.2cqw">•</span>
      <span style="font-size:2.2cqw;line-height:1.6;color:${P.text}">
        <b>${r[0]}</b> — ${r[1]}<br><span style="color:${cap};font-size:2cqw">${r[2]}</span>
      </span></div>`).join('');
  const projBlock = (center, wrap) => t.careerStyle === 'bullet' ? projBullets() : projTable(center, wrap);
  const projTable = (center, wrap) => `
    <div class="pv-table${center ? ' center' : ''}${wrap ? ' wrap' : ''}" style="${bf};margin-top:1.4cqw">
      <div class="pv-tr head" style="background:${P.accent};color:${headTxt}">${F.projHead.map(c => `<span>${c}</span>`).join('')}</div>
      ${F.projRows.map(r => `<div class="pv-tr body" style="color:${P.text};border-color:${P.line}">${r.map(c => `<span>${c}</span>`).join('')}</div>`).join('')}
    </div>`;
  // 인트로 박스도 콜아웃 스타일 체계를 따른다 (전부 좌측 바면 다 똑같아 보인다)
  const introBox = (txt) => {
    const st = t.calloutStyle || 'bar';
    const base = `font-size:2.3cqw;line-height:1.65;color:${P.text};${bf}`;
    if (st === 'box')       return `<div style="border:1px solid ${P.line};padding:1.8cqw 2.2cqw;margin-top:2.4cqw;${base}">${txt}</div>`;
    if (st === 'fill')      return `<div style="background:${P.surface};padding:1.8cqw 2.2cqw;margin-top:2.4cqw;border-radius:1.2cqw;${base}">${txt}</div>`;
    if (st === 'top')       return `<div style="border-top:0.5cqw solid ${P.accent};padding-top:1.4cqw;margin-top:2.4cqw;${base}">${txt}</div>`;
    if (st === 'quote')     return `<div style="display:flex;gap:1.8cqw;margin-top:2.4cqw"><span style="${tf};font-size:6cqw;line-height:0.75;color:${mixHex(P.accent, P.bg, 0.55)}">"</span><span style="${base};font-style:italic">${txt}</span></div>`;
    if (st === 'plainline') return `<div style="margin-top:2.4cqw;padding:1.4cqw 0;border-top:1px solid ${P.line};border-bottom:1px solid ${P.line};${base}">${txt}</div>`;
    if (st === 'highlight') return `<div style="margin-top:2.4cqw;${base};border-left:none">${txt}</div>`;
    return `<div style="background:${cardOutline ? 'transparent' : P.surface};border-left:0.8cqw solid ${P.accent};padding:1.8cqw 2.2cqw;margin-top:2.4cqw;${base}">${txt}</div>`;
  };
  const foot = () => `<div style="margin-top:auto;display:flex;justify-content:space-between;padding-top:2cqw;font-size:2cqw;color:${cap};${bf}"><span>${F.links[0]}</span><span>${F.footer}</span></div>`;
  // 포트폴리오는 사진 없음이 기본 — t.photo가 켜져 있을 때만 그린다
  const photo = (w, shape) => !t.photo ? ''
    : `<div style="width:${w};${shape === 'circle' ? 'aspect-ratio:1;border-radius:50%;' : 'aspect-ratio:3/4;'}background:${P.surface};border:1px solid ${P.line};display:flex;align-items:center;justify-content:center;font-size:2cqw;color:${cap};${bf};flex-shrink:0">사진</div>`;

  if (layout === 'sidebar'){
    const secL = (txt) => `<div style="${tf};font-weight:800;font-size:2.4cqw;color:${P.text};letter-spacing:.2em;margin-top:2.6cqw">${txt}</div>`;
    return `
      <div style="display:flex;align-items:center;gap:3.5cqw;background:${P.surface};margin:-7% -7% 0;padding:5% 7%">
        ${photo('20%', 'circle')}
        <div>
          <div style="${tf};font-weight:800;font-size:5.4cqw;color:${P.text};line-height:1.1">${C.name} ${F.title}</div>
          <div style="${bf};font-size:2.4cqw;color:${cap};margin-top:0.8cqw">${F.tagline}</div>
        </div>
      </div>
      <div style="display:flex;gap:3.5cqw;margin-top:3cqw;flex:1">
        <div style="width:33%;flex-shrink:0;border-right:1px solid ${P.line};padding-right:3cqw">
          ${secL('CONTACT')}
          ${F.links.map(l => `<div style="font-size:2cqw;color:${P.text};margin-top:0.8cqw;${bf};word-break:break-all">${l}</div>`).join('')}
          ${secL('STRENGTHS')}
          ${F.cards.map(([h2, d]) => `<div style="margin-top:1.2cqw"><div style="${tf};font-weight:700;font-size:2.1cqw;color:${P.text}">${h2}</div><div style="font-size:1.9cqw;color:${cap};${bf}">${d}</div></div>`).join('')}
          ${secL('TOOLS')}
          <div style="display:flex;gap:0.8cqw;flex-wrap:wrap;margin-top:1.2cqw">${F.side.tags.map(chip).join('')}</div>
        </div>
        <div style="flex:1">
          ${secL('ABOUT')}
          <div style="font-size:2.1cqw;line-height:1.65;color:${P.text};margin-top:1cqw;${bf}">${F.intro}</div>
          ${secL('PROJECTS')}
          ${projBlock(true, true)}
          ${secL('SELECTED')}
          ${card(`<div style="display:flex;justify-content:space-between;align-items:baseline">
              <span style="${tf};font-weight:700;font-size:2.3cqw;color:${P.text}">${F.side.name}</span>
              <span style="font-size:1.9cqw;color:${cap};${bf}">${F.side.period}</span></div>
            <div style="font-size:2cqw;color:${P.text};opacity:.9;margin-top:0.6cqw;${bf}">${F.side.desc}</div>`)}
        </div>
      </div>`;
  }

  if (layout === 'headerblock'){
    const sec = (name, inner) => `<div style="display:flex;gap:2.5cqw;margin-top:2.6cqw">
      <div style="width:20%;flex-shrink:0;${tf};font-weight:800;font-size:2.2cqw;color:${P.text};letter-spacing:.12em;padding-top:1cqw">${name}</div>
      <div style="flex:1">${inner}</div></div>`;
    return `
      <div style="background:${P.surface};margin:-7% -7% 0;padding:5.5% 7%;display:flex;justify-content:space-between;gap:3cqw;align-items:flex-start">
        <div style="flex:1">
          <div style="${bf};font-size:2.3cqw;color:${P.text};opacity:.85">${F.tagline}</div>
          <div style="${tf};font-weight:800;font-size:5.2cqw;color:${P.text};margin-top:0.6cqw">${C.name} ${F.title}</div>
          <div style="margin-top:1.4cqw">${F.links.map(l => `<div style="font-size:2cqw;line-height:1.7;color:${cap};${bf}">${l}</div>`).join('')}</div>
        </div>
        ${photo('24%')}
      </div>
      ${sec('ABOUT', `<div style="font-size:2.1cqw;line-height:1.65;color:${P.text};${bf}">${F.intro}</div>`)}
      ${sec('STRENGTHS', `<div style="display:flex;gap:2cqw">${F.cards.map(([h2, d]) => card(`<div style="${tf};font-weight:700;font-size:2.2cqw;color:${P.text}">${h2}</div><div style="font-size:1.9cqw;line-height:1.45;color:${cap};margin-top:0.6cqw;${bf}">${d}</div>`, true)).join('')}</div>`)}
      ${sec('PROJECTS', projBlock(true))}
      ${foot()}`;
  }

  if (layout === 'elegant'){
    const sec = (name, inner) => `
      <div style="${tf};font-weight:700;font-size:2.8cqw;color:${P.text};margin-top:2.6cqw">${name}</div>
      <div style="border-top:0.4cqw solid ${P.accent};margin-top:1cqw">${inner}</div>`;
    const half = (name, inner) => `<div style="flex:1">
      <div style="${tf};font-weight:700;font-size:2.4cqw;color:${P.text}">${name}</div>
      <div style="border-top:0.35cqw solid ${P.accent};margin-top:0.8cqw;padding-top:1cqw">${inner}</div></div>`;
    return `
      <div style="background:${P.surface};margin:-7% -7% 0;padding:4.5% 7% 3.5%;position:relative">
        <div style="${tf};font-weight:400;font-size:5.6cqw;color:${P.text};letter-spacing:.06em">${F.title}</div>
        ${t.photo ? `<div style="position:absolute;right:7%;top:20%;width:21%">${photo('100%', 'circle')}</div>` : ''}
      </div>
      <div style="margin-top:2.4cqw">
        <div style="${tf};font-weight:700;font-size:3.4cqw;color:${P.text}">${C.name}</div>
        <div style="${bf};font-size:2.1cqw;color:${cap};margin-top:0.6cqw">${F.tagline}</div>
        ${F.links.map(l => `<div style="font-size:2cqw;color:${cap};margin-top:0.4cqw;${bf}">${l}</div>`).join('')}
      </div>
      ${sec('소개', `<div style="font-size:2.1cqw;line-height:1.7;color:${P.text};padding-top:1.2cqw;${bf}">${F.intro}</div>`)}
      ${sec('프로젝트', projBlock(true))}
      <div style="display:flex;gap:3.5cqw;margin-top:2.6cqw">
        ${half('강점', F.cards.map(([h2, d]) => `<div style="font-size:2cqw;color:${P.text};margin-top:0.6cqw;${bf}"><b>${h2}</b> · <span style="color:${cap}">${d}</span></div>`).join(''))}
        ${half('도구', `<div style="display:flex;gap:0.8cqw;flex-wrap:wrap">${F.side.tags.map(chip).join('')}</div>`)}
      </div>
      ${foot()}`;
  }

  if (layout === 'marginalia'){
    // 측주형 — 좌측 좁은 컬럼에 연도·주석, 우측에 본문. 섹션 번호를 크게 흘려 놓는다
    const tiny = (txt) => `<div style="font-size:1.8cqw;letter-spacing:.3em;text-transform:uppercase;color:${cap};${bf}">${txt}</div>`;
    const sec = (no, label, note, content) => `
      <div style="display:flex;gap:3.4cqw;margin-top:3.2cqw">
        <div style="width:24%;flex-shrink:0;text-align:right">
          <div style="${tf};font-weight:400;font-size:6cqw;line-height:0.9;color:${mixHex(P.accent, P.bg, 0.55)}">${no}</div>
          <div style="margin-top:0.8cqw">${tiny(label)}</div>
          ${note ? `<div style="font-size:1.9cqw;color:${cap};margin-top:0.6cqw;line-height:1.5;${bf}">${note}</div>` : ''}
        </div>
        <div style="flex:1;padding-left:3.4cqw;border-left:1px solid ${P.line}">${content}</div>
      </div>`;
    return `
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:3cqw">
        <div>
          ${tiny('Portfolio')}
          <div style="${tf};font-weight:400;font-size:8cqw;line-height:1;color:${P.text};margin-top:0.8cqw">${C.name}</div>
        </div>
        <div style="text-align:right">${F.links.map(l => `<div style="font-size:1.9cqw;color:${cap};${bf}">${l}</div>`).join('')}</div>
      </div>
      <div style="height:0.4cqw;background:${P.text};margin-top:1.6cqw"></div>
      <div style="height:0.12cqw;background:${P.line};margin-top:0.4cqw"></div>
      <div style="display:flex;gap:3.4cqw;margin-top:2.4cqw">
        <div style="width:24%;flex-shrink:0;text-align:right">${tiny(F.tagline.slice(0, 14))}</div>
        <div style="flex:1;padding-left:3.4cqw;border-left:1px solid ${P.line}">
          <div style="font-size:2.3cqw;line-height:1.75;color:${P.text};${bf};max-width:92%">${F.intro}</div>
        </div>
      </div>
      ${sec('01', 'Projects', C.career.period, projBlock(false, true))}
      ${sec('02', 'Selected', F.side.period, `
        <div style="${tf};font-weight:700;font-size:2.5cqw;color:${P.text}">${F.side.name}</div>
        <div style="font-size:2.1cqw;color:${P.text};opacity:.88;margin-top:0.6cqw;line-height:1.6;${bf}">${F.side.desc}</div>
        <div style="font-size:2cqw;color:${cap};margin-top:1cqw;${bf}">${F.side.tags.join(' · ')}</div>`)}
      ${sec('03', 'Strengths', '', F.cards.map(([h2, d]) => `<div style="font-size:2.1cqw;line-height:1.7;color:${P.text};${bf}"><b>${h2}</b> <span style="color:${cap}">${d}</span></div>`).join(''))}
      ${foot()}`;
  }

  if (layout === 'magazine'){
    // 잡지 지면 — 전폭 대형 제목, 드롭캡, 2단 본문, 풀쿼트
    const first = F.intro.charAt(0), restIntro = F.intro.slice(1);
    const sec = (name) => `<div style="display:flex;align-items:baseline;gap:1.6cqw;margin-top:2.8cqw">
      <span style="${tf};font-weight:800;font-size:2.6cqw;color:${P.text}">${name}</span>
      <span style="flex:1;height:0.3cqw;background:${P.accent}"></span></div>`;
    return `
      <div style="font-size:1.9cqw;letter-spacing:.32em;text-transform:uppercase;color:${P.accent};${bf}">${F.title}</div>
      <div style="${tf};font-weight:800;font-size:8.5cqw;line-height:0.98;color:${P.text};margin-top:0.8cqw;letter-spacing:-.03em">${C.name}</div>
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:1.4cqw;padding-bottom:1.2cqw;border-bottom:0.35cqw solid ${P.text}">
        <span style="font-size:2.2cqw;color:${cap};font-style:italic;${bf}">${F.tagline}</span>
        <span style="font-size:1.9cqw;color:${cap};${bf}">${F.links.join('  ·  ')}</span>
      </div>
      <div style="margin-top:2cqw;display:flex;gap:3cqw">
        <div style="flex:1;font-size:2.1cqw;line-height:1.7;color:${P.text};${bf}">
          <span style="float:left;${tf};font-weight:800;font-size:7.5cqw;line-height:0.82;color:${P.accent};margin:0.5cqw 1.2cqw 0 0">${first}</span>${restIntro}
        </div>
        <div style="flex:1;font-size:2.1cqw;line-height:1.7;color:${P.text};${bf}">
          ${F.cards.map(([h2, d]) => `<div style="margin-bottom:1cqw"><b>${h2}</b> — <span style="color:${cap}">${d}</span></div>`).join('')}
        </div>
      </div>
      <div style="margin:2.6cqw 0;padding:0 8%;text-align:center">
        <div style="${tf};font-weight:400;font-size:3.6cqw;line-height:1.4;color:${P.accent};font-style:italic">“${F.side.desc}”</div>
      </div>
      ${sec('PROJECTS')}
      ${projBlock(true)}
      ${sec('SELECTED')}
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:1.4cqw">
        <span style="${tf};font-weight:700;font-size:2.4cqw;color:${P.text}">${F.side.name}</span>
        <span style="font-size:2cqw;color:${cap};${bf}">${F.side.period}</span>
      </div>
      <div style="font-size:2cqw;color:${cap};margin-top:0.6cqw;${bf}">${F.side.tags.join(' · ')}</div>
      ${foot()}`;
  }

  if (layout === 'canvas'){
    // 상단 강조색 밴드(대형 세리프 2줄 + 우측 알약 배지) + 세리프 이탤릭 섹션 제목 + 2열 블록 그리드
    const onBand = luminance(P.accent) > 0.55 ? '#1a1a1a' : '#ffffff';
    const faint = hexToRgba(onBand, .55);
    const secT = (txt) => `
      <div style="${tf};font-weight:400;font-style:italic;font-size:3.4cqw;color:${P.accent};margin-top:2.6cqw">${txt}</div>
      <div style="border-top:1px solid ${mixHex(P.accent, P.bg, 0.5)};margin-top:0.5cqw"></div>`;
    const blk = (name, inner) => `<div style="flex:1">${secT(name)}<div style="margin-top:1.2cqw">${inner}</div></div>`;
    const li = (s) => `<div style="display:flex;gap:1.2cqw;margin-top:0.8cqw;font-size:2.1cqw;line-height:1.6;${bf}">
      <span style="color:${P.accent};flex-shrink:0">•</span><span style="color:${P.text}">${s}</span></div>`;
    return `
      <div style="background:${P.accent};margin:-7% -7% 0;padding:5% 7%;display:flex;justify-content:space-between;align-items:flex-start;gap:3cqw">
        <div>
          <div style="${tf};font-weight:400;font-size:7.4cqw;line-height:1.02;color:${onBand}">${C.name}</div>
          <div style="${tf};font-weight:400;font-style:italic;font-size:7.4cqw;line-height:1.02;color:${faint};margin-top:-0.4cqw">${F.title}</div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <span style="display:inline-block;border:1px solid ${faint};border-radius:999px;padding:0.6cqw 2cqw;font-size:2cqw;letter-spacing:.1em;color:${onBand};${bf}">${C.jobTitle}</span>
          <div style="margin-top:1.2cqw;font-size:1.9cqw;line-height:1.6;color:${faint};${bf}">${F.links.join('<br>')}</div>
        </div>
      </div>
      <div style="display:flex;margin-top:3cqw">
        <div style="width:4cqw;flex-shrink:0;background:${mixHex(P.accent, P.bg, 0.55)}"></div>
        <div style="flex:1;background:${mixHex(P.accent, P.bg, 0.12)};padding:1.6cqw 2.2cqw;font-size:2.2cqw;line-height:1.65;color:${P.accent};${bf}">${F.intro}</div>
      </div>
      <div style="display:flex;gap:3.5cqw">
        ${blk('강점', F.cards.map(([h2, d]) => li(`<b>${h2}</b> — ${d}`)).join(''))}
        ${blk('도구', `<div style="display:flex;gap:0.8cqw;flex-wrap:wrap;margin-top:0.8cqw">${F.side.tags.map(chip).join('')}</div>`)}
      </div>
      ${secT('프로젝트')}
      ${projBlock(false, true)}
      ${secT(F.side.name)}
      <div style="font-size:2.1cqw;line-height:1.65;color:${P.text};margin-top:1cqw;${bf}">${F.side.desc}</div>
      ${foot()}`;
  }

  // standard — 실제 사용 중인 A4 포트폴리오 구성
  const topBar = /무지개/.test(src2)
    ? `<div style="height:0.7cqw;margin-top:1.6cqw;background:linear-gradient(90deg,#E52528,#F59E0B,#FDE047,#22C55E,#3B82F6,#8B5CF6)"></div>`
    : '';
  const secTitle = (txt) => `<div style="${tf};font-weight:700;font-size:3cqw;color:${P.text};margin-top:3cqw;padding-bottom:1cqw;border-bottom:1px solid ${P.line}">${txt}</div>`;
  return `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:3cqw">
      <div>
        <div style="${tf};font-weight:800;font-size:4.6cqw;color:${P.text};line-height:1.2">${C.name} ${F.title}</div>
        <div style="font-size:2.2cqw;color:${cap};font-style:italic;margin-top:0.8cqw;${bf}">${F.tagline}</div>
      </div>
      <div style="text-align:right;font-size:2cqw;line-height:1.7;${bf}">
        ${F.links.map((l, i) => `<div style="color:${i === 0 ? cap : P.accent}">${l}</div>`).join('')}
      </div>
    </div>
    <div style="height:0.5cqw;background:${P.text};margin-top:1.6cqw"></div>
    ${topBar}
    ${introBox(F.intro)}
    <div style="display:flex;gap:2cqw;margin-top:2.4cqw">
      ${F.cards.map(([h2, d]) => card(`<div style="${tf};font-weight:700;font-size:2.4cqw;color:${P.text}">${h2}</div>
         <div style="font-size:2cqw;line-height:1.5;color:${cap};margin-top:0.8cqw;${bf}">${d}</div>`, true)).join('')}
    </div>
    ${secTitle('경력')}
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:1.6cqw;${bf}">
      <span style="font-weight:700;font-size:2.6cqw;color:${P.text}">${C.career.company}</span>
      <span style="font-size:2cqw;color:${cap}">${C.career.period}</span>
    </div>
    ${projBlock(true)}
    ${secTitle('프로젝트')}
    ${card(`<div style="display:flex;justify-content:space-between;align-items:baseline">
        <span style="${tf};font-weight:700;font-size:2.5cqw;color:${P.text}">${F.side.name}</span>
        <span style="font-size:2cqw;color:${cap};${bf}">${F.side.period}</span></div>
      <div style="font-size:2.1cqw;color:${P.text};opacity:.9;margin-top:0.8cqw;${bf}">${F.side.desc}</div>
      <div style="display:flex;gap:1cqw;flex-wrap:wrap;margin-top:1.4cqw">${F.side.tags.map(chip).join('')}</div>`)}
    ${foot()}`;
}

/* 책갈피 리본 — ★미리보기 전용 표식★
   카드 썸네일에서 그 템플릿의 강조색을 한눈에 보여주기 위한 UI 장치다.
   실제 결과물의 디자인 요소가 아니므로 generatePrompt에는 절대 넣지 않는다.
   페이지 최상위 레이어에서 한 번만 그린다.
   예전엔 pageHTML 안에서 그려서, 에디터 프레임처럼 내부 컨테이너를 쓰는 렌더러에서는
   기준이 안쪽 div로 잡혀 아래로 밀리거나 프레임에 덮였다. */
function ribbonHTML(t, kind, P){
  if (kind !== 'cover' && kind !== 'slide-title') return '';
  // 모든 표지에 공통으로 얹는다 — 에디터·터미널 프레임이나 배경 사진 위에도 올라간다.
  // 사진·어두운 프레임 위에서 묻히지 않게 옅은 그림자를 준다.
  const cf = coverFillOf(t, kind);
  const shade = cf && cf.mode === 'photo' ? 'filter:drop-shadow(0 0.3cqw 0.6cqw rgba(0,0,0,.35));' : '';
  return `<div style="position:absolute;top:0;right:7cqw;width:4.5cqw;height:9cqw;z-index:6;${shade}`
    + `background:${P.accent};clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%)"></div>`;
}
function pageRender(t, kind, P){
  const h = styleHints(t);
  const ribbon = ribbonHTML(t, kind, P);   // 항상 마지막에 붙여 가장 위 레이어가 되게 한다
  // 이력서·포트폴리오는 전용 서식 렌더러가 있다 — 무드에 '개발자' 같은 단어가 있어도
  // 터미널·에디터 프레임으로 가로채면 안 된다
  if (t.docType === 'cv' || t.docType === 'folio') return pageHTML(t, kind) + ribbon;
  if (h.terminal) return terminalPage(t, kind, P) + ribbon;
  if (h.wire) return wirePage(t, kind, P) + ribbon;
  if (h.code) return editorChrome(t, kind, P) + ribbon;
  return frameHTML(t, kind, P) + bubblesHTML(t, kind, P) + diagHTML(t, kind, P)
    + pageHTML(t, kind) + ribbon;
}

function pageHTML(t, kind){
  const P = fullPalette(t), f = t.fonts, h = styleHints(t);
  const tf = `font-family:'${f.title}',Pretendard,sans-serif`;
  const bf = `font-family:'${f.body}',Pretendard,sans-serif`;
  const headTxt = luminance(P.accent) > 0.55 ? '#1a1a1a' : '#ffffff';
  const cap = mixHex(P.text, P.bg, 0.6);
  const glow = h.glow ? `text-shadow:0 0 6px ${P.accent}99;` : '';
  // 표지 채움(사진·밴드)이 있으면 표지 글자색이 달라진다
  const cf = coverFillOf(t, kind);
  const cvText = coverTextFor(t, kind, P);
  const cvMeta = coverMetaColor(t, kind, P);
  // 사진 위 글자는 그림자로 가독성을 확보한다
  const cvShadow = cf && cf.mode === 'photo' ? 'text-shadow:0 1px 8px rgba(0,0,0,.45);' : '';
  // 리본은 pageRender가 페이지 최상위 레이어에 따로 그린다 (여기서 그리면 프레임에 덮인다)
  const ribbon = '';
  const alignC = h.center ? 'center' : 'left';
  const barCentered = h.center ? 'margin-left:auto;margin-right:auto;' : '';
  // 타원 라인 프레임 — 표지에만, 얇은 이중 타원으로 제목을 감싼다
  const ovalFrame = (h.oval && (kind === 'cover' || kind === 'slide-title'))
    ? `<div style="position:absolute;inset:9cqw 11cqw;border:1px solid ${hexToRgba(cvText, .62)};border-radius:50%;pointer-events:none"></div>
       <div style="position:absolute;inset:10.4cqw 12.8cqw;border:1px solid ${hexToRgba(cvText, .32)};border-radius:50%;pointer-events:none"></div>`
    : '';

  const eyebrow = (txt, color) => `<div style="font-size:2.2cqw;letter-spacing:.3em;font-weight:600;color:${color};opacity:.8;${bf}">${txt}</div>`;
  const para = (txt, color) => `<div class="pv-para" style="color:${color || P.text};${bf}">${txt}</div>`;
  const bullets = (items, color) => items.map(s =>
    `<div style="display:flex;gap:1.8cqw;margin-top:1.8cqw;font-size:2.5cqw;line-height:1.5;color:${color || P.text};${bf}"><span style="color:${P.accent};flex-shrink:0">▪</span><span>${s}</span></div>`).join('');
  // 표 — 기본은 헤더 강조색 + 가로선만. 'ruled'는 워드·한글 문서식으로 전 셀 실선 + 회색 헤더
  const ruled = t.tableStyle === 'ruled';
  const cellB = (i) => ruled && i > 0 ? `border-left:1px solid ${P.line};` : '';
  const table = ruled ? `
    <div class="pv-table" style="${bf};border:1px solid ${P.line}">
      <div class="pv-tr head" style="background:${mixHex(P.text, P.bg, 0.1)};color:${P.text};border-bottom:1px solid ${P.line}">${SAMPLE.table.head.map((c, i) => `<span style="${cellB(i)}">${c}</span>`).join('')}</div>
      ${SAMPLE.table.rows.map(r => `<div class="pv-tr body" style="color:${P.text};border-color:${P.line}">${r.map((c, i) => `<span style="${cellB(i)}">${c}</span>`).join('')}</div>`).join('')}
      <div class="pv-tr body" style="color:${P.text};border-color:${P.line};background:${mixHex(P.text, P.bg, 0.04)};font-weight:700">${SAMPLE.table.total.map((c, i) => `<span style="${cellB(i)}">${c}</span>`).join('')}</div>
    </div>` : `
    <div class="pv-table" style="${bf}">
      <div class="pv-tr head" style="background:${P.accent};color:${headTxt}">${SAMPLE.table.head.map(c => `<span>${c}</span>`).join('')}</div>
      ${SAMPLE.table.rows.map(r => `<div class="pv-tr body" style="color:${P.text};border-color:${P.line}">${r.map(c => `<span>${c}</span>`).join('')}</div>`).join('')}
      <div class="pv-tr body" style="color:${P.text};border-color:${P.line};background:${P.surface};font-weight:700">${SAMPLE.table.total.map(c => `<span>${c}</span>`).join('')}</div>
    </div>`;
  const barChart = () => {
    return `<div style="display:flex;align-items:flex-end;gap:2.2cqw;height:15cqw;border-bottom:1px solid ${P.line};padding:0 1cqw">${
      SAMPLE.chart.bars.map((v, i) => `<span style="flex:1;height:${v}%;background:${i === 1 ? P.accent : (i === 3 ? P.accent2 : mixHex(P.line, P.bg, 0.75))};border-radius:0.6cqw 0.6cqw 0 0"></span>`).join('')
    }</div><div style="font-size:2.2cqw;color:${cap};margin-top:1cqw;${bf}">${SAMPLE.chart.cap}</div>`;
  };
  /* 요약·인용 박스 — 전부 "좌측 굵은 바 + 연한 배경"이면 어느 템플릿을 봐도 똑같아 보인다.
     8가지로 나누고 템플릿마다 다르게 쓰며, 상세 화면에서 바꿀 수도 있게 한다. */
  const calloutBox = (style) => {
    const T = SAMPLE.calloutTitle, B = SAMPLE.calloutBody;
    const ttl = `font-size:2.6cqw;font-weight:700;color:${P.text};${bf}`;
    const bdy = `font-size:2.4cqw;color:${P.text};opacity:.88;line-height:1.6;${bf}`;
    switch (style){
      case 'box':        // 얇은 테두리만 — 배경 없음
        return `<div style="border:1px solid ${P.line};padding:2cqw 2.6cqw;margin-top:3cqw">
          <div style="${ttl}">${T}</div><div style="${bdy};margin-top:0.7cqw">${B}</div></div>`;
      case 'fill':       // 연한 배경 면만 — 바 없음, 라운드
        return `<div style="background:${P.surface};padding:2.2cqw 2.8cqw;margin-top:3cqw;border-radius:1.2cqw">
          <div style="${ttl}">${T}</div><div style="${bdy};margin-top:0.7cqw">${B}</div></div>`;
      case 'icon':       // 좌측 아이콘 자리 + 연한 배경 (안내문 스타일)
        return `<div style="display:flex;gap:2.2cqw;align-items:flex-start;background:${P.surface};padding:2cqw 2.4cqw;margin-top:3cqw;border-radius:0.6cqw">
          <span style="width:5cqw;height:5cqw;flex-shrink:0;border:1.5px solid ${P.accent};border-radius:50%;display:flex;align-items:center;justify-content:center;color:${P.accent};font-size:2.8cqw;${tf};font-weight:700">i</span>
          <span><span style="${ttl}">${T}</span><div style="${bdy};margin-top:0.4cqw">${B}</div></span></div>`;
      case 'highlight':  // 형광펜 — 제목에만 배경, 본문은 지면 위에
        return `<div style="margin-top:3cqw">
          <span style="${ttl};background:${mixHex(P.accent, P.bg, 0.22)};padding:0.3cqw 1cqw">${T}</span>
          <div style="${bdy};margin-top:1cqw">${B}</div></div>`;
      case 'quote':      // 큰 따옴표 + 이탤릭, 면 없음
        return `<div style="display:flex;gap:2cqw;margin-top:3cqw;padding-left:1cqw">
          <span style="${tf};font-size:7cqw;line-height:0.75;color:${mixHex(P.accent, P.bg, 0.55)}">"</span>
          <span><div style="${bdy};font-style:italic;font-size:2.6cqw">${B}</div>
          <div style="font-size:2.1cqw;color:${cap};margin-top:0.6cqw;${bf}">— ${T}</div></span></div>`;
      case 'top':        // 상단 굵은 선만
        return `<div style="border-top:0.5cqw solid ${P.accent};padding-top:1.4cqw;margin-top:3cqw">
          <div style="${ttl}">${T}</div><div style="${bdy};margin-top:0.6cqw">${B}</div></div>`;
      case 'label':      // 좌측 라벨 칸 + 우측 내용 (표 서식형)
        return `<div style="display:flex;margin-top:3cqw;border:1px solid ${P.line}">
          <div style="width:26%;flex-shrink:0;background:${P.surface};padding:1.6cqw;border-right:1px solid ${P.line};${ttl};font-size:2.3cqw">${T}</div>
          <div style="flex:1;padding:1.6cqw 2cqw;${bdy}">${B}</div></div>`;
      case 'plainline':  // 박스 없이 볼드 라벨 + 문단, 위아래 얇은 선
        return `<div style="margin-top:3cqw;padding:1.4cqw 0;border-top:1px solid ${P.line};border-bottom:1px solid ${P.line}">
          <div style="${ttl};font-size:2.4cqw">${T}</div><div style="${bdy};margin-top:0.5cqw">${B}</div></div>`;
      default:           // bar — 좌측 굵은 바 + 연한 배경 (기존)
        return `<div style="background:${P.surface};border-left:0.9cqw solid ${P.accent};padding:2.2cqw 2.8cqw;margin-top:3cqw;border-radius:0.6cqw">
          <div style="${ttl}">${T}</div><div style="${bdy};margin-top:0.8cqw">${B}</div></div>`;
    }
  };
  const callout = calloutBox(t.calloutStyle || 'bar');
  const codeBlock = `
    <div style="background:${mixHex(P.text, P.bg, 0.06)};border:1px solid ${P.line};border-radius:1cqw;padding:2.4cqw 2.8cqw;margin-top:3cqw;font-family:ui-monospace,Menlo,monospace;font-size:2.4cqw;line-height:1.75">
      <div style="color:${cap}">1&nbsp;&nbsp;<span style="color:${P.accent}">const</span> <span style="color:${P.text}">deck</span> = <span style="color:${P.accent2}">buildSlides</span>(<span style="color:${P.text}">data</span>)</div>
      <div style="color:${cap}">2&nbsp;&nbsp;<span style="color:${P.text}">${esc(SAMPLE.code[1])}</span></div>
      <div style="color:${cap}">3&nbsp;&nbsp;<span style="opacity:.6">${esc(SAMPLE.code[2])}</span></div>
    </div>`;
  const SECTIONS = SAMPLE.sections;
  const tocRows = (color, pages) => SECTIONS.map((s, i) =>
    `<div class="pv-toc-row" style="color:${i === 0 ? P.accent : color};${bf};${i === 0 ? 'font-weight:700' : ''}">
      <span>0${i + 1}&nbsp;&nbsp;${s}</span><span class="pv-dots" style="color:${color}"></span><span>${pages[i]}</span>
    </div>`).join('');
  const footer = (right, color) => `<div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;padding-top:2cqw;font-size:2.2cqw;color:${color || cap};${bf}"><span>${esc(titleSample(t))}</span><span>${right}</span></div>`;
  const hairlines = (color) => h.hlines

    ? `<div style="position:absolute;top:4cqw;left:8cqw;right:8cqw;height:1px;background:${color}"></div>
       <div style="position:absolute;bottom:4cqw;left:8cqw;right:8cqw;height:1px;background:${color}"></div>` : '';

  /* 실제 워드 보고서 양식 3종 (Downloads의 견본에서 서식을 그대로 옮김).
     표지가 따로 없는 1~2장 문서라 body-page와 first-inline이 같은 렌더러를 쓴다. */
  const wordBody = (style) => {
    const S = SAMPLE;
    if (style === 'dashed'){
      // Project Status Report — 라벨:값 인라인, 섹션 라벨 아래 점선 구분선
      const kv = (k, v) => `<div style="font-size:2.4cqw;line-height:1.8;color:${P.text};${bf}"><b>${k}:</b> ${v}</div>`;
      const sec = (label, body) => `
        <div style="margin-top:3cqw">
          <div style="font-size:2.4cqw;color:${P.text};${bf}">${label}:</div>
          <div style="border-bottom:0.45cqw dashed ${P.accent};margin-top:0.8cqw"></div>
          <div class="pv-para" style="color:${P.text};${bf};margin-top:1.6cqw">${body}</div>
        </div>`;
      return `
        <div style="text-align:center;${tf};font-weight:800;font-size:5cqw;color:${P.text}">${esc(titleSample(t))}</div>
        <div style="margin-top:2.4cqw">
          ${kv(S.lb.kind, S.reportSub)}
          ${kv(S.lb.author, S.author2)}
        </div>
        ${sec(S.sections[0], S.para)}
        ${sec(S.sections[1], S.calloutBody)}
        ${sec(S.sections[2], S.bullets.join(' / '))}
        ${footer('1 / 2', cap)}`;
    }
    if (style === 'centered'){
      // Daily Activity Report — 파란 중앙 제목, 메타 한 줄, 중앙 섹션 제목, 번호 목록
      const meta = (k, v) => `<span><b style="color:${cap}">${k}:</b> <span style="color:${P.accent}">${v}</span></span>`;
      const secC = (txt) => `<div style="text-align:center;${tf};font-weight:700;font-size:3.4cqw;color:${P.accent};margin-top:3cqw">${txt}</div>`;
      return `
        <div style="text-align:center;${tf};font-weight:800;font-size:5.6cqw;color:${P.accent};letter-spacing:-.01em">${esc(titleSample(t))}</div>
        <div style="height:1px;background:${P.line};margin:1.6cqw 0 1.2cqw"></div>
        <div style="display:flex;justify-content:center;gap:3cqw;font-size:2.2cqw;${bf}">
          ${meta(S.lb.date, S.fullDate)}${meta(S.lb.author, S.author2)}${meta(S.lb.dept, S.dept)}
        </div>
        ${secC(S.sections[0])}
        <div style="margin-top:1.4cqw">${S.bullets.concat([S.calloutBody]).map((b, i) =>
          `<div style="font-size:2.3cqw;line-height:1.7;color:${P.text};margin-top:1.4cqw;${bf}">${i + 1}. ${b}</div>`).join('')}</div>
        ${secC(S.sections[3])}
        <div style="margin-top:1.2cqw;padding-left:3cqw">${S.inlineBullets.map(b =>
          `<div style="font-size:2.2cqw;line-height:1.7;color:${P.text};${bf}">·&nbsp;&nbsp;${b}</div>`).join('')}</div>
        ${footer('1 / 2', cap)}`;
    }
    if (style === 'letter'){
      // 서신형 — 세리프 이탤릭 발신인 + 우측 대문자 문서명, 수신 블록, 서명, 하단 3분할 연락처
      const soft2 = mixHex(P.accent, P.bg, 0.35);
      const col = (k, v) => `<span style="flex:1;border-top:1px solid ${soft2};padding-top:0.8cqw;font-size:2cqw;color:${cap};${bf}">${k} · <span style="color:${P.text}">${v}</span></span>`;
      return `
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:3cqw">
          <span style="${tf};font-weight:400;font-style:italic;font-size:5cqw;color:${P.accent}">${S.author2}</span>
          <span style="${tf};font-size:2.5cqw;letter-spacing:.24em;color:${soft2}">${esc(titleSample(t))}</span>
        </div>
        <div style="height:1px;background:${soft2};margin-top:1.2cqw"></div>
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:3cqw;margin-top:3cqw">
          <div>
            <div style="${tf};font-style:italic;font-weight:700;font-size:2.7cqw;color:${P.text}">${S.dept}</div>
            <div style="font-size:2.1cqw;color:${cap};line-height:1.6;margin-top:0.5cqw;${bf}">${S.reportSub}</div>
          </div>
          <div style="font-size:2.3cqw;color:${P.text};flex-shrink:0;${bf}">${S.fullDate}</div>
        </div>
        <div style="font-size:2.3cqw;color:${P.text};margin-top:2.8cqw;${bf}">${S.lb.greet}</div>
        <div class="pv-para" style="color:${P.text};${bf};max-width:92%">${S.para}</div>
        <div class="pv-para" style="color:${P.text};${bf};max-width:92%">${S.calloutBody}</div>
        <div class="pv-para" style="color:${P.text};${bf};max-width:92%">${S.inlinePara}</div>
        <div style="font-size:2.3cqw;color:${P.text};margin-top:2.4cqw;${bf}">${S.lb.closing}</div>
        <div style="${tf};font-style:italic;font-size:3cqw;color:${P.text};margin-top:2cqw">${S.author2}</div>
        <div style="margin-top:auto;display:flex;gap:3cqw;padding-top:3.4cqw">
          ${col(S.lb.dept, S.dept)}${col(S.lb.author, S.author2)}${col(S.lb.date, S.fullDate)}
        </div>`;
    }
    // labelcol — Performance Review: 스몰캡스 세리프 제목 + 라벨/값 2열 + 하단 서명란
    const band = (txt) => `<div style="${tf};font-weight:700;font-size:2.5cqw;letter-spacing:.06em;color:${P.text};text-transform:uppercase;border-top:1px solid ${P.text};border-bottom:1px solid ${P.text};padding:0.8cqw 0;margin-top:2.6cqw">${txt}</div>`;
    const lv = (k, v) => `<div style="display:flex;gap:2.4cqw;border-bottom:1px solid ${P.line};padding:1.2cqw 0">
      <span style="width:30%;flex-shrink:0;font-size:2.2cqw;font-style:italic;font-weight:700;color:${P.text};${tf}">${k}:</span>
      <span style="flex:1;font-size:2.2cqw;line-height:1.65;color:${P.text};${bf}">${v}</span></div>`;
    return `
      <div style="${tf};font-weight:700;font-size:4cqw;color:${P.text};letter-spacing:.04em;font-variant:small-caps">${esc(titleSample(t))}</div>
      ${band(SAMPLE.lb.info)}
      ${lv('구분', SAMPLE.reportSub)}
      ${lv(SAMPLE.lb.author, SAMPLE.author2)}
      ${lv(SAMPLE.lb.writeDate, SAMPLE.fullDate)}
      ${band(SAMPLE.lb.body)}
      ${lv(SAMPLE.sections[0], SAMPLE.para)}
      ${lv('핵심 요약', SAMPLE.calloutBody)}
      ${lv(SAMPLE.sections[2], SAMPLE.bullets[0])}
      <div style="margin-top:auto;display:flex;gap:6cqw;padding-top:4cqw;font-size:2.1cqw;color:${P.text};${bf}">
        <span style="flex:1;border-top:1px solid ${P.text};padding-top:0.8cqw">작성: ${SAMPLE.author2}</span>
        <span style="flex:1;border-top:1px solid ${P.text};padding-top:0.8cqw">일자: ${SAMPLE.fullDate}</span>
      </div>`;
  };
  const WORD_STYLES = ['dashed', 'centered', 'labelcol', 'letter'];
  /* 섹션 제목 스타일 — 전부 "좌측 세로 바"로 통일되면 템플릿이 다 비슷해 보인다.
     레이아웃 가이드·특성 문구에서 성격을 읽어 6가지 중 하나로 갈린다. */
  const titleStyleOf = () => {
    // 상세 화면에서 고른 값이 있으면 그것을 쓴다 (문구 자동 판정보다 우선)
    if (t.titleStyle && t.titleStyle !== 'auto') return t.titleStyle;
    const s2 = [(t.characteristics || []).join(' '), t.mood || '', t.layoutGuide || ''].join(' ');
    if (/로마 숫자|로마숫자|Ⅰ\. |I\. II\./.test(s2)) return 'roman';   // I. II. III. 대제목
    // 좌측 세로 바는 명시적으로 요청한 템플릿에만 (기본값으로 쓰면 전부 똑같아 보인다)
    if (/세로 바|좌측 바/.test(s2)) return 'bar';
    if (/□|○|기호 위계|공문|행정/.test(s2)) return 'mark';           // □ 기호 (공문서)
    if (/넘버링|01\/02|대형 넘버|섹션 번호/.test(s2)) return 'bignum';  // 큰 숫자
    if (/제목 아래 얇은 선|명조|세리프|우아|학술|저널|초록/.test(s2)) return 'rule'; // 제목 아래 짧은 선
    if (/제목 배경 띠|제목을 띠로/.test(s2)) return 'band';             // 제목 배경 띠 (바 없음)
    if (/대문자|자간|소자 라벨/.test(s2)) return 'caps';              // 대문자 소자 라벨
    return 'plain';   // 장식 없이 크기·여백으로만 위계 (기본)
  };
  const qStyle = titleStyleOf();
  /* 슬라이드 제목 아래 장식 — 지금까지 전 템플릿이 「짧은 굵은 라인」 하나뿐이었다.
     제목 스타일 선택과 같은 값을 읽어 갈라준다. */
  const slideRule = (w) => {
    switch (qStyle){
      case 'plain':     return '';
      case 'underline': return `<div style="height:0.18cqw;background:${P.line};margin-top:1.4cqw"></div>`;
      case 'band':      return `<div style="height:0.9cqw;background:${mixHex(P.accent, P.bg, 0.35)};margin-top:1.4cqw"></div>`;
      case 'caps':      return `<div style="width:${w}cqw;height:0.3cqw;background:${P.accent};margin-top:1.2cqw"></div>`;
      case 'bar': case 'mark': case 'roman': case 'bignum':
                        return `<div style="height:1px;background:${P.line};margin-top:1.4cqw"></div>`;
      default:          return `<div style="width:${w}cqw;height:0.9cqw;background:${P.accent};margin-top:1.4cqw"></div>`;
    }
  };
  // 로마 숫자 — 공문서·백서의 대제목 번호 (I. II. III. IV.)
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  const qTitle = (n, s, first) => {
    const mt = first ? '0' : '4cqw';
    const base = `color:${P.text};${tf};font-weight:700;font-size:3.6cqw;`;
    switch (qStyle){
      case 'mark':   // 공문서 기호 위계 — □ 뒤에 제목
        return `<div style="${base}margin-top:${mt}"><span style="color:${P.accent};margin-right:1.2cqw">□</span>${s}</div>`;
      case 'bignum': // 대형 넘버를 제목 왼쪽에 크게
        return `<div style="display:flex;align-items:baseline;gap:2cqw;margin-top:${mt}">
          <span style="${tf};font-weight:800;font-size:6.4cqw;line-height:0.8;color:${mixHex(P.accent, P.bg, 0.4)}">0${n}</span>
          <span style="${base}">${s}</span></div>`;
      case 'rule':   // 제목 아래 얇은 선 (학술·저널)
        return `<div style="margin-top:${mt}"><div style="${base}letter-spacing:.02em">${s}</div>
          <div style="height:1px;background:${P.accent};margin-top:1cqw;width:34%"></div></div>`;
      case 'band':   // 연한 배경 띠만 (좌측 바 없음)
        return `<div style="${base}background:${P.surface};padding:1.1cqw 2cqw;margin-top:${mt}">${s}</div>`;
      case 'roman':  // I. II. III. — 번호를 강조색으로, 제목과 사이를 넉넉히
        return `<div style="display:flex;align-items:baseline;gap:2.2cqw;margin-top:${mt}">
          <span style="${tf};font-weight:700;font-size:3.9cqw;color:${P.accent};letter-spacing:.04em">${ROMAN[n] || n}.</span>
          <span style="${base}font-size:3.9cqw">${s}</span></div>`;
      case 'underline': // 제목 폭 전체에 얇은 밑줄
        return `<div style="margin-top:${mt}"><div style="${base}font-size:3.8cqw">${s}</div>
          <div style="height:1px;background:${P.line};margin-top:0.9cqw"></div></div>`;
      case 'plain':  // 장식 없이 크기와 여백으로만 위계
        return `<div style="${base}font-size:3.9cqw;margin-top:${mt};letter-spacing:-.01em">${s}</div>`;
      case 'caps':   // 대문자 소자 라벨 + 큰 제목 (미니멀)
        return `<div style="margin-top:${mt}">
          <div style="font-size:1.9cqw;letter-spacing:.3em;color:${cap};${bf}">SECTION 0${n}</div>
          <div style="${base}margin-top:0.6cqw">${s}</div></div>`;
      default:       // bar
        return `<div style="${base}border-left:0.8cqw solid ${P.accent};padding-left:2.4cqw;margin-top:${mt}">${n}. ${s}</div>`;
    }
  };

  switch (kind){
    case 'slide-title': return `
      ${ribbon}
      ${ovalFrame}
      ${hairlines(cf && cf.mode === 'photo' ? hexToRgba(cvText, .55) : mixHex(cvText, pageBgFor(kind, P), 0.35))}
      <div style="margin:auto 0;text-align:${alignC};${cvShadow}">
        ${eyebrow(esc(t.category).toUpperCase() + ' · PRESENTATION', cvText)}
        <div style="color:${cvText};${tf};${titleTypo(t, 6.5)}line-height:1.25;margin-top:2cqw;${glow}">${esc(titleSample(t))}</div>
        <div style="color:${cvText};${bf};font-size:2.6cqw;opacity:.75;margin-top:2.4cqw">${SAMPLE.subtitle}</div>
      </div>
      <div style="display:flex;justify-content:${h.center ? 'center' : 'space-between'};gap:3cqw;color:${cvMeta};${bf};font-size:2.2cqw;opacity:.72;${cvShadow}">
        <span>${SAMPLE.date}</span><span>${SAMPLE.author}</span>
      </div>`;
    case 'slide-toc': return `
      <div style="color:${P.sectionText};${tf};font-weight:800;font-size:4.6cqw">목차</div>
      ${slideRule(8)}
      <div style="margin-top:2.5cqw">${tocRows(P.sectionText, SAMPLE.slidePages)}</div>
      ${footer('CONTENTS', mixHex(P.sectionText, pageBgFor(kind, P), 0.6))}`;
    case 'slide-body': return `
      <div style="color:${P.text};${tf};font-weight:800;font-size:4.2cqw">${SAMPLE.bodyTitle}</div>
      ${slideRule(9)}
      ${h.code
        ? codeBlock + bullets([`핵심 키워드는 <b style="color:${P.accent}">신택스 컬러</b>로 강조`])
        : `<div style="display:flex;gap:4cqw;margin-top:3cqw;align-items:stretch">
        <div style="flex:1.15">${bullets([
          SAMPLE.bullets[0].replace('Bold', '<b>Bold</b>'),
          SAMPLE.bullets[1],
          SAMPLE.bullets[2].replace('강조색', `<b style="color:${P.accent}">강조색</b>`)])}</div>
        <div style="flex:1">${barChart()}</div>
      </div>`}
      ${footer('03', cap)}`;
    case 'slide-table': return `
      <div style="color:${P.text};${tf};font-weight:800;font-size:4.2cqw">${SAMPLE.tableTitle}</div>
      ${slideRule(9)}
      ${table}
      <div style="font-size:2.2cqw;color:${cap};margin-top:1.2cqw;${bf}">${SAMPLE.tableCap}</div>
      ${footer('04', cap)}`;
    case 'cover': {
      // 하단 밴드가 있으면 메타 정보를 밴드 안쪽에 앉힌다
      const band = cf && cf.mode === 'band' && (cf.side || 'bottom') === 'bottom' ? cf : null;
      const metaPad = band ? `padding:2.6cqw 0 1cqw;margin:0 -7cqw;padding-left:7cqw;padding-right:7cqw;` : '';
      return `
      ${ribbon}
      ${ovalFrame}
      ${hairlines(cf && cf.mode === 'photo' ? hexToRgba(cvText, .55) : mixHex(cvText, pageBgFor(kind, P), 0.35))}
      <div style="margin:auto 0;text-align:${alignC};${cvShadow}">
        ${eyebrow('REPORT · ' + esc(t.category).toUpperCase(), cvText)}
        <div style="color:${cvText};${tf};${titleTypo(t, 6)}line-height:1.3;margin-top:2cqw;${glow}">${esc(titleSample(t))}</div>
        <div style="color:${cvText};${bf};font-size:2.8cqw;opacity:.72;margin-top:2.2cqw">${SAMPLE.reportSub}</div>
      </div>
      <div style="text-align:${alignC};color:${cvMeta};${bf};font-size:2.4cqw;opacity:.8;line-height:1.7;${metaPad}${cvShadow}">
        ${SAMPLE.reportBy}<br>${SAMPLE.fullDate}
      </div>`;
    }
    case 'toc-page': return `
      <div style="color:${P.sectionText};${tf};font-weight:700;font-size:4.4cqw">목차</div>
      ${slideRule(8)}
      <div style="margin-top:3cqw">${tocRows(P.sectionText, SAMPLE.docPages)}</div>
      ${footer('CONTENTS', mixHex(P.sectionText, pageBgFor(kind, P), 0.6))}`;
    case 'section-page': return `
      <div style="margin:auto 0">
        <div style="color:${P.accent};${tf};font-weight:800;font-size:13cqw;line-height:1;${glow}">01</div>
        <div style="color:${P.sectionText};${tf};font-weight:700;font-size:5cqw;margin-top:2cqw">서론</div>
        <div style="width:12cqw;height:0.9cqw;background:${P.accent};margin-top:3cqw"></div>
        <div style="color:${P.sectionText};${bf};font-size:2.6cqw;opacity:.7;margin-top:2.4cqw;line-height:1.6">${SAMPLE.sectionDesc}</div>
      </div>`;
    case 'body-page': {
      const runHead = `
      <div style="display:flex;justify-content:space-between;font-size:2.2cqw;color:${cap};${bf};margin-bottom:3cqw;padding-bottom:1.4cqw;border-bottom:1px solid ${P.line}">
        <span>${esc(titleSample(t))}</span><span>2026 상반기</span>
      </div>`;
      // 본문 지면 구성 — 한 종류만 쓰면 보고서가 다 똑같아 보인다
      const bodyStyle = t.bodyStyle || 'default';
      if (WORD_STYLES.includes(bodyStyle)) return wordBody(bodyStyle);
      if (bodyStyle === 'marginal'){
        // 측주형 — 좌측 26%에 섹션 라벨·주석, 우측에 본문
        return `${runHead}
          <div style="display:flex;gap:3.4cqw">
            <div style="width:26%;flex-shrink:0;text-align:right">
              <div style="font-size:1.9cqw;letter-spacing:.28em;text-transform:uppercase;color:${cap};${bf}">Section 01</div>
              <div style="${tf};font-weight:700;font-size:2.8cqw;color:${P.text};margin-top:0.6cqw">${SAMPLE.sections[0]}</div>
              <div style="font-size:1.9cqw;color:${cap};line-height:1.6;margin-top:1.2cqw;${bf}">보고 배경과<br>조사 범위</div>
            </div>
            <div style="flex:1;padding-left:3.4cqw;border-left:1px solid ${P.line}">
              <div class="pv-para" style="color:${P.text};${bf};margin-top:0;max-width:94%">${SAMPLE.para}</div>
              ${table}
            </div>
          </div>
          ${footer('03', cap)}`;
      }
      if (bodyStyle === 'wordish'){
        // 실제 워드 과제 보고서 서식 — 제목 26pt / 섹션 14pt / 본문 12pt / 메타 9pt,
        // 위계는 1. → (1), 종결은 서술형(~합니다), 표는 전 셀 실선
        const h1 = (txt) => `<div style="${tf};font-weight:700;font-size:3.2cqw;color:${P.text};margin-top:3cqw">${txt}</div>`;
        const n1 = (n, txt) => `<div style="font-size:2.5cqw;font-weight:700;color:${P.text};margin-top:1.8cqw;${bf}">${n}. ${txt}</div>`;
        const n2 = (n, txt) => `<div style="font-size:2.4cqw;color:${P.text};margin-top:1cqw;padding-left:2.6cqw;line-height:1.7;${bf}">(${n}) ${txt}</div>`;
        return `
          <div style="${tf};font-weight:700;font-size:5.4cqw;color:${P.text};letter-spacing:-.01em">${esc(titleSample(t))}</div>
          <div style="font-size:2.3cqw;color:${cap};margin-top:0.8cqw;${bf}">${SAMPLE.reportSub}</div>
          <div style="font-size:2.1cqw;color:${cap};margin-top:1.6cqw;line-height:1.7;${bf}">
            ${SAMPLE.lb.author}: ${SAMPLE.author2}<br>${SAMPLE.lb.writeDate}: ${SAMPLE.fullDate}
          </div>
          ${h1(SAMPLE.sections[0])}
          <div class="pv-para" style="color:${P.text};${bf};margin-top:1.2cqw">${SAMPLE.para}</div>
          ${h1(SAMPLE.sections[1])}
          ${n1(1, SAMPLE.bullets[0])}
          ${n2(1, SAMPLE.calloutBody)}
          ${n2(2, SAMPLE.bullets[2])}
          ${n1(2, SAMPLE.bullets[1])}
          ${table}
          ${footer('03', cap)}`;
      }
      if (bodyStyle === 'outline'){
        // 한글 관공서 개조식 — □ ○ - 기호 위계, 명사형 종결, 글상자 요약
        const lv = (mark, txt, indent, bold) => `<div style="display:flex;gap:1.2cqw;margin-top:${indent ? 1 : 1.6}cqw;padding-left:${indent * 3.2}cqw;font-size:2.4cqw;line-height:1.7;color:${P.text};${bf}">
          <span style="color:${indent === 0 ? P.accent : cap};flex-shrink:0">${mark}</span>
          <span style="${bold ? 'font-weight:700' : ''}">${txt}</span></div>`;
        return `${runHead}
          ${lv('□', `<b>${SAMPLE.sections[0]}</b>`, 0)}
          ${lv('○', SAMPLE.para.replace(/입니다\.|됩니다\./g, '함'), 1)}
          ${lv('□', `<b>${SAMPLE.sections[1]}</b>`, 0)}
          ${SAMPLE.bullets.map(b => lv('○', b.replace(/합니다|입니다/g, '함'), 1)).join('')}
          ${lv('-', SAMPLE.calloutBody.replace(/\.$/, ''), 2)}
          <div style="border:1px solid ${P.text};padding:1.4cqw 2cqw;margin-top:2.4cqw">
            <div style="font-size:2.3cqw;font-weight:700;color:${P.text};${bf}">${SAMPLE.calloutTitle}</div>
            <div style="font-size:2.2cqw;color:${P.text};margin-top:0.5cqw;${bf}">${SAMPLE.calloutBody}</div>
          </div>
          ${table}
          <div style="font-size:2.1cqw;color:${cap};margin-top:1.6cqw;${bf}">${SAMPLE.attach}</div>
          ${footer('03', cap)}`;
      }
      if (bodyStyle === 'twocol'){
        // 2단 컬럼 + 드롭캡 — 학술 저널·매거진 지면
        const first = SAMPLE.para.charAt(0), rest = SAMPLE.para.slice(1);
        return `${runHead}
          ${qTitle(1, SAMPLE.sections[0], true)}
          <div style="display:flex;gap:3.2cqw;margin-top:2cqw">
            <div style="flex:1;font-size:2.2cqw;line-height:1.75;color:${P.text};${bf}">
              <span style="float:left;${tf};font-weight:700;font-size:5cqw;line-height:0.84;color:${P.accent};margin:0.35cqw 0.9cqw 0 0">${first}</span>${rest}
            </div>
            <div style="flex:1;font-size:2.2cqw;line-height:1.75;color:${P.text};${bf}">
              ${SAMPLE.bullets.map(b => `<div style="margin-bottom:0.8cqw">— ${b}</div>`).join('')}
            </div>
          </div>
          ${table}
          ${footer('03', cap)}`;
      }
      return `${runHead}
      ${qTitle(1, SAMPLE.sections[0], true)}
      ${para(SAMPLE.para)}
      ${h.code ? codeBlock : callout}
      ${table}
      ${footer('03', cap)}`;
    }
    case 'first-inline':
      if (WORD_STYLES.includes(t.bodyStyle)) return wordBody(t.bodyStyle);
      return `
      <div style="color:${P.text};${tf};${titleTypo(t, 5)}line-height:1.25">${esc(titleSample(t))}</div>
      <div style="color:${cap};${bf};font-size:2.6cqw;margin-top:1.2cqw">${SAMPLE.reportBy} · ${SAMPLE.fullDate}</div>
      <div style="height:0.7cqw;background:${P.accent};margin:2.6cqw 0 0.5cqw;width:100%"></div>
      ${para(SAMPLE.inlinePara)}
      ${bullets([SAMPLE.inlineBullets[0], SAMPLE.inlineBullets[1].replace('개선 필요', `<b style="color:${P.accent}">개선 필요</b>`)])}
      ${table}
      ${footer('1 / 2', cap)}`;
    case 'cv': return cvPageHTML(t, P);
    case 'folio': return folioPageHTML(t, P);
  }
  return '';
}
// 프롬프트 결과물의 "맨 첫 페이지" — 카드 썸네일에 사용
function firstPageKind(t){
  if (t.docType === 'report') return (t.structure || 'cover') === 'cover' ? 'cover' : 'first-inline';
  if (t.docType === 'cv') return 'cv';
  if (t.docType === 'folio') return 'folio';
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
  if (t.docType === 'cv') return item(t.photo ? '이력서 (사진 포함)' : '이력서 (사진 없음)', 'pv-page', 'cv');
  if (t.docType === 'folio') return item(t.photo ? '1p (사진 포함)' : '1p (사진 없음)', 'pv-page', 'folio');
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
.pv-table.center .pv-tr span,.pv-table.center .pv-tr span + span,.pv-table.center .pv-tr.body span:first-child{text-align:center}
.pv-table.wrap .pv-tr span{white-space:normal;word-break:keep-all;line-height:1.35;padding:1.3cqw 1.2cqw}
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
let sortMode = 'popular';

/* ================= 정렬 ================= */
const SORT_MODES = [
  {key:'popular', label:'사용빈도순'},
  {key:'name',    label:'가나다순'},
  {key:'new',     label:'최근 등록순'},
  {key:'old',     label:'오래된순'},
];
// 사용빈도 — 실사용 로그가 없으므로 실무에서 많이 고르는 카테고리를 앞에 세운다 (모던·심플 우선)
const CAT_ORDER = ['모던','심플','비즈니스','실무','기본','포토','테크','테크니컬','공공','학술','연구',
  '직무형','내추럴','강의교안','크리에이티브','럭셔리','레트로','개성','크래프트','카툰','재미','종교'];
const CAT_RANK = new Map(CAT_ORDER.map((c, i) => [c, i]));
const catRank = t => CAT_RANK.has(t.category) ? CAT_RANK.get(t.category) : 500;
// 카테고리와 무관하게 사용빈도순 맨 앞에 고정할 템플릿 (이름 기준, 순서대로)
const PINNED_NAMES = ['미니멀 젠', '클린 모던', '제로 UI', '화이트 페이퍼'];
const PIN_RANK = new Map(PINNED_NAMES.map((n, i) => [n, i]));
const pinRank = t => PIN_RANK.has(t.name) ? PIN_RANK.get(t.name) : Infinity;

function sortList(list){
  const byName = (a, b) => a.name.localeCompare(b.name, 'ko');
  const arr = [...list];
  switch (sortMode){
    case 'name': return arr.sort(byName);
    case 'new':  return arr.sort((a, b) => b._seq - a._seq || byName(a, b));
    case 'old':  return arr.sort((a, b) => a._seq - b._seq || byName(a, b));
    default:     return arr.sort((a, b) =>
      (pinRank(a) - pinRank(b) || 0) || catRank(a) - catRank(b) || byName(a, b));
  }
}
function renderSort(){
  const el = $('sortSel');
  el.innerHTML = SORT_MODES.map(s =>
    `<option value="${s.key}"${s.key === sortMode ? ' selected' : ''}>${s.label}</option>`).join('');
}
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
  if (list.some(t => isFav(t.id))) cats.splice(1, 0, '★ 즐겨찾기');
  cats.forEach(c => {
    const n = c === '전체' ? list.length
      : c === '★ 즐겨찾기' ? list.filter(t => isFav(t.id)).length
      : c === '커스텀' ? list.filter(t => t.custom).length
      : list.filter(t => t.category === c).length;
    const b = document.createElement('button');
    b.className = 'chip' + (c === '★ 즐겨찾기' ? ' fav' : '') + (currentCat === c ? ' on' : '');
    b.innerHTML = `${esc(c)} <span class="cnt">${n}</span>`;
    b.onclick = () => { currentCat = c; renderChips(); renderGrid(); };
    el.appendChild(b);
  });
}

/* ================= 컬러톤 검색 =================
   "네이비", "화이트 배경", "포인트 그린" 처럼 색으로 찾을 수 있게
   HEX를 색이름(계열)으로 환산해 검색 대상에 넣는다. */
function hexToHsl(hex){
  const h = String(hex || '').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  if (isNaN(n)) return null;
  const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  const l = (mx + mn) / 2;
  const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let hue = 0;
  if (d !== 0){
    if (mx === r) hue = ((g - b) / d) % 6;
    else if (mx === g) hue = (b - r) / d + 2;
    else hue = (r - g) / d + 4;
    hue = (hue * 60 + 360) % 360;
  }
  return { h: hue, s: sat, l };
}
// 색이름 — 한 색이 여러 이름으로 잡히게 (검색어를 좁게 외우지 않아도 되도록)
function colorNames(hex){
  const c = hexToHsl(hex);
  if (!c) return [];
  const out = [];
  const { h, s, l } = c;
  const push = (...xs) => out.push(...xs);
  if (s < 0.12){                                  // 무채색
    if (l > 0.93) push('화이트', '흰', '하얀', 'white');
    else if (l > 0.75) push('밝은회색', '라이트그레이', '연회색');
    else if (l > 0.45) push('회색', '그레이', 'gray', 'grey');
    else if (l > 0.18) push('진회색', '차콜', 'charcoal', '어두운회색');
    else push('검정', '블랙', '검은', 'black');
    return out;
  }
  const light = l > 0.62, dark = l < 0.34;
  if (h < 15 || h >= 345){ push('레드', '빨강', '빨간', 'red');
    if (dark) push('버건디', '와인', '진빨강'); if (light) push('연빨강', '살몬'); }
  else if (h < 40){ push('오렌지', '주황', 'orange');
    if (dark) push('브라운', '갈색', '테라코타'); if (light) push('살몬', '연주황', '피치'); }
  else if (h < 48){ push('앰버', '호박', 'amber', '황토'); }
  else if (h < 68){ push('옐로우', '노랑', '노란', 'yellow');
    if (dark) push('머스타드', '겨자'); if (light) push('연노랑', '레몬'); }
  else if (h < 100){ push('라임', '연두', '연두빛', 'lime', 'yellowgreen');
    if (dark) push('올리브', 'olive', '카키'); }
  else if (h < 160){ push('그린', '초록', '녹색', 'green');
    if (light) push('연두', '연녹', '민트그린'); if (dark) push('딥그린', '진초록', '포레스트'); }
  else if (h < 185){ push('민트', '틸', 'teal', 'mint');
    if (dark) push('딥틸', '청록'); }
  else if (h < 205){ push('시안', '스카이', '하늘', 'sky', 'cyan'); }
  else if (h < 240){ push('블루', '파랑', '파란', 'blue');
    if (light) push('하늘', '연파랑'); }
  else if (h < 262){ push('인디고', '남색', 'indigo'); }
  else if (h < 290){ push('퍼플', '보라', 'purple', '자주');
    if (light) push('연보라', '라벤더'); if (dark) push('딥퍼플', '진보라'); }
  else if (h < 320){ push('마젠타', 'magenta', '자홍'); }
  else { push('핑크', '분홍', 'pink'); if (light) push('연분홍'); }
  // 어두운 파랑 계열은 '네이비'로도 잡힌다
  if (h >= 200 && h < 262 && l < 0.35) push('네이비', 'navy', '감청');
  // 따뜻한 저채도 밝은 톤은 '베이지·크림'으로도
  if (h >= 20 && h < 60 && s < 0.35 && l > 0.85) push('베이지', '크림', 'ivory', '아이보리');
  if (s < 0.3) push('뮤트', '차분한', '저채도');
  if (s > 0.75 && l > 0.4 && l < 0.65) push('비비드', '선명한', '원색');
  if (light) push('밝은', '연한'); if (dark) push('어두운', '진한');
  return [...new Set(out)];
}
// 한글 색이름은 '~색'을 붙여 쓰는 게 자연스럽다 (초록색·파란색). 그 형태도 키워드에 넣는다
function withSuffix(names){
  const out = [];
  for (const n of names){
    out.push(n);
    if (/[가-힣]$/.test(n) && !/색$/.test(n)) out.push(n + '색');
  }
  return out;
}
// 템플릿의 검색 키워드 — 배경/포인트 색이름을 역할 접두어와 함께 만든다
function colorKeywords(t){
  const P = fullPalette(t);
  const bg = withSuffix(colorNames(P.bg)), ac = withSuffix(colorNames(P.accent)), cv = withSuffix(colorNames(P.coverBg));
  return [
    ...bg, ...bg.map(n => '배경 ' + n), ...bg.map(n => n + ' 배경'),
    ...ac, ...ac.map(n => '포인트 ' + n), ...ac.map(n => '강조 ' + n), ...ac.map(n => n + ' 포인트'),
    ...cv.map(n => '표지 ' + n),
  ].join(' ').toLowerCase();
}
const _colorKwCache = new Map();
function colorKw(t){
  const key = t.id + '|' + JSON.stringify(t.colors);
  if (!_colorKwCache.has(key)) _colorKwCache.set(key, colorKeywords(t));
  return _colorKwCache.get(key);
}

// 색 검색 매칭 — '초록색'처럼 접미사가 붙어도, '초록'만 쳐도 잡히게 양방향으로 본다
function matchColor(t, q){
  const kw = colorKw(t);
  const hit = (w) => kw.includes(w) || (w.length > 1 && kw.includes(w.replace(/색$/, '')));
  if (hit(q)) return true;
  // "진한 초록", "포인트 그린" 처럼 띄어 쓴 조합은 토큰이 모두 맞아야 한다
  const parts = q.split(/\s+/).filter(w => w.length > 1);
  return parts.length > 1 && parts.every(hit);
}

function filtered(){
  const q = query.trim().toLowerCase();
  const list = allTemplates(currentDoc).filter(t => {
    const mc = currentCat === '전체' ? true
      : currentCat === '★ 즐겨찾기' ? isFav(t.id)
      : currentCat === '커스텀' ? t.custom
      : t.category === currentCat;
    const ms = !q || t.name.toLowerCase().includes(q) || (t.mood||'').toLowerCase().includes(q)
      || t.category.toLowerCase().includes(q) || matchColor(t, q);   // 컬러톤 검색
    return mc && ms;
  });
  return sortList(list);
}

function renderGrid(){
  const grid = $('grid'); grid.innerHTML = '';
  grid.className = 'grid' + (A4_DOCS.has(currentDoc) ? ' a4' : '');
  const list = filtered();
  $('empty').hidden = list.length > 0;
  $('resultCnt').textContent = list.length + '개';
  ensureFonts(list.flatMap(t => [t.fonts.title, t.fonts.body]));
  const frag = document.createDocumentFragment();
  list.forEach(t => {
    const P = fullPalette(t);
    const kind = firstPageKind(t);
    const card = document.createElement('button');
    card.className = 'card';
    card.setAttribute('aria-label', t.name + ' 템플릿 열기');
    const fav = isFav(t.id);
    card.innerHTML = `
      <div class="thumb${A4_DOCS.has(t.docType) ? ' a4' : ''}" style="background:${pageBgFor(kind, P)};${pageDecoStyle(t, kind, P)}">
        ${pageRender(t, kind, P)}
        <span class="fav-btn${fav ? ' on' : ''}" role="button" tabindex="0"
              aria-pressed="${fav}" aria-label="${esc(t.name)} 즐겨찾기">${fav ? '★' : '☆'}</span>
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
    const star = card.querySelector('.fav-btn');
    const flip = e => {
      e.stopPropagation(); e.preventDefault();
      const on = toggleFav(t.id);
      star.classList.toggle('on', on);
      star.textContent = on ? '★' : '☆';
      star.setAttribute('aria-pressed', String(on));
      // 즐겨찾기 칩의 개수·표시 여부가 달라지므로 칩만 다시 그린다
      renderChips();
      // 즐겨찾기 목록을 보고 있을 때 해제하면 그 자리에서 사라져야 한다
      if (currentCat === '★ 즐겨찾기' && !on) renderGrid();
      showToast(on ? '즐겨찾기에 담았어요' : '즐겨찾기에서 뺐어요');
    };
    star.addEventListener('click', flip);
    star.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') flip(e); });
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
  t.createdAt = Date.now();
  t.name = name.trim();
  t.custom = true;
  delete t._seq;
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
  delete t._seq;   // 목록 순서용 임시 필드 — 저장하지 않는다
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
- docType: 용도 추정 — "ppt"(발표자료) | "report"(보고서) | "cv"(이력서) | "folio"(포트폴리오)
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
    docType: { type: 'string', enum: ['ppt', 'report', 'cv', 'folio'] },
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
  "name": "...", "docType": "ppt|report|cv|folio", "category": "...",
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
    createdAt: Date.now(),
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

/* 로고 = 홈 — 검색·필터·정렬을 초기화하고 맨 위로 */
$('homeBtn').onclick = () => {
  currentDoc = 'ppt'; currentCat = '전체'; query = ''; sortMode = 'popular';
  $('searchInput').value = '';
  renderSort(); renderTabs(); renderChips(); renderGrid();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

/* 헤더가 실제로 붙었을 때만 경계선을 보여준다 */
addEventListener('scroll', () => {
  document.querySelector('header').classList.toggle('stuck', window.scrollY > 4);
}, { passive: true });

$('themeBtn').onclick = () => {
  const root = document.documentElement;
  const cur = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = cur === 'dark' ? 'light' : 'dark';
};

/* datalist */
$('fontList').innerHTML = KNOWN_FONTS.map(f => `<option value="${f}">`).join('');
const ALL_CATS = [...new Set([...PPT_TEMPLATES, ...REPORT_TEMPLATES, ...CV_TEMPLATES, ...FOLIO_TEMPLATES].map(t => t.category))];
$('catList').innerHTML = ALL_CATS.map(c => `<option value="${esc(c)}">`).join('');

/* 정렬 */
$('sortSel').addEventListener('change', e => { sortMode = e.target.value; renderGrid(); });

/* 초기 렌더 */
renderSort(); renderTabs(); renderChips(); renderGrid();
/* 모든 템플릿의 글씨체를 미리 로드 (Google Fonts, 미설치 폰트 대비) */
ensureFonts(DOC_TYPES.map(d => d.key).flatMap(d => allTemplates(d)).flatMap(t => [t.fonts.title, t.fonts.body]));
