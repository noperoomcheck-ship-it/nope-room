// NOPE! 실상품 200종 데이터베이스 (합리적 리뷰 검증 통과분만 수록)
// 제외 기준: 단순 배송 지연·택배 파손·개인 색감 취향 불만
// 채택 기준: 구조·소재·공구·치수·유지관리·원상복구 등 객관적 실사용 리뷰 팩트

export const ITEMS_DB = [
  // ==================== 1. 책상 · 의자 (16종) ====================
  {
    id: 'ikea-lagkapten',
    brand: 'IKEA',
    name: '이케아 라그캅텐 / 린몬 책상',
    category: '책상·의자',
    verdict: 'NOPE',
    priceTier: '3~7만 원대',
    chips: ['종이 벌집 심재', '모니터암 금지', '흔들림 주의'],
    oneLiner: '속이 빈 종이 허니콤 구조라 무거운 모니터암 달면 상판이 푹 꺼짐.',
    specs: { dust: 2, deposit: 1, trouble: 5 },
    checks: [
      '겉은 시트지, 속은 종이 벌집 구조라 충격 시 함몰',
      '모니터암 클램프 강하게 조이면 상판 구멍·꺼짐 다수 보고',
      '공구: 전동드릴 없으면 다리 나사 체결 시 손목 무리'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['muji-pp-drawer', 'ikea-raskog'],
    goodLine: '3~7만 원대 가벼운 자취 입문 가격',
    checkLine: '속이 빈 벌집 심재라 모니터암 조이면 함몰',
    altName: '두닷 콰트로 / 데스커 (E0 풀판+스틸프레임)',
    altSearchKeyword: '두닷 콰트로 책상 1200',
    creatorPick: { source: '데스크테리어 채널 주의 품목 다수 언급', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '오늘의집 · 이케아',
      ratingSummary: '별점 높지만 단기 가벼운 사용 위주 후기 비중 높음',
      praised: '가볍고 가격이 싸서 당장 놓고 쓰기 좋음',
      repeatedComplaint: '모니터암·무거운 본체 올린 뒤 수개월 내 상판 꺼짐·흔들림 중복 지적',
      trapNote: '가벼운 노트북 위주 후기 별점이 높아 데스크 셋업용으로 오해하기 쉬움'
    },
    deepSpecs: [
      { k: '상판 심재', v: '종이 벌집(허니콤) 보드' },
      { k: '표면재', v: '아크릴·포일 도장 (모서리 찍힘 취약)' },
      { k: '모니터암 적합성', v: '비추천 (클램프 국소 압력 함몰)' }
    ],
    tierLadder: { budget: '두닷 콰트로 18T E0 풀판 (10만 대)', reference: '데스커 · 모션데스크 풀판 스틸 프레임' }
  },
  {
    id: 'dodot-quattro',
    brand: 'DODOT',
    name: '두닷 콰트로 책상',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '9~16만 원대',
    chips: ['전동드릴 권장', '무게 묵직함', '흔들림 적음'],
    oneLiner: '상판·프레임은 탄탄하지만 셀프 조립 시 전동드릴 없으면 손목 나감.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      'E0 등급 풀판 상판과 스틸 프레임 조합으로 듀얼 모니터암 거치 시에도 매우 안정적',
      '가성비 대비 흔들림이 적어 재택근무·게이밍 겸용 책상으로 만족도가 높음'
    ],
    cautions: [
      '무게감 있는 반제품이라 전동드릴 없이 조립하면 손목 피로가 큼 (수평 글라이드 조절 필수)'
    ],
    checks: [
      '리뷰 검증: E0 목재+스틸 프레임으로 듀얼 모니터암 거치 안정적',
      '반제품 배송이라 전동드릴 없으면 나사 조립 시간·피로 큼',
      '바닥 수평 안 맞을 땐 하단 글라이드 높이 조절 필수'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern', 'butter-pastel'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['muji-pp-drawer', 'ikea-raskog'],
    goodLine: 'E0 풀판+스틸 프레임으로 모니터암 안정적',
    checkLine: '묵직한 반제품이라 전동드릴 조립 권장',
    altName: '두닷 콰트로 에어 (모서리 라운드 마감)',
    altSearchKeyword: '두닷 콰트로 에어 책상',
    creatorPick: { source: '가성비 데스크셋업 유튜버 다수 추천', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '오늘의집 · 쿠팡',
      ratingSummary: '실사용자 장기 만족도 높은 입문 표준 책상',
      praised: '이 가격대에서 흔들림이 적고 모니터암이 튼튼히 물림',
      repeatedComplaint: '상자 무게·나사 조립 피로도 및 엣지 마감 호불호 중복 언급',
      trapNote: '성능은 검증됐으나 전동드릴 유무·이사 잦은 환경 여부를 먼저 따져야 함'
    },
    deepSpecs: [
      { k: '상판 심재 · 등급', v: '18T E0 파티클보드(풀판)' },
      { k: '표면 마감', v: 'LPM 저압 멜라민 (스크래치·열 방어 양호)' },
      { k: '하부 프레임', v: '스틸 사각 파이프 + 수평 조절 글라이드' }
    ],
    tierLadder: { budget: '두닷 콰트로 (9~16만 · 가성비 기준)', reference: '데스커 28T 또는 어고트론 모션데스크' }
  },
  {
    id: 'desker-desk',
    brand: 'DESKER',
    name: '데스커 컴퓨터 책상',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '15~25만 원대',
    chips: ['E0 풀판 자재', '기사 시공 옵션', '모니터암 안정적'],
    oneLiner: '튼튼한 스틸 프레임과 E0 상판 조합으로 재택·공부용 기본기가 탄탄한 책상.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '국내 생산 E0 등급 LPM 상판과 묵직한 스틸 프레임으로 듀얼 모니터암 거치 시 흔들림이 적음',
      '전문 기사 방문 시공 옵션을 고르면 수평 조절과 조립 부담 없이 바로 세팅 가능'
    ],
    pairTips: [
      '우드 톤 상판은 미세 나뭇결이 있어 필기가 잦다면 가죽/PVC 데스크매트나 화이트 상판 조합 추천',
      '팔걸이 높이 65cm 이상 의자는 하부 배선트레이 간섭 여부를 먼저 확인하면 동선이 깔끔함'
    ],
    checks: [
      '리뷰 검증: 우드톤 상판 나뭇결 요철 있어 필기 시 데스크매트 필요',
      '의자 팔걸이 높으면 하부 배선트레이에 걸려 깊이 못 넣음',
      '타공판·모니터암 설치 시 하부 글라이드 수평 조절 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '모던·스틸', '포근 내추럴'],
    pairIds: ['muji-pp-drawer', 'ikea-raskog'],
    goodLine: 'E0 풀판과 스틸 다리로 흔들림 없는 기본기',
    checkLine: '우드 상판 요철 있어 필기 시 매트 추천',
    altName: '데스커 화이트 기본 상판 + 멀티탭 배선트레이',
    altSearchKeyword: '데스커 컴퓨터 데스크 화이트',
    creatorPick: { source: 'IT·데스크테리어 유튜버 다수 장기 실사용 언급', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '오늘의집 · 브랜드몰',
      ratingSummary: '고연령·장기 재택 유저까지 재구매율 높은 스테디셀러',
      praised: '28T 두꺼운 상판·기사 시공·흔들림 없는 내구성',
      repeatedComplaint: '우드 상판 미세 요철과 배선트레이 간섭 주의',
      trapNote: '예산이 허락하면 입문 책상 2번 바꾸는 비용을 아끼는 구간'
    },
    deepSpecs: [
      { k: '상판 두께 · 등급', v: '28T E0 등급 LPM 상판 (모니터암 넉넉)' },
      { k: '시공 방식', v: '전문 기사 방문 설치 옵션 지원' },
      { k: '하중 · 구조', v: '스틸 H-프레임 보강대 내장' }
    ],
    tierLadder: { budget: '두닷 콰트로 (9~16만)', reference: '데스커 모션데스크 / 스틸케이스·허먼밀러' }
  },
  {
    id: 'ikea-trotten',
    brand: 'IKEA',
    name: '이케아 트로텐(TROTTEN) 수동 높낮이 책상',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '20~27만 원대',
    chips: ['수동 레버 귀찮음', '중앙프레임 간섭', '스탠딩 겸용'],
    oneLiner: '가성비 스탠딩 책상이지만 손잡이 돌리기 귀찮아 고정해 쓰기 십상.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '전기 콘센트·모터 고장 걱정 없이 스탠딩과 좌식을 오갈 수 있는 실속형 수동 높낮이 책상',
      '10만 원 후반대에서 이케아 특유의 견고한 하부 프레임 내구성을 갖춤'
    ],
    cautions: [
      '크랭크 손잡이를 직접 돌려야 해 자주 오르내리기 번거롭고, 중앙 프레임 때문에 클램프 액세서리 위치 확인 필요'
    ],
    checks: [
      '리뷰 검증: 수동 크랭크 회전 방식이라 잦은 높이 변경엔 번거로움',
      '하단 중앙 철제 프레임 간섭으로 모니터암·서랍 거치 위치 제한',
      '전동 대비 고장 적고 튼튼하나 전용 액세서리 호환성 부족'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['muji-pp-drawer', 'ikea-raskog'],
    goodLine: '전기 없이 수동으로 스탠딩 높이 조절 가능',
    checkLine: '크랭크 수동 회전이라 잦은 높낮이 조절 번거로움',
    altName: '고정형 데스커 책상 또는 전동 모션데스크',
    altSearchKeyword: '가성비 전동 모션데스크 1200'
  },
  {
    id: 'sofsys-desk',
    brand: 'SOFSYS',
    name: '소프시스 철제 프레임 책상',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '4~8만 원대',
    chips: ['나사홀 오차', '얇은 MDF 휨', '가성비 DIY'],
    oneLiner: '초저가 자취 책상이지만 나사 구멍 미세 오차·고하중 시 상판 휨 주의.',
    specs: { dust: 2, deposit: 1, trouble: 4 },
    pros: [
      '3~5만 원대 초저가 라인에서 가볍고 심플한 화이트/우드 감성을 내기 좋은 자취 입문용 책상',
      '혼자 들고 옮기기 부담 없는 무게라 단기 거주나 임시 작업대용으로 실속 있음'
    ],
    cautions: [
      '상판 두께가 얇아 무거운 모니터암·듀얼 모니터엔 부적합하며 나사 조립 시 수평 확인 필수'
    ],
    checks: [
      '리뷰 검증: 나사 구멍 오차·조립 중 시트지 긁힘 사례 보고',
      '상판 두께 얇아 대형 모니터 2~3대 올리면 중앙 미세 휨',
      '볼트 끝까지 안 조이거나 바닥 불균형 시 미세 흔들림'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['roomnhome-steel', 'ikea-raskog'],
    goodLine: '3~5만 원대 가볍고 깔끔한 자취 입문 책상',
    checkLine: '상판이 얇아 무거운 듀얼 모니터암엔 비추천',
    altName: '두닷 콰트로 / 에이픽스 1인 데스크',
    altSearchKeyword: '에이픽스 게이밍 컴퓨터 책상'
  },
  {
    id: 'apix-gaming-desk',
    brand: 'APIX',
    name: '에이픽스(APIX) 1인용 게이밍 책상',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '9~14만 원대',
    chips: ['가성비 10만원대', '컵·헤드셋 홀더', '흔들림 억제'],
    oneLiner: '10만 원 초반대에 튼튼한 스틸 다리와 컵·헤드셋 거치까지 챙긴 가성비 책상.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      'Z/K형 강철 프레임 구조로 동일 가격대 보급형 책상 대비 좌우 흔들림을 잘 잡아줌',
      '컵홀더·헤드셋 걸이·배선 홀이 기본 포함돼 별도 데스크 액세서리 추가 비용이 적음'
    ],
    pairTips: [
      '카본 블랙 상판이 인테리어에서 튄다면 모던 데스크패드나 화이트 상판 버전을 선택해 톤 조절 가능',
      '셀프 조립 시 상판 무게가 있으므로 바닥에 포장 박스를 깔고 뒤집어 조립하면 긁힘 방지'
    ],
    checks: [
      '리뷰 검증: 강철 Z/K 프레임으로 흔들림 적고 컵·헤드셋 홀더 실용적',
      '카본 패턴 상판은 스크래치에 강하나 내추럴 인테리어와 이질감',
      '상판 무게 무거워 20~30분 셀프 조립 시 공간 확보 필요'
    ],
    tones: ['steel-modern'],
    styles: ['모던·스틸'],
    pairIds: ['roomnhome-steel', 'ikea-raskog'],
    goodLine: '10만 원대 스틸 프레임+컵·헤드셋 홀더 포함',
    checkLine: '카본 톤이 튄다면 화이트/데스크패드 매치',
    altName: '에이픽스 화이트 게이밍/컴퓨터 데스크 1200',
    altSearchKeyword: '두닷 콰트로 화이트 책상'
  },
  {
    id: 'livart-ronan',
    brand: 'LIVART',
    name: '현대리바트 로넌 책상',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '18~35만 원대',
    chips: ['기사 방문 설치', 'E0 친환경 자재', '깔끔한 화이트/우드'],
    oneLiner: '기사 방문 시공으로 조립 스트레스 없이 안정적인 원룸 데스크 세팅이 가능한 모델.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '전문 설치 기사가 직접 조립 및 수평을 맞춰주므로 셀프 조립 실패나 볼트 풀림 걱정이 없음',
      'E0 등급 자재와 모서리 마감 완성도가 높아 자취방 화이트·우드 톤에 자연스럽게 어울림'
    ],
    pairTips: [
      '밝은 아이보리/화이트 상판은 볼펜·커피 착색 예방용 투명 매트를 함께 깔아두면 새것처럼 오래 사용',
      '원룸 벽면 폭이 120cm 전후라면 단독형 1200 사이즈 + 별도 3단 서랍 조합이 배치 전환에 유리'
    ],
    checks: [
      '리뷰 검증: 기사 직접 시공이라 조립 스트레스·흔들림 거의 없음',
      'E0 등급 자재로 새 가구 냄새 적고 화사한 톤 유지',
      '아이보리/화이트 상판에 볼펜·잉크 묻으면 지우기 까다로움'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['muji-pp-drawer', 'ikea-raskog'],
    goodLine: '기사 방문 시공으로 조립 피로 없이 깔끔',
    checkLine: '화이트 상판 잉크 이염 막으려면 투명매트 추천',
    altName: '리바트 로넌 단독형 1200 + 투명 매트',
    altSearchKeyword: '리바트 로넌 1200 단독 책상'
  },
  {
    id: 'iloom-roy',
    brand: 'ILOOM',
    name: '일룸 로이(ROY) 책상',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '35~70만 원대',
    chips: ['최상급 내구성', 'E0 자재+시공', '수납 확장성'],
    oneLiner: '초기 예산은 높지만 오래 써도 흔들림과 처짐이 거의 없는 정석형 데스크.',
    specs: { dust: 2, deposit: 2, trouble: 2 },
    pros: [
      '두꺼운 상판과 견고한 하부 구조로 고중량 모니터·책장 세팅에도 변형이 거의 없음',
      '전문 시공 포함 제품이라 마감이 깔끔하고 추후 A/S 및 부속 호환성이 뛰어남'
    ],
    pairTips: [
      '상부장·풀옵션보다 다리형 단독 책상으로 들이면 추후 이사나 방 구조 변경 시 배치가 훨씬 자유로움',
      '전용 멀티탭 홀더와 함께 쓰면 바닥으로 내려가는 선정리가 한 번에 해결됨'
    ],
    checks: [
      '리뷰 검증: E0 자재+전문 시공으로 튼튼하나 단독+책장 시 가격 부담',
      '무게 상당하고 벽 고정/상부장 결합 시 추후 재배치 번거로움',
      '시그니처 철제 타공판은 안 쓰면 먼지만 쌓인다는 후기 공존'
    ],
    tones: ['oak-natural', 'white-minimal', 'butter-pastel'],
    styles: ['포근 내추럴', '깔끔 미니멀'],
    pairIds: ['hanssem-sam', 'ikea-nesna'],
    goodLine: '두꺼운 상판과 시공 마감으로 변형 없음',
    checkLine: '단독형 책상으로 들이면 추후 방 재배치 수월',
    altName: '일룸 로이 다리형 단독 책상 1200',
    altSearchKeyword: '데스커 1200 기본 책상'
  },
  {
    id: 'sidiz-t50',
    brand: 'SIDIZ',
    name: '시디즈 T50 메쉬 의자',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '30~40만 원대',
    chips: ['목받침 유격', '원룸 부피 큼', '좌판 쿠션'],
    oneLiner: '국민 의자지만 목받침·허리지지대 헐거워짐과 큰 부피가 약점.',
    specs: { dust: 3, deposit: 2, trouble: 3 },
    pros: [
      '국내 대표 브랜드답게 부품 교체·A/S가 확실하고 통기성 좋은 메쉬 등판과 틸팅 완성도가 높음',
      '장시간 앉아 일해도 허리를 안정적으로 받쳐주어 중고 방어율과 신뢰도가 탄탄함'
    ],
    cautions: [
      '부피와 무게가 큰 편이라 4~5평 원룸에서는 동선을 확인하고, 헤드레스트 고정력 옵션을 체크할 것'
    ],
    checks: [
      '리뷰 검증: 헤드레스트·럼버서포트 고정력 점차 헐거워짐 다수 지적',
      '4~5평 원룸에선 의자 자체가 크고 묵직해 동선 압박',
      '장기간 사용 시 좌판 스펀지 꺼짐·메쉬 탄력 저하'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['roomnhome-steel', 'ikea-raskog'],
    goodLine: '국내 대표 브랜드답게 부품 교체',
    checkLine: '부피와 무게가 큰 편이라 4~5평 원룸에서는 동선을 확인하고',
    altName: '시디즈 T20 / 우레탄 무소음 바퀴 옵션',
    altSearchKeyword: '시디즈 T20 탭플러스 의자'
  },
  {
    id: 'iloom-ringo',
    brand: 'ILOOM',
    name: '일룸 링고(RINGO) 기능성 의자',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '20~28만 원대',
    chips: ['체형 맞춤 조절', '정자세 서포트', '탄탄한 내구'],
    oneLiner: '등판·좌판 깊이를 체형에 맞게 조절할 수 있어 작은 체구도 바른 자세를 잡기 좋은 의자.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '등판 높이와 좌판 깊이가 함께 움직이는 그로잉 구조라 작은 체구·여성 사용자에게 착좌감이 잘 맞음',
      '중심봉 고정형/발받침 등 옵션 선택 폭이 넓어 발이 뜨지 않고 안정적인 자세 유지에 유리'
    ],
    pairTips: [
      '장시간 성인 재택근무용이라면 회전형/고정형 바퀴 옵션과 좌판 폭을 체형에 맞춰 선택 권장',
      '메쉬·패브릭 컬러 커버를 씌우면 오염 관리와 계절별 온도 조절이 한결 편함'
    ],
    checks: [
      '리뷰 검증: 체형별 등판·좌판 깊이 조절 가능해 정자세 유지 우수',
      '학생·소체형 성인에 적합하며 일반 사무의자 대비 가격 높음',
      '과격한 이동 시 중심축 유격 주의(고정형/발받침 옵션 확인)'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['muji-pp-drawer', 'ikea-raskog'],
    goodLine: '등·좌판 깊이 조절로 작은 체형 정자세 최적',
    checkLine: '성인 장시간 재택용이면 좌판 폭·바퀴 확인',
    altName: '일룸 링고 커버 + 회전방지 싯브레이크 캐스터',
    altSearchKeyword: '시디즈 T20 메쉬 의자'
  },
  {
    id: 'xenics-arena',
    brand: 'XENICS',
    name: '제닉스 아레나 게이밍 의자',
    category: '책상·의자',
    verdict: 'NOPE',
    priceTier: '12~19만 원대',
    chips: ['여름 땀·열감', '양반다리 불가', 'PU 가죽 벗겨짐'],
    oneLiner: '버킷 시트가 어깨·골반을 조이고 여름엔 땀 차며 인조가죽 1~2년 내 벗겨짐.',
    specs: { dust: 3, deposit: 2, trouble: 5 },
    checks: [
      '가죽 모델 기준 여름 등·엉덩이 통기성 최악',
      '양쪽 버킷 날개 때문에 체격 크거나 양반다리 습관 있으면 불편',
      '1~2년 사용 시 인조가죽 가수분해 벗겨짐·팔걸이 유격 보고'
    ],
    tones: ['steel-modern'],
    styles: ['모던·스틸'],
    pairIds: ['roomnhome-steel', 'ikea-raskog'],
    goodLine: '레이싱 버킷 디자인과 팔걸이 각도 조절',
    checkLine: '여름 땀 차고 1~2년 내 인조가죽 벗겨짐 잦음',
    altName: '메쉬 등판 사무용 의자 (린백·시디즈)',
    altSearchKeyword: '통기성 좋은 메쉬 사무용 의자'
  },
  {
    id: 'secretlab-titan',
    brand: 'SECRETLAB',
    name: '시크릿랩 타이탄 에보 의자',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '55~75만 원대',
    chips: ['돌처럼 단단함', '50만+ 고가', '초고중량·거대'],
    oneLiner: '마감은 최상급이나 좌판·등받이가 매우 단단해 푹신한 착좌감 기대 시 후회.',
    specs: { dust: 2, deposit: 2, trouble: 3 },
    pros: [
      '합성피혁·자석 헤드필로우 등 디테일 마감과 하부 틸팅 메커니즘 완성도가 최상급',
      '고하중을 버티는 탄탄한 프레임으로 내구성이 매우 뛰어남'
    ],
    cautions: [
      '착좌감이 상당히 단단하고 의자 자체가 크고 무거워 푹신한 감이나 좁은 방 배치에는 호불호가 큼'
    ],
    checks: [
      '리뷰 검증: 정자세 지지 위해 착좌감 극도로 단단(허리통증 호불호)',
      '50~70만 원대 고가라 체형 안 맞을 시 기회비용 매우 큼',
      '무게·부피가 커서 좁은 자취방 이동·배치 어려움'
    ],
    tones: ['steel-modern'],
    styles: ['모던·스틸'],
    pairIds: ['roomnhome-steel', 'ikea-raskog'],
    goodLine: '최상급 마감과 묵직한 하부 틸팅 완성도',
    checkLine: '착좌감 매우 단단해 좁은 방·푹신파엔 비추천',
    altName: '쇼룸 시착 후 결정 또는 중가 메쉬체어',
    altSearchKeyword: '인체공학 메쉬 의자 요추지지'
  },
  {
    id: 'cloudback-chair',
    brand: 'CLOUDBACK',
    name: '클라우드백 메쉬/마이사이즈 체어',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '25~38만 원대',
    chips: ['요추지지 호불호', '어깨·허벅지 압박', '사이즈 선택 중요'],
    oneLiner: '등받이 굴곡이 체형과 안 맞으면 등 중앙이 뜨고 어깨·허벅지가 눌림.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '듀얼 요추 지지대 구조가 체형에 맞으면 허리를 탄탄하게 밀어주어 장시간 집중 작업에 유리',
      '사이즈(S/M/XL) 세분화로 내 키와 체중에 맞춘 선택이 가능함'
    ],
    cautions: [
      '볼록한 요추지지대와 날개형 등판이 마른 체형이나 특정 어깨 폭엔 압박감을 줄 수 있어 사이즈 표 필수 확인'
    ],
    checks: [
      '리뷰 검증: 볼록한 요추지지대+날개 구조가 마른/특정 체형엔 압박감',
      '좌판 앞쪽 경사 구조에 따라 허벅지 뒤쪽 저림 후기 존재',
      'S/M/XL 사이즈 선택이 중요해 키·체중 기준 꼭 확인'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['roomnhome-steel', 'ikea-raskog'],
    goodLine: '체형 맞으면 듀얼 요추지지대 허리 밀착 우수',
    checkLine: '날개형 등판 압박 줄 수 있어 S/M/XL 사이즈 확인',
    altName: '평탄한 등판형 메쉬 사무용 의자',
    altSearchKeyword: '시디즈 T20 사무용 의자'
  },
  {
    id: 'leanback-chair',
    brand: 'LEANBACK',
    name: '린백(LEANBACK) 가성비 의자',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '10~18만 원대',
    chips: ['플라스틱 마감', '장시간 쿠션꺼짐', '틸팅 소음'],
    oneLiner: '10만 원대 가성비는 좋으나 마감 거칠고 하루 8시간+ 작업엔 쿠션 금방 꺼짐.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '10만 원 초반 예산에서 메쉬 통기성과 기본 틸팅·헤드레스트 구성을 모두 갖춘 가성비 의자',
      '디자인이 무난해 화이트·그레이톤 원룸 데스크테리어에 부담 없이 매치됨'
    ],
    cautions: [
      '사출 플라스틱 마감이 투박할 수 있으며, 하루 8시간 이상 헤비 유저보다는 가벼운 학습·작업용에 적합'
    ],
    checks: [
      '리뷰 검증: 사출 플라스틱 단면·볼트 홀 등 디테일 마감 아쉬움',
      '팔걸이 유격 및 틸팅 잠금장치 소음이 비교적 빨리 발생',
      '가벼운 학습용엔 무난하나 장시간 재택엔 허리 지지력 한계'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['muji-pp-drawer', 'ikea-raskog'],
    goodLine: '10만 원 초반에 메쉬 통기성+헤드레스트',
    checkLine: '플라스틱 마감 투박하며 장시간 작업엔 쿠션 한계',
    altName: '예산 추가 가능 시 시디즈 T20 / 중가 메쉬체어',
    altSearchKeyword: '시디즈 T20 메쉬 의자'
  },
  {
    id: 'ikea-nisse',
    brand: 'IKEA',
    name: '이케아 니세(NISSE) 접이식 의자',
    category: '책상·의자',
    verdict: 'NOPE',
    priceTier: '2~3만 원대',
    chips: ['쿠션 0%', '장시간 허리통증', '겨울 냉기'],
    oneLiner: '예쁘고 접히지만 플라스틱 좌판이라 재택 2시간 넘기면 엉덩이 아픔.',
    specs: { dust: 1, deposit: 1, trouble: 4 },
    checks: [
      '딱딱한 플라스틱+직각 등받이(방석 필수)',
      '손님용 보조 의자엔 좋으나 메인 책상 의자로는 비추',
      '스틸 프레임+플라스틱이라 겨울 착석 시 매우 차가움'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['muji-pp-drawer', 'ikea-raskog'],
    goodLine: '접어서 벽 틈에 세워두기 좋은 보조 의자',
    checkLine: '딱딱한 플라스틱 좌판이라 장시간 착석 불가',
    altName: '쿠션 패브릭 접이식 의자 / 사무용 메쉬의자',
    altSearchKeyword: '자취방 쿠션 인테리어 의자'
  },
  {
    id: 'cheap-pu-chair',
    brand: '쿠팡·오늘의집',
    name: '3~5만 원대 초저가 PU·메쉬 의자',
    category: '책상·의자',
    verdict: 'NOPE',
    priceTier: '3~5만 원대',
    chips: ['PU 가루 날림', '장판 찍힘', '3개월 삐걱'],
    oneLiner: '1년 지나면 인조가죽 가루 떨어지고 저가 바퀴가 장판에 검은 자국 남김.',
    specs: { dust: 3, deposit: 4, trouble: 5 },
    checks: [
      '저가 플라스틱 바퀴가 장판 찍어 원상복구 감액',
      '저가 PU 가죽 1~2년 내 갈라지고 검은 가루 날림',
      '볼트 풀리며 3개월 만에 삐걱거림 발생'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['roomnhome-steel', 'ikea-raskog'],
    goodLine: '3~5만 원대 부담 없는 임시 책상 의자',
    checkLine: '인조가죽 가루 떨어짐과 저가 바퀴 장판 자국 주의',
    altName: '우레탄 바퀴 + 패브릭/메쉬 + 투명 의자매트',
    altSearchKeyword: '투명 의자매트 장판보호'
  },

  // ==================== 2. 수납 · 행거 · 서랍 (18종) ====================
  {
    id: 'ikea-mulig',
    brand: 'IKEA',
    name: '이케아 뮬리그(MULIG) 스탠드 행거',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '1~2만 원대',
    chips: ['겨울코트 휘어짐', '먼지 노출', '좌우 흔들림'],
    oneLiner: '가성비 좋지만 겨울 패딩·코트 빽빽이 걸면 봉 휘고 흔들림.',
    specs: { dust: 5, deposit: 1, trouble: 3 },
    pros: [
      '1~2만 원대 초가성비에 슬림한 화이트 스틸 라인이라 좁은 방 틈새에 두기 깔끔함',
      '조립이 간단해 데일리 셔츠나 다음 날 입을 외투 걸이 용도로 활용도가 좋음'
    ],
    cautions: [
      '겨울 패딩·롱코트를 빽빽하게 걸면 중앙 파이프가 휠 수 있으니 가벼운 데일리 의류 위주 배치 권장'
    ],
    checks: [
      '리뷰 검증: 셔츠 위주엔 OK, 겨울 외투 과적 시 파이프 휨',
      '오픈형이라 2주 만에 옷 어깨 먼지 쌓임',
      '기본 부속 동봉 (십자드라이버 있으면 더 단단히 고정)'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '1~2만 원대 슬림 화이트 틈새 행거',
    checkLine: '무거운 겨울 코트 과적 시 중앙 파이프 휨 주의',
    altName: '반투명 행거 커버 병행 또는 도어형 슬림 옷장',
    altSearchKeyword: '행거 먼지방지 반투명 커버'
  },
  {
    id: 'ikea-rigga',
    brand: 'IKEA',
    name: '이케아 릭가(RIGGA) 이동식 행거',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '2~3만 원대',
    chips: ['바퀴 끌면 나사풀림', '과적 시 휨', '먼지 노출'],
    oneLiner: '높이 조절은 편하지만 바퀴로 끌고 다니면 나사 풀려 주기적 재조임 필수.',
    specs: { dust: 5, deposit: 1, trouble: 3 },
    pros: [
      '하단 선반(신발·박스 보관)과 상단 높이 조절 봉까지 갖춰 수납 유연성이 좋은 이동식 행거',
      '바퀴가 달려 청소할 때 방 구석으로 살짝 밀어두기 편리함'
    ],
    cautions: [
      '바퀴로 자주 이동하면 연결 나사가 느슨해지기 쉬워 동봉 렌치를 보관해 두고 가끔 조여주는 것이 좋음'
    ],
    checks: [
      '리뷰 검증: 이동 시 나사 풀림 잦아 동봉 렌치 보관 필수',
      '무거운 코트 몰리면 중앙 파이프 미세 휨',
      '알록달록한 옷 노출 시 원룸이 좁아 보임'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '하단 신발 선반과 높이 조절까지 갖춘 이동 행거',
    checkLine: '자주 끌고 다니면 나사 풀려 주기적 재조임 필요',
    altName: '커튼/도어형 슬림 드레스룸 수납장',
    altSearchKeyword: '도어형 슬림 옷장 600'
  },
  {
    id: 'wangja-hanger',
    brand: '왕자행거',
    name: '왕자행거 천장고정 압축 행거',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '3~7만 원대',
    chips: ['지지대 밀림 주의', '혼자 수직 어려움', '3개월 재조임'],
    oneLiner: '수납력 최고지만 천장 지지대 나사 안 조여주면 자다 행거 무너짐.',
    specs: { dust: 4, deposit: 3, trouble: 4 },
    pros: [
      '바닥 면적을 거의 쓰지 않으면서 벽 한 면을 통째로 드레스룸으로 만드는 압도적인 수납력',
      '못질 없이 천장과 바닥 사이 압축 고정 방식이라 보증금 부담이 적음'
    ],
    cautions: [
      '석고보드 천장 보호 패드를 꼭 대고 설치해야 하며, 3~6개월마다 스프링 장력을 한 번씩 재확인할 것'
    ],
    checks: [
      '리뷰 검증: 3~6개월마다 천장 압축 스프링 재고정 필수',
      '혼자 완벽한 수직 맞추기 까다로움',
      '천장 석고보드 약하면 지지판 아래 보호 패드 덧대기 필수'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '바닥 차지 없이 벽 한 면을 드레스룸화',
    checkLine: '석고보드 천장 보호패드 필수·3~6개월 점검',
    altName: '커튼 포함형 왕자행거 + 천장 보호패드',
    altSearchKeyword: '왕자행거 커튼형 보호패드'
  },
  {
    id: 'comet-tension-rod',
    brand: 'COUPANG · 코멧',
    name: '코멧 무타공 압축봉 행거',
    category: '수납·행거',
    verdict: 'NOPE',
    priceTier: '1만 원대',
    chips: ['무게에 미끄러짐', '석고벽 찌그러짐', '수평 난이도'],
    oneLiner: '겨울 패딩 걸면 스프링 힘 못 버텨 스르륵 떨어지고 벽지 파손 위험.',
    specs: { dust: 3, deposit: 4, trouble: 5 },
    checks: [
      '겨울옷·두꺼운 암막커튼 걸면 시간 지나 추락 빈번',
      '꽉 조이다 원룸 석고보드·실크벽지 파임 주의',
      '얇은 커튼·가벼운 수건 용도로만 사용'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '못질 없이 10분 만에 설치하는 초저가 압축봉',
    checkLine: '겨울 외투 무게 못 버텨 스프링 추락 위험 높음',
    altName: '바닥 지지형 슬림 스탠드 옷장',
    altSearchKeyword: '원룸 슬림 도어 옷장'
  },
  {
    id: 'marketb-quattro-hanger',
    brand: 'MARKETB',
    name: '마켓비 콰트로/피아노 철제 행거',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '4~8만 원대',
    chips: ['설명서 불친절', '도장 까짐 주의', '가조립 필수'],
    oneLiner: '튼튼하지만 설명서 부실해 방향 반대로 끼우기 쉬움. 가조립 후 꽉 조여야 함.',
    specs: { dust: 4, deposit: 1, trouble: 3 },
    pros: [
      '기둥이 굵은 철제 프레임이라 흔한 1단 행거보다 흔들림 없이 안정적이고 수납하중이 넉넉함',
      '선반과 행거봉을 함께 조합해 모자·가방·리빙박스까지 깔끔하게 정리 가능'
    ],
    cautions: [
      '부품 방향이 헷갈릴 수 있어 처음부터 나사를 꽉 조이지 말고 전체 가조립 후 수평을 맞추며 마감 권장'
    ],
    checks: [
      '리뷰 검증: 부속 방향 헷갈리기 쉬워 2인 조립 권장',
      '처음부터 꽉 조이지 말고 전체 가조립→수평→마무리',
      '조립 중 철제끼리 부딪히면 도장 까짐'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['apix-gaming-desk', 'ikea-tertial'],
    goodLine: '굵은 철제 기둥과 선반 조합으로 하중 안정적',
    checkLine: '부품 방향 헷갈리기 쉬워 가조립 후 수평 마감',
    altName: '커버 포함형 철제 옷장',
    altSearchKeyword: '커버형 튼튼한 철제 옷장'
  },
  {
    id: 'ikea-helmer',
    brand: 'IKEA',
    name: '이케아 헬메르(HELMER) 철제 서랍',
    category: '수납·행거',
    verdict: 'NOPE',
    priceTier: '5~7만 원대',
    chips: ['조립 극악', '장갑·펜치 필수', '철판 찰랑소음'],
    oneLiner: '예쁘지만 얇은 철판 구부리며 조립하다 손 베이기 쉽고 소음 큼.',
    specs: { dust: 1, deposit: 1, trouble: 4 },
    checks: [
      '철판 꺾쇠 구부리는 조립 → 목장갑·펜치 필수',
      '서랍 레일 없이 철판끼리 닿아 여닫을 때 찰랑 소음',
      '수평 조금만 틀어져도 서랍 뻑뻑함'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['apix-gaming-desk', 'ikea-tertial'],
    goodLine: '슬림 폭으로 책상 옆·밑에 쏙 들어가는 철제 서랍',
    checkLine: '얇은 철판 구부리는 조립 난이도와 손 베임 주의',
    altName: '무인양품 PP 서랍장 (완제품, 조립 0분)',
    altSearchKeyword: '무인양품 PP 서랍장'
  },
  {
    id: 'ikea-alex',
    brand: 'IKEA',
    name: '이케아 알렉스(ALEX) 5단 서랍유닛',
    category: '수납·행거',
    verdict: 'NOPE',
    priceTier: '11~14만 원대',
    chips: ['조립 2시간+ 극악', '책상높이 호환주의', '무광 손때'],
    oneLiner: '국민 책상 서랍이지만 부품 수 최상급(전동드릴 필수) + 기존 책상 밑에 안 들어갈 수 있음.',
    specs: { dust: 2, deposit: 2, trouble: 4 },
    checks: [
      '레일·판넬 방향 헷갈리기 쉽고 전동드릴 없으면 손목 무리',
      '기존 책상 하부 높이 실측 안 하면 안 들어가거나 의자 걸림',
      '화이트 무광 기준 손때·화장품·볼펜 이염 취약'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '책상 상판 받침 겸용 5단 대용량 수납 서랍',
    checkLine: '부품 수 최상급(전동드릴 필수)+높이 체크',
    altName: '무인양품 PP 서랍 또는 완제품 3단 이동식 서랍',
    altSearchKeyword: '완제품 이동식 책상 밑 서랍장'
  },
  {
    id: 'muji-pp-drawer',
    brand: 'MUJI',
    name: '무인양품 PP 폴리프로필렌 서랍장',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '2~5만 원대(단품)',
    chips: ['조립 0분 완제품', '모듈 규격 통일', '이사 간편'],
    oneLiner: '조립 없이 바로 쓰고 이사 갈 때도 그대로 들고 옮길 수 있는 가장 실속 있는 수납장.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '완제품이라 조립 시간이 0분이고 가벼워 1인 가구도 방 안 배치 이동·이사가 매우 수월함',
      '가로·깊이 규격이 표준화되어 단품을 하나씩 사도 레고처럼 깔끔하게 적층 확장 가능'
    ],
    pairTips: [
      '속이 비쳐 지저분해 보이는 게 싫다면 화이트그레이(불투명) 라인을 고르면 시각적 노이즈가 확 줄어듦',
      '옷을 꽉 채워 서랍 끝까지 자주 당긴다면 프레임 뒤쪽 클립으로 살짝 고정해 두면 탈선 방지'
    ],
    checks: [
      '리뷰 검증: 서랍 스토퍼 약해 세게 당기면 탈선(뒤쪽 더블클립으로 해결)',
      '플라스틱 특성상 모서리 정전기 먼지 붙음',
      '규격 칼같이 맞고 이사 갈 때 그대로 들고 이동 가능'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '조립 0분 완제품+이사할 때 그대로 이동 가능',
    checkLine: '깔끔한 가림 수납엔 불투명 화이트그레이 추천',
    altName: '무인양품 PP 케이스 화이트그레이(불투명)',
    altSearchKeyword: '무인양품 PP 케이스 화이트그레이'
  },
  {
    id: 'marketb-mkb-cabinet',
    brand: 'MARKETB',
    name: '마켓비 MKB 철제 캐비닛',
    category: '수납·행거',
    verdict: 'NOPE',
    priceTier: '6~12만 원대',
    chips: ['이케아급+ 조립지옥', '철제 깡통소음', '설명서 불친절'],
    oneLiner: '컬러 인테리어 효과 최고지만 수십 개 나사·철판 조립하다 손 베임 주의.',
    specs: { dust: 1, deposit: 2, trouble: 4 },
    checks: [
      '그림 설명서 불친절 + 철판 날카로워 장갑 필수',
      '문 닫을 때 얇은 철판 깡통 소리 울림',
      '얇은 강판 특성상 모서리 미세 찌그러짐 주의'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀', '컬러 포인트'],
    pairIds: ['apix-gaming-desk', 'ikea-tertial'],
    goodLine: '포인트 컬러감 예쁜 콤팩트 철제 캐비닛',
    checkLine: '나사가 많고 철판 마감이 날카로워 장갑 필수',
    altName: '완제품 캐비닛 또는 룸앤홈 스틸선반',
    altSearchKeyword: '완제품 철제 캐비닛 수납장'
  },
  {
    id: 'ikea-malm',
    brand: 'IKEA',
    name: '이케아 말름(MALM) 서랍장',
    category: '수납·행거',
    verdict: 'NOPE',
    priceTier: '12~25만 원대',
    chips: ['전동드릴+망치 필수', '벽타공 권장', '초고중량'],
    oneLiner: '수납력 좋지만 조립 2시간+ 무게 40kg대라 원룸 이사·원상복구에 치명적.',
    specs: { dust: 1, deposit: 4, trouble: 4 },
    checks: [
      '서랍 다 열면 앞으로 넘어져 벽 타공 고정(안티팁) 권장',
      '십자·전동드릴·망치 별도 필요, 파티클보드 습기 취약',
      '조립 후 매우 무거워 혼자 방 배치 바꾸기 어려움'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '깊고 넉넉한 국민 서랍장 디자인',
    checkLine: '조립 2시간+40kg대 무게라 원룸 이사에 불리',
    altName: '리빙박스 모듈 또는 3단 경량 서랍장',
    altSearchKeyword: '원룸 3단 모듈 서랍장 완제품'
  },
  {
    id: 'ikea-eket',
    brand: 'IKEA',
    name: '이케아 에케트(EKET) 큐브 수납장',
    category: '수납·행거',
    verdict: 'NOPE',
    priceTier: '3~9만 원대',
    chips: ['조립 이케아 최악급', '다리 미타공', '문짝 단차'],
    oneLiner: '뒷판 90도 끼우기 극악이라 패널 파손 빈번 + 다리 구멍 없어 전동드릴 필수.',
    specs: { dust: 2, deposit: 2, trouble: 5 },
    checks: [
      '마지막 패널 90도 끼우는 구조가 뻑뻑해 파손·손다침 다수',
      '다리 추가 시 나사 구멍 미타공 많아 전동드릴 필수',
      '도어형 모듈은 경첩 오차로 문짝 양쪽 단차 맞추기 까다로움'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '원하는 모듈로 쌓는 컬러 큐브 수납장',
    checkLine: '뒷판 90도 결합이 까다로워 패널 파손 빈번',
    altName: '완제품 큐브 수납장 또는 무인양품 수납',
    altSearchKeyword: '완제품 모듈 큐브 수납장'
  },
  {
    id: 'ikea-baggebo',
    brand: 'IKEA',
    name: '이케아 바게보(BAGGEBO) 수납장·책장',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '3~5만 원대',
    chips: ['30분 쉬움', '종이포일 약함', '고하중 휨'],
    oneLiner: '극가성비+조립 30분 컷이나 종이 포일 마감이라 습기와 무거운 책에 약함.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '3~5만 원대 가격으로 도어 수납장·책장을 들일 수 있고, 30분 내외로 조립이 끝나는 입문용 모델',
      '화이트 메탈/우드 조합이 가벼워 작은 원룸에서도 답답해 보이지 않음'
    ],
    cautions: [
      '종이 포일 마감 보드이므로 물기가 닿는 주방보다 거실/침실용 가벼운 소품·문고판 수납용으로 적합'
    ],
    checks: [
      '리뷰 검증: 초보자 혼자 30분 컷이나 나사 과조임 시 헛돌 수 있음',
      '파티클보드+종이 포일 마감이라 물기·고하중 책 적재 시 휨',
      '가벼운 소품·잡화 수납용으로 적합'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '3~5만 원대에 30분 컷으로 세팅하는 도어장',
    checkLine: '종이포일 마감이라 물기 피하고 가벼운 소품 수납',
    altName: '한샘 샘책장 / 룸앤홈 스틸선반',
    altSearchKeyword: '룸앤홈 스틸 모듈 선반'
  },
  {
    id: 'ikea-ivar',
    brand: 'IKEA',
    name: '이케아 이바르(IVAR) 원목 선반',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '8~18만 원대',
    chips: ['생나무 거친마감', '사포질 권장', '벽고정 필수'],
    oneLiner: '감성 좋지만 무가공 소나무라 가시 박힘 주의(사포·바니시 셀프 권장).',
    specs: { dust: 4, deposit: 3, trouble: 3 },
    pros: [
      '무가공 소나무 원목 특유의 내추럴한 감성이 좋고, 선반 칸 높이를 자유롭게 바꿔 쓸 수 있음',
      '원하는 컬러로 바니시·오일 스테인 셀프 커스터마이징하기 딱 좋은 베이스 선반'
    ],
    cautions: [
      '마감이 안 된 생나무라 모서리가 거칠 수 있어 가볍게 사포질·바니시를 칠하고, 높은 모델은 전도 주의'
    ],
    checks: [
      '리뷰 검증: 마감 안 된 생나무 상태라 표면 거칠고 나무 가시 주의',
      '오픈 선반 구조라 먼지 쌓여 박스 수납 병행 추천',
      '높이 있는 유닛은 전도 방지를 위해 벽 고정 안내'
    ],
    tones: ['oak-natural', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '컬러 포인트'],
    pairIds: ['livart-ronan', 'ikea-nesna'],
    goodLine: '생나무 원목 감성과 자유로운 선반 높이 조절',
    checkLine: '거친 표면 사포질·바니시 후 쓰면 마감 업그레이드',
    altName: '샌딩·코팅 마감된 원목/스틸 선반',
    altSearchKeyword: '바니시 마감 원목 선반장'
  },
  {
    id: 'ikea-fjallbo',
    brand: 'IKEA',
    name: '이케아 피엘보(FJÄLLBO) 철제·원목 선반',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '12~22만 원대',
    chips: ['전동드릴+2인', '문짝 수평 조절', '묵직한 무게'],
    oneLiner: '인더스트리얼 감성·내구 좋으나 나사 많아 전동드릴+2인 조립 필수.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '철제 메쉬 도어와 원목 상판 조합으로 인더스트리얼·홈카페장 무드를 내기에 완성도가 높음',
      '리모컨 신호·와이파이 전파가 메쉬 도어를 통과해 공유기/셋톱박스 수납 TV장으로 아주 유용'
    ],
    cautions: [
      '나사 개수가 많아 전동드릴과 2인 조립이 편하며, 문짝 단차를 맞추기 위해 마지막 나사 체결 전 수평 조정 필요'
    ],
    checks: [
      '리뷰 검증: 나사 수 많아 전동드릴 없으면 손목 아프고 2인 수평 권장',
      '철제 망+원목 조합이라 조립 오차 시 문짝 단차 스트레스',
      '완성 후 묵직하고 튼튼해 TV장·홈카페장 만족도 높음'
    ],
    tones: ['walnut-vintage', 'steel-modern', 'sage-terracotta'],
    styles: ['감성 빈티지', '모던·스틸'],
    pairIds: ['desker-desk', 'marketb-rusta'],
    goodLine: '철제 메쉬 도어로 리모컨·와이파이 통과 우수',
    checkLine: '나사가 많아 전동드릴+2인 수평 조립 권장',
    altName: '룸앤홈 스틸선반 (더 가볍고 간단한 조립)',
    altSearchKeyword: '룸앤홈 스틸 거실장 선반'
  },
  {
    id: 'ikea-raskog',
    brand: 'IKEA',
    name: '이케아 라스크호그(RÅSKOG) 3단 카트',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '3~4만 원대',
    chips: ['35cm 틈새 수납', '360° 바퀴 이동', '분체도장 스틸'],
    oneLiner: '냉장고 옆·책상 옆 좁은 틈새를 알차게 채워주는 튼튼한 이동식 만능 트롤리.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '35×45cm 콤팩트한 바닥 면적으로 원룸 주방·침대 옆·화장대 보조 수납으로 활용도가 매우 높음',
      '파우더 코팅 스틸 프레임으로 튼튼하고 중간 선반 높이를 물건 크기에 맞춰 조절 가능'
    ],
    pairTips: [
      '최상단에 전용 대나무 뚜껑(HOGSMA)을 얹으면 협탁·임시 테이블로도 겸용 가능',
      '메쉬 바닥 틈이 신경 쓰이는 작은 소품(립밤·문구류)은 실리콘 매트나 소형 트레이를 깔아주면 깔끔함'
    ],
    checks: [
      '리뷰 검증: 바구니 바닥 메쉬 구멍 → 작은 소품 빠짐(이너매트 추천)',
      '짐 가득 실으면 바퀴 핸들링 다소 뻑뻑함',
      '간이 렌치 동봉 (십자드라이버 있으면 더 단단히 체결)'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '35cm 틈새에 쏙 들어가는 360도 만능 트롤리',
    checkLine: 'HOGSMA 대나무 상판 얹으면 협탁으로도 겸용',
    altName: '이케아 라스크호그 + 호그스마(HOGSMA) 상판',
    altSearchKeyword: '라스크호그 호환 상판 매트'
  },
  {
    id: 'ikea-billy',
    brand: 'IKEA',
    name: '이케아 빌리(BILLY) 책장',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '7~12만 원대',
    chips: ['80cm 선반 U자 휨', '얇은 종이뒷판', '벽고정 필수'],
    oneLiner: '깔끔하지만 80cm 폭 모델은 무거운 책 꽂으면 가운데 선반이 휘어짐.',
    specs: { dust: 3, deposit: 3, trouble: 3 },
    pros: [
      '슬림한 깊이와 다양한 폭·높이 옵션으로 좁은 복도나 벽면을 깔끔한 서재로 바꾸기 좋은 스테디셀러',
      '유리문/도어 부속을 추가해 먼지 막이 장식장으로 확장하기 쉬움'
    ],
    cautions: [
      '80cm 넓은 폭 모델은 무거운 전공서적을 가득 꽂으면 선반이 휠 수 있어 책이 많다면 40cm 폭 권장'
    ],
    checks: [
      '리뷰 검증: 넓은 폭에 전공서적 가득 채우면 선반 중앙 U자 처짐',
      '뒷판이 매우 얇아 못질 시 찢어짐 주의',
      '높이 높아 벽 고정 브래킷 안내(원룸 타공 제약 확인)'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '슬림 깊이로 좁은 벽면을 서재로 바꾸는 책장',
    checkLine: '무거운 책 많다면 처짐 적은 40cm 폭 모델 권장',
    altName: '40cm 슬림형 빌리 또는 한샘 샘책장',
    altSearchKeyword: '이케아 빌리 40cm 책장'
  },
  {
    id: 'ikea-kallax',
    brand: 'IKEA',
    name: '이케아 칼락스(KALLAX) 정사각 선반',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '6~12만 원대',
    chips: ['허니콤 무거움', '재조립 약함', '칸 규격 고정'],
    oneLiner: 'LP·인테리어 예쁘지만 속이 허니콤이라 분해 후 재조립하면 헐거워짐.',
    specs: { dust: 3, deposit: 2, trouble: 3 },
    pros: [
      '정사각 큐브 비율이 시각적으로 안정적이며 LP 레코드판·도트 바스켓 수납 규격과 딱 맞음',
      '방 한가운데 파티션(공간 분리) 용도로 세워도 양면 모두 깔끔하게 보임'
    ],
    cautions: [
      '속이 허니콤 심재라 무게는 가볍지만 분해 후 재조립하면 나사홀이 헐거워져 한 자리 고정 사용 권장'
    ],
    checks: [
      '리뷰 검증: 분해·재조립 시 나사 구멍 헐거워져 흔들림 발생',
      '정사각 칸 고정이라 긴 물건·큰 박스 안 들어감',
      '오픈 칸 많으면 지저분해 보여 전용 바스켓 필수'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '감성 빈티지'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: 'LP판·정사각 바스켓 규격 딱 맞는 파티션 선반',
    checkLine: '허니콤 심재라 분해 재조립하면 헐거워져 고정 추천',
    altName: '칼락스 전용 드뢰나(DRÖNA) 수납함 조합',
    altSearchKeyword: '이케아 드뢰나 수납함'
  },
  {
    id: 'ikea-besta',
    brand: 'IKEA',
    name: '이케아 베스토(BESTÅ) 수납장',
    category: '수납·행거',
    verdict: 'NOPE',
    priceTier: '15~40만 원대',
    chips: ['경첩 수평 지옥', '부품 추가 과금', '벽고정 부담'],
    oneLiner: '모듈 조합 끝판왕이지만 문짝 경첩 맞추기 극악+부속 추가 시 예산 폭증.',
    specs: { dust: 1, deposit: 3, trouble: 4 },
    checks: [
      '도어 경첩 상하좌우 각도 맞추는 데 진땀 빠짐',
      '프레임+문+다리+선반 따로 담다 보면 가격 2배',
      '공중 부양(행잉) 설치는 월세집 타공 불가'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '거실·TV장 맞춤 확장 끝판왕 모듈 수납장',
    checkLine: '도어 경첩 수평 맞추기와 부속 추가 비용 부담',
    altName: '완제품 낮은 거실장/수납장',
    altSearchKeyword: '완제품 화이트 낮은 수납장'
  },
  {
    id: 'hanssem-sam',
    brand: 'HANSSEM',
    name: '한샘 샘(SAM) 책장',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '9~15만 원대',
    chips: ['기사 무료시공', '가성비 국민책장', '변형 적음'],
    oneLiner: '기사님이 수평까지 맞춰 설치해 주어 조립 스트레스 없이 쓰는 실속형 책장.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '기사 방문 시공으로 혼자 무거운 판재를 들고 조립하거나 수평 맞추는 수고가 전혀 없음',
      '10만 원 내외 가격대에서 판재 두께와 고정력이 안정적이라 원룸 기본 수납장으로 무난함'
    ],
    pairTips: [
      '전용 폴리바스켓이나 도어 세트를 필요한 칸에만 끼우면 잡동사니를 감춰 방이 훨씬 정돈돼 보임',
      '선반 높이 고정이므로 키 큰 LP·A4 파일 보관 여부는 칸 내경(약 32cm) 확인 후 배치 권장'
    ],
    checks: [
      '리뷰 검증: 전문 시공기사 방문 설치로 흔들림·조립 피로 없음',
      '선반 높낮이 조절 불가해 큰 앨범·화일 크기 확인 필수',
      '매우 무거운 책 빽빽이 꽂으면 미세 처짐 보고'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '기사 방문 시공으로 조립·수평 스트레스 제로',
    checkLine: '전용 바스켓 끼우면 오픈 칸 잡동사니 깔끔 정리',
    altName: '한샘 샘책장 5단 + 전용 폴리바스켓',
    altSearchKeyword: '한샘 샘책장 폴리바스켓'
  },
  {
    id: 'hanssem-samkids',
    brand: 'HANSSEM',
    name: '한샘 샘키즈 수납장',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '12~19만 원대',
    chips: ['틈새 먼지 유입', '플라스틱 레일 마모', '부품 추가금'],
    oneLiner: '수납력 좋지만 오픈 프레임과 박스 틈으로 먼지 들어가 바닥 청소 필요.',
    specs: { dust: 4, deposit: 1, trouble: 3 },
    pros: [
      '아이보리·파스텔톤 수납박스 덕분에 어수선한 옷·생활용품을 한 번에 가릴 수 있어 방이 환해 보임',
      '전문 기사 시공 옵션을 활용하면 수평 걱정 없이 탄탄하게 세팅 가능'
    ],
    cautions: [
      '플라스틱 박스 위아래 틈새로 먼지가 들어갈 수 있고, 무거운 짐을 자주 여닫으면 플라스틱 레일 마모 체크'
    ],
    checks: [
      '리뷰 검증: 플라스틱 박스와 프레임 사이 유격으로 하단 먼지 쌓임',
      '무거운 짐 넣고 세게 여닫으면 플라스틱 레일 마모·소음',
      '추후 선반/옷장으로 전환 시 추가 부속 별매 비용'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '파스텔 수납박스로 생활 잡화 한 번에 가림',
    checkLine: '박스 틈새 먼지 유입과 플라스틱 레일 마모 체크',
    altName: '도어형 서랍장 또는 무인양품 PP 서랍',
    altSearchKeyword: '도어형 4단 서랍 수납장'
  },
  {
    id: 'roomnhome-steel',
    brand: 'ROOMNHOME',
    name: '룸앤홈 스틸 모듈 선반',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '4~9만 원대',
    chips: ['20분 간편 조립', '모던 화이트/우드', '가성비 모듈'],
    oneLiner: '깔끔한 스틸 프레임 감성을 합리적인 가격에 들일 수 있는 20분 컷 오픈 선반.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '부품 수가 단순하고 육각렌치가 동봉돼 자취 초보자도 20~30분 안에 어렵지 않게 완성',
      '프레임이 슬림해 좁은 원룸에 두어도 시야를 덜 가리고 홈카페장·프린터 선반으로 활용도 높음'
    ],
    pairTips: [
      '불투명 리빙박스 2~3개와 함께 배치하면 오픈 선반 특유의 어수선함을 가릴 수 있음',
      '장판 방에서는 하단 조절 발판을 돌려 수평을 맞추면 흔들림 없이 안정적으로 고정됨'
    ],
    checks: [
      '리뷰 검증: 노출 나사 가리는 스티커 색상이 판자와 미세하게 다름',
      '육각렌치 동봉, 초보자 혼자 20~30분 컷',
      '원룸 장판 굴곡 있으면 하단 발판 수평 조절 필수'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['apix-gaming-desk', 'ikea-tertial'],
    goodLine: '무인양품 감성 스틸 선반을 반값에 20분 조립',
    checkLine: '불투명 리빙박스 2~3개 같이 두면 시각 노이즈 제로',
    altName: '룸앤홈 스틸 모듈 선반 + 화이트 수납박스',
    altSearchKeyword: '룸앤홈 스틸 선반'
  },
  {
    id: 'samick-wardrobe',
    brand: '삼익가구',
    name: '삼익가구 보급형 옷장·장롱',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '18~35만 원대',
    chips: ['초기 새가구 냄새', '바닥 수평 문단차', '가성비 기사설치'],
    oneLiner: '가성비 좋지만 보급형 자재 특유의 냄새 빠지는 데 2~4주 환기 필요.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '20만 원 전후 합리적 가격으로 기사 설치까지 받아 깔끔한 여닫이 옷장을 들일 수 있는 가성비 모델',
      '내부 선반/행거 구성 선택 폭이 넓어 자취방 옷 수납을 한 번에 정리하기 좋음'
    ],
    cautions: [
      '보급형 MDF 자재 특성상 배송 직후 2~4주간 충분한 환기가 필요하며 바닥 수평에 맞춰 문 단차 확인 필수'
    ],
    checks: [
      '리뷰 검증: 배송 후 초기 MDF/마감재 냄새 빠지는 데 수주 소요',
      '원룸 바닥 수평 틀어지면 문짝 단차·닫힘 뻑뻑함 발생',
      '기사 설치 포함 여부는 옵션별 확인 필수'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: '20만 원대 기사 설치 포함 가성비 여닫이 옷장',
    checkLine: '초기 MDF 냄새 빠지도록 2~4주 환기 필요',
    altName: 'E0 등급 인증 완제품 옷장 + 초기 2주 환기',
    altSearchKeyword: 'E0 등급 원룸 슬림 옷장'
  },
  {
    id: 'borneo-wardrobe',
    brand: '보루네오',
    name: '보루네오 여닫이·붙박이 옷장',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '25~60만 원대',
    chips: ['추가설치비 체크', '밀폐 초기냄새', '기사 숙련도'],
    oneLiner: 'E0 자재로 무난하나 현장 여건(사다리차·몰딩) 따라 추가비 발생 주의.',
    specs: { dust: 1, deposit: 2, trouble: 2 },
    pros: [
      'E0 등급 자재와 차분한 컬러감으로 오래 써도 질리지 않는 국내 브랜드 기본형 옷장',
      '문짝 댐핑 경첩 등 기본 Hardware 품질이 보급형 저가 제품 대비 안정적'
    ],
    cautions: [
      '설치 환경(사다리차·기존 가구 이동)에 따른 현장 추가 비용 조건과 초기 며칠간의 환기만 챙기면 무난'
    ],
    checks: [
      '리뷰 검증: 밀폐 옷장 특성상 초기 며칠 환기 필요',
      '사다리차·기존가구 철거 등 현장 추가 비용 사전 확인',
      '보급형 라인은 도어 경첩·손잡이 부속 내구성 평범'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['desker-desk', 'ikea-fado'],
    goodLine: 'E0 자재+차분한 톤으로 무난한 기본형 옷장',
    checkLine: '사다리차 등 현장 추가비 조건만 사전 확인',
    altName: '이동 가능한 독립형 800mm 옷장 (원룸 추천)',
    altSearchKeyword: '원룸 800 여닫이 옷장 E0'
  },

  // ==================== 3. 소파 · 침대 · 매트리스 · 패브릭 (18종) ====================
  {
    id: 'mongbijou-boucle',
    brand: '오늘의집 인기',
    name: '몽비쥬 등 부클레 패브릭 소파',
    category: '소파·침대·매트',
    verdict: 'NOPE',
    priceTier: '15~35만 원대',
    chips: ['털·부스러기 끼임', '올 튿어짐', '물세탁 불가'],
    oneLiner: '양털 루프 직조에 먼지·음식물 박히면 안 빠지고 세탁 시 뭉개짐.',
    specs: { dust: 5, deposit: 2, trouble: 5 },
    checks: [
      '꼬인 루프 틈에 머리카락·반려동물 털 고착',
      '커피·국물 스며들면 물티슈로 복구 불가',
      '반려동물 발톱에 올 쉽게 뜯기며 중고 처분 어려움'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '포근한 양털 질감의 트렌디한 감성 소파',
    checkLine: '루프 직조에 국물·먼지 박히면 세탁 복구 불가',
    altName: '커버 분리 세탁 소파 (이케아 클리판/쇠데르함)',
    altSearchKeyword: '커버분리 세탁가능 2인 소파'
  },
  {
    id: 'casamia-campo',
    brand: 'CASAMIA',
    name: '까사미아 캄포(CAMPO) 소파',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '150~300만 원대',
    chips: ['구스 꺼짐·토닥임', '깃털 찌름', '셀프세탁 불가'],
    oneLiner: '구름 착석감이지만 주기적 쿠션 두드림 필수 + 미세 깃털 삐져나옴 주의.',
    specs: { dust: 3, deposit: 2, trouble: 3 },
    pros: [
      '구스 다운 충전재 특유의 푹 안기는 구름 착석감과 모듈 이동 자유도가 매우 높은 인기 소파',
      '생활 발수 기능성 패브릭이라 일상적인 가벼운 얼룩 닦아내기가 수월함'
    ],
    cautions: [
      '구스 소재 특성상 앉은 뒤 쿠션을 손으로 두드려 펴주어야 뭉침이 없고, 세탁은 전문 케어 권장'
    ],
    checks: [
      '리뷰 검증: 구스 충전재 뭉침·꺼짐 있어 자주 두드려 펴야 함',
      '원단 뚫고 깃털 삐져나와 찌르는 현상 간헐 보고',
      '커버 분리되나 부피 커서 집 세탁 불가(전문 세탁소)'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '몸을 감싸는 구름 착석감과 모듈 이동 자유도',
    checkLine: '구스 뭉침 막으려면 가끔 쿠션 두드려 펴주기',
    altName: '이케아 쇠데르함 / 고밀도 폼 아쿠아텍스 소파',
    altSearchKeyword: '아쿠아텍스 모듈 소파'
  },
  {
    id: 'ikea-soderhamn',
    brand: 'IKEA',
    name: '이케아 쇠데르함(SÖDERHAMN) 소파',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '40~80만 원대',
    chips: ['낮은 등받이', '커버 통세탁', '세탁 후 수축'],
    oneLiner: '커버 통세탁은 최강 장점이나, 등받이 낮고 뒤로 누워 허리 쿠션 별도 필요.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '커버 전체를 분리해 세탁기로 물세탁할 수 있고, 팔걸이·카우치 모듈 조합을 마음대로 바꿀 수 있음',
      '다리가 높고 디자인이 슬림해 큰 소파 치고 원룸을 덜 좁아 보이게 만드는 매력이 큼'
    ],
    cautions: [
      '좌방석이 깊고 등받이가 낮아 정자세로 앉기보단 기대어 눕기에 최적화 (허리 쿠션 추가하면 훨씬 편함)'
    ],
    checks: [
      '리뷰 검증: 커버 전체 분리 후 세탁기 물세탁 가능(관리 최상)',
      '좌방석 깊고 등받이 낮아 정자세로 앉기 불편',
      '밝은 커버 세탁 시 약간 수축해 다시 씌울 때 빡빡함'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '커버 전체 분리 세탁 가능+슬림한 다리 비율',
    checkLine: '등받이가 낮아 허리 쿠션 추가하면 훨씬 편함',
    altName: '등받이용 큰 쿠션 2개 추가 조합',
    altSearchKeyword: '소파 등받이 빅쿠션'
  },
  {
    id: 'ikea-klippan',
    brand: 'IKEA',
    name: '이케아 클리판(KLIPPAN) 2인 소파',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '25~35만 원대',
    chips: ['커버 통세탁', '커버 색상 교체', '자취방 정석 소파'],
    oneLiner: '커버를 통째로 벗겨 세탁·교체할 수 있어 자취방에서도 오염 부담이 적은 소파.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '지퍼로 커버 전체가 분리돼 세탁기 물세탁이 가능하고, 질리거나 오염되면 커버만 새로 교체 가능',
      '폭 180cm 콤팩트 비율과 탄탄한 메탈 스프링 프레임으로 6~8평 원룸에도 무리 없이 들어감'
    ],
    pairTips: [
      '등받이가 낮은 편이므로 푹 기대 쉬고 싶다면 등 쿠션 2개 + 스툴을 함께 두면 편안함이 크게 올라감',
      '반려동물이 있다면 스크래치에 강한 두꺼운 코튼/캔버스 계열 커버(방수 패드 병행) 추천'
    ],
    checks: [
      '리뷰 검증: 커버 벗겨 세탁기 가능 + 오염 시 커버만 교체',
      '쿠션 포근함보다 단단한 편, 등받이 낮아 목 기댐 불가',
      '기본 패브릭 정전기 먼지 붙어 돌돌이 필요'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '커버 통세탁+색상 교체 가능한 자취 정석 소파',
    checkLine: '등받이 낮으니 등 쿠션 2개·스툴 조합 추천',
    altName: '이케아 클리판 소파 + 등쿠션·발스툴 조합',
    altSearchKeyword: '이케아 클리판 소파 커버'
  },
  {
    id: 'ikea-poang',
    brand: 'IKEA',
    name: '이케아 포앙(POÄNG) 암체어',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '12~19만 원대',
    chips: ['허리 말림 주의', '일어날 때 힘듦', '앞뒤 부피 큼'],
    oneLiner: '탄성감 좋지만 등허리 둥글게 말려 장시간 착석 시 허리 부담+스툴 두면 부피 큼.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '자작나무 겹판 프레임 특유의 탄성이 몸을 부드럽게 받아주어 독서·영화 감상용 라운지 체어로 호평',
      '커버 교체가 가능하고 무게가 가벼워 거실·창가 이동이 쉬움'
    ],
    cautions: [
      '깊게 뒤로 눕는 각도라 허리 받침 쿠션을 대면 훨씬 편하며, 풋스툴까지 놓으면 앞뒤 공간 꽤 차지'
    ],
    checks: [
      '리뷰 검증: 뒤로 기대는 각도라 허리 받침 쿠션 없으면 요통 보고',
      '깊게 앉는 구조라 체구 작을수록 일어설 때 힘듦',
      '원룸에선 스툴까지 두면 의외로 앞뒤 공간 많이 차지'
    ],
    tones: ['oak-natural', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '깔끔 미니멀', '컬러 포인트'],
    pairIds: ['livart-ronan', 'hanssem-sam'],
    goodLine: '자작나무 프레임 탄성이 부드러운 독서 암체어',
    checkLine: '뒤로 눕는 각도라 허리 받침+앞뒤 공간 확인',
    altName: '포앙 + 요추 쿠션 병행 또는 컴팩트 1인 체어',
    altSearchKeyword: '컴팩트 패브릭 1인 암체어'
  },
  {
    id: 'ikea-strandmon',
    brand: 'IKEA',
    name: '이케아 스트란드몬(STRANDMON) 윙체어',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '30~38만 원대',
    chips: ['단단한 쿠션', '등받이 단추 압박', '좁은방 부피감'],
    oneLiner: '클래식 디자인 예쁘지만 쿠션 생각보다 단단하고 등받이 단추 마감 체형 탐.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '클래식한 윙체어 실루엣 하나로 원룸·서재 포인트 인테리어 분위기를 확실히 살려주는 의자',
      '높은 등받이와 측면 날개가 머리와 어깨를 감싸주어 아늑한 개인 휴식 존 연출에 좋음'
    ],
    cautions: [
      '쿠션이 생각보다 탄탄한 편이고 부피감이 있어 5~6평 원룸보다는 7평 이상 거실·코너 배치가 자연스러움'
    ],
    checks: [
      '리뷰 검증: 푹신함보다 단단한 착석감 + 등받이 단추 부위 배김 호불호',
      '키가 크거나 작으면 목 위치가 애매할 수 있음',
      '시각적·물리적 부피감 커서 5~6평 원룸엔 부담'
    ],
    tones: ['walnut-vintage', 'oak-natural', 'sage-terracotta'],
    styles: ['감성 빈티지', '컬러 포인트'],
    pairIds: ['desker-desk', 'ikea-fjallbo'],
    goodLine: '공간 포인트 살려주는 클래식 윙체어 실루엣',
    checkLine: '착좌감 단단하고 부피 커 7평 이상 공간 추천',
    altName: '매장 시착 후 결정 또는 슬림형 1인 소파',
    altSearchKeyword: '원룸 슬림 1인 패브릭 소파'
  },
  {
    id: 'ikea-friheten',
    brand: 'IKEA',
    name: '이케아 프리헤텐(FRIHETEN) 소파베드',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '55~75만 원대',
    chips: ['경계면 배김(토퍼필수)', '조립·이동 극악', '낮은 등받이'],
    oneLiner: '수납+베드 겸용 최강이나 펼쳤을 때 접힘 경계 딱딱해 토퍼 추가 필수.',
    specs: { dust: 3, deposit: 2, trouble: 4 },
    pros: [
      '소파 아래 대용량 수납함과 손님용 더블 침대 변형 기능을 한 번에 해결하는 원룸 만능 소파베드',
      '등쿠션을 활용해 소파·카우치·침대 모드로 빠르게 전환할 수 있음'
    ],
    cautions: [
      '침대로 펼쳤을 때 프레임 경계면이 단단하므로 매일 수면용으로 쓴다면 얇은 토퍼를 깔아주는 것이 좋음'
    ],
    checks: [
      '리뷰 검증: 침대 변형 시 프레임 경계선 단단해 허리 배김(토퍼 권장)',
      '부피·무게 매우 커서 이사 시 분해·운반 난이도 상',
      '소파 모드 등받이가 낮고 얕아 장시간 기대기 아쉬움'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '하부 대용량 수납+더블 침대 변형 만능 소파베드',
    checkLine: '매일 침대로 쓰려면 접힘 경계 위 얇은 토퍼 추가',
    altName: '프리헤텐 + 얇은 5cm 토퍼 함께 사용',
    altSearchKeyword: '5cm 접이식 메모리폼 토퍼'
  },
  {
    id: 'ikea-nyhamn',
    brand: 'IKEA',
    name: '이케아 뉘하마(NYHAMN) 소파베드',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '25~35만 원대',
    chips: ['등받이 어정쩡', '변형 시 커버 밀림', '매트리스 옵션'],
    oneLiner: '가성비 소파베드이나 소파로 앉을 때 각도 어정쩡하고 접고 펼 때 커버 밀림.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '20만 원대에 심플한 소파와 침대 기능을 모두 해결하며, 커버를 벗겨 세탁할 수 있어 위생적',
      '프레임이 단순해 무거운 목재 소파베드 대비 원룸 공간 부담이 덜함'
    ],
    cautions: [
      '주 수면용 겸용이라면 기본 폼보다 포켓스프링 매트리스 옵션을 고르는 편이 허리 지지력에 훨씬 유리'
    ],
    checks: [
      '리뷰 검증: 침대 겸용 특성상 소파 착석감·각도 푹신함 부족',
      '변형할 때마다 매트리스와 커버 밀려 매번 손으로 정리 필요',
      '기본 폼보다 포켓스프링 매트리스 옵션이 수면엔 유리'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '20만 원대 커버 세탁 가능한 콤팩트 소파베드',
    checkLine: '수면 겸용이라면 기본 폼 대신 포켓스프링 선택',
    altName: '원룸엔 차라리 슈퍼싱글 침대+빅쿠션 추천',
    altSearchKeyword: '침대 등받이 삼각 빅쿠션'
  },
  {
    id: 'recliner-1p',
    brand: '오늘의집·쿠팡',
    name: '1인용 리클라이너 체어 (수동·전동)',
    category: '소파·침대·매트',
    verdict: 'NOPE',
    priceTier: '15~45만 원대',
    chips: ['뒷공간 필수', '초고중량', '기계·모터 AS'],
    oneLiner: '원룸 로망템이지만 젖힐 뒷공간 꽤 먹고 무거워 결국 옷걸이 신세 되기 쉬움.',
    specs: { dust: 3, deposit: 2, trouble: 4 },
    checks: [
      '벽에서 30~50cm 띄워야 젖혀져 원룸 동선 파괴',
      '철제 프레임+모터 무게 상당해 혼자 청소·이동 불가',
      '저가형 수동 레버/기어 고장 및 사용 빈도 급락 후기 다수'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '편안하게 다리 뻗고 쉬는 1인 휴식 체어',
    checkLine: '젖힐 뒷공간 많이 먹고 무거워 원룸 동선 압박',
    altName: '가벼운 1인 좌식/패브릭 체어 + 접이식 발받침',
    altSearchKeyword: '원룸 컴팩트 스툴 발받침 체어'
  },
  {
    id: 'ikea-brimnes',
    brand: 'IKEA',
    name: '이케아 브림네스(BRIMNES) 수납침대',
    category: '소파·침대·매트',
    verdict: 'NOPE',
    priceTier: '30~45만 원대',
    chips: ['조립 4~5시간', '재조립 불가(이사X)', '정강이 모서리'],
    oneLiner: '수납력 괴물이지만 분해 후 재조립 시 헐거워져 이사 자주 가는 자취생엔 NOPE.',
    specs: { dust: 2, deposit: 2, trouble: 5 },
    checks: [
      '조립 4~5시간 소요 + 분해·재조립 시 파티클보드 헐거워짐',
      '서랍 때문에 침대 높이 높고 각진 모서리에 정강이 부딪힘 주의',
      '오래 거주할 자가·장기 전세에 적합'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '헤드·하부까지 꽉 찬 압도적 수납침대',
    checkLine: '분해 후 재조립 시 헐거워져 이사 잦으면 비추',
    altName: '단순 철제·원목 프레임 + 하부 리빙박스',
    altSearchKeyword: '침대밑 수납 리빙박스 바퀴형'
  },
  {
    id: 'ikea-hemnes-daybed',
    brand: 'IKEA',
    name: '이케아 헴네스(HEMNES) 데이베드',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '45~65만 원대',
    chips: ['소나무 콕 찍힘', '확장 시 삐걱', '조립량 방대'],
    oneLiner: '감성 원탑이나 무른 소나무라 찍힘 쉽고 2인 확장 프레임 삐그덕 소음 주의.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '클래식한 화이트 원목 프레임과 하단 대형 서랍 3개가 어우러져 침실 로망 인테리어를 완성해 줌',
      '평소엔 싱글 데이베드/소파처럼 쓰다가 손님이 오면 더블 침대로 확장할 수 있음'
    ],
    cautions: [
      '무른 소나무 원목이라 찍힘에 주의하고, 확장 슬라이딩 구조 및 부품 수가 많아 2인 조립/기사 시공 권장'
    ],
    checks: [
      '리뷰 검증: 소나무 원목이 물러 손톱·물건 부딪힘에 쉽게 찍힘',
      '싱글→더블 확장 슬라이딩 구조상 사용할수록 삐걱 소음 발생',
      '서랍·프레임 조립 부품 방대해 2인 조립/시공 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '화이트 원목+서랍 3개 감성 데이베드 겸 더블',
    checkLine: '무른 소나무 찍힘 주의·부품 많아 2인 시공 권장',
    altName: '조립부 펠트 테이프 보강 + 단단한 고무나무 프레임',
    altSearchKeyword: '원목 데이베드 고무나무 프레임'
  },
  {
    id: 'hanssem-imbig',
    brand: 'HANSSEM',
    name: '한샘 아임빅 수납침대',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '35~55만 원대',
    chips: ['초고중량 이동불가', '하부 습기·환기', '서랍 뻑뻑함'],
    oneLiner: '원룸 수납 최강이지만 엄청 무겁고 바닥 밀착형이라 매트리스 아래 습기 관리 필수.',
    specs: { dust: 2, deposit: 2, trouble: 3 },
    pros: [
      '침대 아래 공간을 서랍과 벙커 수납장으로 빈틈없이 활용해 좁은 원룸 수납 문제를 극적으로 해결함',
      '기사 방문 시공으로 튼튼하게 조립되며 E0 등급 자재라 마감 신뢰도가 높음'
    ],
    cautions: [
      '무게가 매우 무거워 방 배치 변경이 어렵고, 바닥 밀착형이므로 환기 시 매트리스를 가끔 세워 습기 제거 권장'
    ],
    checks: [
      '리뷰 검증: 하부 전체가 수납이라 무게 엄청나 혼자 배치 변경 불가',
      '바닥 통기성 약해 주기적으로 매트리스 세워 환기 안 하면 곰팡이 위험',
      '서랍 가득 채우면 무거워지며 마찰 소음·뻑뻑함 발생'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '벙커+서랍으로 원룸 수납 문제 한 번에 해결',
    checkLine: '무거워 이동 불가·가끔 매트리스 세워 습기 환기',
    altName: '아임빅 + 매트리스 아래 제습패드/주기적 세워 말리기',
    altSearchKeyword: '매트리스 습기방지 제습시트'
  },
  {
    id: 'lady-storage-bed',
    brand: '레이디가구',
    name: '레이디가구 수납침대 · 화장대',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '20~40만 원대',
    chips: ['뒤척임 삐걱소음', '하부 통풍 약함', '화장대 레일 뻑뻑'],
    oneLiner: '트렌디한 가성비지만 보급형 레일 덜컹거림과 수납침대 삐걱 소음 주의.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '트렌디한 화이트/크림 톤 디자인에 수납침대·화장대를 가성비 있게 세트로 맞추기 좋은 라인업',
      '좁은 원룸에서 별도 옷장·서랍장 자리를 아끼고 싶을 때 실속 있는 선택'
    ],
    cautions: [
      '통판 수납침대 특성상 마찰 소음 예방용 펠트 패드 체크와 하부 습기 환기 관리만 챙기면 무난'
    ],
    checks: [
      '리뷰 검증: 수납침대 통판 구조상 뒤척임 시 나무 마찰 소음',
      '저가 화장대는 서랍 볼레일 부재로 뻑뻑함·스툴 쿠션 꺼짐',
      '수납침대 하단 틈새 먼지·습기 환기 관리 필요'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '크림톤 수납침대+화장대 세트로 원룸 톤 통일',
    checkLine: '마찰음 막는 펠트 패드와 하부 환기만 챙기기',
    altName: '볼레일 옵션 확인 또는 다리 높은 통풍형 프레임',
    altSearchKeyword: '청소기 들어가는 원목 침대 프레임'
  },
  {
    id: 'dongseo-storage-bed',
    brand: '동서가구',
    name: '동서가구 이즈카이 수납침대',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '22~38만 원대',
    chips: ['기본매트 단단함', '서랍 레일 확인', '초기 환기 필수'],
    oneLiner: '가성비 좋으나 기본 본넬 매트리스 딱딱해 토퍼 추가하는 경우 매우 많음.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '프레임+매트리스 세트를 합리적인 가격에 한 번에 해결할 수 있어 자취 초기 세팅 부담이 적음',
      '깊은 하단 서랍과 헤드보드 콘센트/수납 옵션 등 실용적인 편의 기능이 잘 들어가 있음'
    ],
    cautions: [
      '기본 세트 매트리스가 다소 단단할 수 있으므로 푹신한 감을 원하면 상단 토퍼를 얹거나 프레임 단독 구매 추천'
    ],
    checks: [
      '리뷰 검증: 세트 본넬 스프링 매트리스 단단·스프링 느낌 호불호',
      '하단 서랍 저가 레일 시 바닥 긁힘·뻑뻑함 가능',
      '배송 직후 MDF/PB 냄새 빠져야 해 며칠 환기 필수'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '프레임+매트리스 세트를 합리적 가격에 일괄 세팅',
    checkLine: '기본 매트가 단단해 푹신파는 상단 토퍼 추가 추천',
    altName: '프레임 단독 구매 + 지누스/독립스프링 매트리스 조합',
    altSearchKeyword: '독립스프링 슈퍼싱글 매트리스'
  },
  {
    id: 'wellfurniture-monster',
    brand: '웰퍼니쳐',
    name: '웰퍼니쳐 몬스터 수납침대',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '25~40만 원대',
    chips: ['매트리스 밀림', '방문설치 권장', '소음 발생 가능'],
    oneLiner: '수납은 광활하지만 매트리스가 잘 밀리고 셀프 조립 시 시간 매우 오래 걸림.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '압도적인 벙커+서랍 용량으로 계절 이불과 캐리어까지 침대 아래에 모두 수납 가능한 수납 특화 침대',
      '조명·USB 포트 등 실생활에 편리한 헤드보드 옵션을 고를 수 있음'
    ],
    cautions: [
      '매트리스가 밀리지 않도록 논슬립 패드를 깔고, 판재 무게가 커서 기사 방문 설치 옵션을 선택하는 것이 편함'
    ],
    checks: [
      '리뷰 검증: 통판 위 매트리스 밀림 방지 패드 깔지 않으면 자꾸 밀림',
      '판재 부피 커서 셀프 조립 비추(기사 방문 설치 선택 권장)',
      '뒤척임 잦을 시 장기 사용에 따른 미세 삐걱거림'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '계절 이불·캐리어까지 들어가는 대용량 벙커침대',
    checkLine: '매트리스 밀림 방지 패드 깔고 방문설치 선택 권장',
    altName: '기사 설치 옵션 + 매트리스 미끄럼방지 패드',
    altSearchKeyword: '매트리스 밀림방지 논슬립 패드'
  },
  {
    id: 'zinus-mattress',
    brand: 'ZINUS',
    name: '지누스 그린티 메모리폼 매트리스',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '12~25만 원대',
    chips: ['초기 냄새 72h', '여름 열감', '롤팩 복원'],
    oneLiner: '가성비 원탑이지만 폼 특성상 여름철 땀 차는 열감과 초기 냄새 환기 필수.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '압축 롤팩 배송으로 좁은 원룸 계단·엘리베이터에도 간편하게 들일 수 있는 가성비 메모리폼 매트리스',
      '몸의 굴곡을 포근하게 감싸주어 옆으로 자는 수면 자세에서도 어깨·골반 배김이 적음'
    ],
    cautions: [
      '개봉 직후 최소 24~72시간 창문을 열어 복원·환기해야 하며, 메모리폼 특성상 여름철엔 쿨링 패드 병행 추천'
    ],
    checks: [
      '리뷰 검증: 박스 개봉 후 최소 24~72시간 창문 열고 환기 필수',
      '메모리폼 특성상 겨울엔 단단하고 여름엔 등 열감 느껴짐',
      '고체중 사용자는 1~2년 뒤 꺼짐 체감 가능'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '롤팩 배송으로 좁은 계단도 간편 반입+가성비',
    checkLine: '개봉 후 24~72시간 환기·여름엔 쿨링패드 병행',
    altName: '지누스 하이브리드(스프링+폼) + 쿨링 패드',
    altSearchKeyword: '지누스 하이브리드 매트리스'
  },
  {
    id: 'emons-mattress',
    brand: 'EMONS',
    name: '에몬스 독립/유로탑 매트리스',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '35~80만 원대',
    chips: ['국내 정식 A/S', '검증된 스프링', '체형별 경도'],
    oneLiner: '꺼짐·냄새 뽑기 리스크 없이 오래 쓰기 좋은 국내 대표 브랜드 매트리스.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '오프라인 매장과 공식 A/S 망이 잘 갖춰져 있어 스프링 꺼짐·하자 대응이 투명하고 안정적',
      '허리를 받쳐주는 탄탄한 독립스프링 라인업이 다양해 허리 약한 사용자 만족도가 높음'
    ],
    pairTips: [
      '온·오프라인 전용 모델 내장재가 다를 수 있으므로 구매 전 스프링 회전수·토퍼 두께 스펙 확인 권장',
      '부드러운 푹신함보다 허리 지지를 원한다면 유로탑보다 미디엄·하드 타입이 오래 쓰기 좋음'
    ],
    checks: [
      '리뷰 검증: 매장 시착 모델과 온라인 전용 저가형 내장재 다를 수 있음',
      '소프트 유로탑은 초기 포근하나 허리 약하면 하드/독립 추천',
      '중저가 인터넷 브랜드 대비 초기 가격대는 높음'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '오프라인 A/S 탄탄하고 허리 지지력 우수한 스프링',
    checkLine: '매장과 온라인 전용 내장재 차이 여부 사전 확인',
    altName: '에몬스 독립스프링 미디엄하드 매트리스',
    altSearchKeyword: '에몬스 독립스프링 하드 매트리스'
  },
  {
    id: 'slou-topper',
    brand: 'SLOU',
    name: '슬로우(Slou) 메모리폼 토퍼',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '18~30만 원대',
    chips: ['무게 매우 무거움', '여름 답답함', '바닥난방 주의'],
    oneLiner: '쫀쫀한 착와감 좋지만 엄청 무거워 커버 세탁 시 힘들고 겨울 보일러 고온 변형 주의.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '고밀도 메모리폼의 쫀쫀한 탄성과 포근함 덕분에 기존 딱딱한 바닥·매트리스를 호텔 침대처럼 바꿔줌',
      '오가닉 겉커버 분리 세탁이 가능해 위생 관리가 편리함'
    ],
    cautions: [
      '고밀도 폼이라 무게가 묵직하고, 바닥난방 고온 장시간 사용 시 폼 물성 저하를 막기 위해 온도 조절 주의'
    ],
    checks: [
      '리뷰 검증: 고밀도 폼이라 생각보다 훨씬 무거워 들거나 털기 힘듦',
      '몸 감싸는 폼이라 여름 열감 있고 바닥난방 고온 시 물성 변형 우려',
      '푹 파묻혀 자고 일어날 때 힘 더 든다는 호불호'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '고밀도 폼 탄성으로 딱딱한 바닥을 침대처럼 보완',
    checkLine: '무게 묵직하고 바닥난방 고온 사용 시 변형 주의',
    altName: '가벼운 3단 폴딩 토퍼 또는 쿨링 겉커버 병행',
    altSearchKeyword: '슬로우 토퍼 쿨링 패드'
  },
  {
    id: 'mongze-mattress',
    brand: 'MONGZE',
    name: '몽제(Mongze) 딥슬립 매트리스',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '35~48만 원대',
    chips: ['돌처럼 단단함', '바스락 소음', '3단 이음새'],
    oneLiner: '물세탁·통풍 최강이나 돌덩이처럼 단단해 푹신한 침대 선호 시 어깨 아픔.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '겉커버는 물론 내장재(에어네트)까지 통째로 물세탁이 가능해 집먼지진드기·땀·위생 걱정이 없음',
      '통기성이 뛰어나 여름철 등 배김이나 꿉꿉함이 적은 탄탄한 매트리스'
    ],
    cautions: [
      '지지력이 돌처럼 탄탄한 편이라 푹신하게 감기는 감을 원한다면 하드한 착와감에 적응 기간 필요'
    ],
    checks: [
      '리뷰 검증: 극강의 단단한 지지력 → 푹신파는 초기 어깨·허리 통증',
      '에어네트 그물 소재라 뒤척일 때 바스락 소음·바닥 밀림 발생',
      '3단 분리형 이음새 느껴질 수 있음 + 가격대 높은 편'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '에어네트 내장재까지 통째로 물세탁 가능한 위생',
    checkLine: '돌처럼 단단한 지지력이라 푹신파엔 적응 필요',
    altName: '에어네트 위 도톰한 순면 패드 깔아 소음·단단함 완화',
    altSearchKeyword: '슈퍼싱글 도톰한 누빔 패드'
  },
  {
    id: 'folding-mattress',
    brand: '오늘의집·쿠팡',
    name: '가성비 3단 접이식 매트리스',
    category: '소파·침대·매트',
    verdict: 'NOPE',
    priceTier: '5~11만 원대',
    chips: ['접힘선 허리배김', '6개월 꺼짐', '바닥 결로 곰팡이'],
    oneLiner: '접어두기 편하지만 매일 자면 이음새 허리 배기고 바닥에 깔면 곰팡이 잘 핌.',
    specs: { dust: 3, deposit: 2, trouble: 5 },
    checks: [
      '3단 접히는 홈 부분이 꺼지거나 허리에 배김',
      '저밀도 스펀지는 매일 사용 시 수개월 내 푹 꺼짐',
      '바닥 직사용 시 습기 차므로 매일 세워 말리지 않으면 곰팡이'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '낮에 접어 공간을 넓게 쓰는 3단 바닥 매트',
    checkLine: '이음새 허리 배김과 바닥 습기 곰팡이 위험 높음',
    altName: '깔판(파렛트) + 통판 10cm+ 롤팩 매트리스',
    altSearchKeyword: '통기성 원목 침대 깔판'
  },
  {
    id: 'luna-bed-frame',
    brand: '오늘의집·쿠팡',
    name: '가성비 원목/철제 심플 침대프레임',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '7~15만 원대',
    chips: ['뒤척임 삐걱소음', '나사 주기적 조임', '하부 먼지'],
    oneLiner: '예쁘고 싸지만 3~6개월 쓰면 삐걱 소음 나사 재조임과 하부 먼지 쌓임.',
    specs: { dust: 4, deposit: 2, trouble: 3 },
    pros: [
      '미니멀한 저상형/원목 감성 프레임으로 원룸이 훨씬 넓고 깔끔해 보이는 인테리어 효과가 뛰어남',
      '10만 원대 가성비로 하부 공간이 뚫려 있어 매트리스 통기성 관리가 수월함'
    ],
    cautions: [
      '결합 부위에 펠트 테이프를 붙여 조립하고 3~6개월마다 나사 조임을 점검하면 삐걱거림 없이 오래 씀'
    ],
    checks: [
      '리뷰 검증: 마찰 부위 삐걱거림 → 육각렌치 3개월마다 재조임',
      '하부 높이 10cm 미만이면 청소기 안 들어가 먼지 지옥',
      '결합 부위에 무소음 펠트 테이프 붙이고 조립 시 소음 감소'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '깔끔 미니멀'],
    pairIds: ['livart-ronan', 'hanssem-sam'],
    goodLine: '미니멀 저상·원목 프레임으로 방이 넓어 보임',
    checkLine: '조립 시 펠트 테이프 붙이고 3개월마다 나사 점검',
    altName: '하부 20cm+ 높은 프레임(청소기 진입 가능)',
    altSearchKeyword: '청소기 들어가는 침대 프레임'
  },
  {
    id: 'shaggy-rug',
    brand: '쿠팡·오늘의집',
    name: '장모 샤기 / 극세사 대형 러그',
    category: '소파·침대·매트',
    verdict: 'NOPE',
    priceTier: '2~5만 원대',
    chips: ['진드기·먼지 온상', '세탁기 불가', '장판 변색'],
    oneLiner: '긴 털에 청소기 걸리고, 뒷면 고무가 겨울 난방에 장판 눌어붙어 변색됨.',
    specs: { dust: 5, deposit: 4, trouble: 5 },
    checks: [
      '원룸 9~10kg 세탁기 용량 초과 → 코인세탁소 비용',
      '논슬립 고무가 보일러 열에 녹아 장판 황변(원상복구 주의)',
      '음식물·머리카락 빠지면 청소기로 제거 불가'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '포근한 발 촉감과 인테리어 분위기 전환 효과',
    checkLine: '긴 털 먼지 청소 지옥+난방 시 뒷면 장판 변색',
    altName: '세탁기 들어가는 단모 워셔블 폴리 러그',
    altSearchKeyword: '단모 워셔블 물세탁 러그',
    creatorPick: { source: '살림·반려동물 채널 비추천 단골 언급', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '오늘의집 · 쿠팡',
      ratingSummary: '구매 직후 인테리어 사진 별점 높으나 장기 후기 만족도 급락',
      praised: '폭신한 촉감과 가성비 있는 분위기 전환',
      repeatedComplaint: '털 빠짐·머리카락 엉킴·난방 후 뒷면 논슬립 도트 장판 착색 중복 지적',
      trapNote: '첫날 찍은 포토 리뷰로 평점이 높지만 1개월 후 관리 포기 비율이 높음'
    },
    deepSpecs: [
      { k: '파일(털) 길이', v: '20~40mm 장모 폴리' },
      { k: '세탁기 허용', v: '원룸 9~10kg 세탁기 불가 (코인/세탁소행)' },
      { k: '바닥재 주의', v: 'PVC 장판 보일러 열 가소제 변색 위험' }
    ],
    tierLadder: { budget: '단모 워셔블 폴리 러그 (2~3만)', reference: '파펠리나/사이잘룩 워셔블 직조 매트' }
  },

  // ==================== 4. 식탁 · 주방 · 생활가전/용품 (10종) ====================
  {
    id: 'ikea-docksta',
    brand: 'IKEA',
    name: '이케아 독스타(DOCKSTA) 원형 식탁',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '22~28만 원대',
    chips: ['중앙기둥 미세흔들림', '김치·카레 이염', '하부 초고중량'],
    oneLiner: '카페 감성 최강이나 1기둥 구조라 한쪽 기대면 흔들리고 화이트 상판 이염 주의.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '중앙 단일 기둥과 부드러운 곡선 실루엣 덕분에 좁은 다이닝 공간에서도 의자 동선이 걸리지 않음',
      '놓기만 해도 카페·브런치 무드를 만들어 주는 검증된 디자인 스테디셀러'
    ],
    cautions: [
      '1기둥 구조 특성상 한쪽 끝에 강하게 기대면 미세 흔들림이 있고, 화이트 상판 음식물 얼룩은 바로 닦기 권장'
    ],
    checks: [
      '리뷰 검증: 중앙 단일 기둥 특성상 팔꿈치 기대면 반대쪽 들림/흔들림',
      '화이트 상판에 김치국물·카레·스크래치 방치 시 자국 남음',
      '전도 방지용 하부 원판이 매우 무거워 운반·조립 시 2인 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '감성 빈티지'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '중앙 1기둥 구조라 좁은 방에서도 의자 동선 쾌적',
    checkLine: '화이트 상판 김치·카레 이염은 바로 닦아주기',
    altName: '독스타 + 투명 식탁 매트 병행 또는 4다리 원형 식탁',
    altSearchKeyword: '원형 식탁 투명 PVC 매트'
  },
  {
    id: 'ikea-ekedalen',
    brand: 'IKEA',
    name: '이케아 에케달렌(EKEDALEN) 확장식탁',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '28~40만 원대',
    chips: ['확장 틈새 찌꺼기', '조립 난이도 상', '무게 무거움'],
    oneLiner: '평소 4인·손님 시 확장 유용하나 조립 어렵고 상판 확장 틈에 이물질 낌.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '평소엔 2~4인 컴팩트 식탁으로 쓰다가 손님 방문 시 다리 간섭 없이 넓게 확장되는 구조가 매우 실용적',
      '깔끔한 원목 무늬와 안정적인 사다리형 다리 프레임 덕분에 식탁·대형 작업대 겸용으로 훌륭함'
    ],
    cautions: [
      '확장 레일 조립 무게가 묵직하므로 2인 조립 권장, 평소 확장 기능을 거의 안 쓴다면 고정형 식탁이 더 깔끔'
    ],
    checks: [
      '리뷰 검증: 확장 레일·다리 조립 난이도 높고 무게 무거움',
      '가운데 확장 판넬 결합 틈새에 미세 단차·부스러기 낌',
      '접고 펴는 일 드물면 고정형 식탁이 훨씬 깔끔'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['livart-ronan', 'hanssem-sam'],
    goodLine: '평소 4인에서 손님 올 때 넓게 펼치는 확장 식탁',
    checkLine: '무게감 있어 2인 조립·확장 안 쓰면 고정형 추천',
    altName: '원룸엔 가벼운 800mm 2인 사각/반원 식탁',
    altSearchKeyword: '원룸 2인용 반원 화이트 식탁'
  },
  {
    id: 'ceramic-2p-table',
    brand: '오늘의집 인기',
    name: '2인용 세라믹 식탁 세트',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '15~30만 원대',
    chips: ['그릇 쨍 소음', '모서리 이나감', '겨울 팔 시림'],
    oneLiner: '스크래치·열에 강하지만 그릇 내려놓을 때 시끄럽고 모서리 충격 시 깨짐.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '김치·카레·뜨거운 냄비를 바로 올려도 이염·스크래치·열 변형이 거의 없는 최강의 상판 내구성',
      '물걸레로 쓱 닦으면 끝나 1~2인 가구 식탁 겸 홈카페 테이블로 관리가 매우 편함'
    ],
    cautions: [
      '유리·도자기 그릇 닿을 때 소리가 날카로우니 식사 시 실리콘·패브릭 테이블 매트를 깔아두면 쾌적함'
    ],
    checks: [
      '리뷰 검증: 식기 부딪히는 날카로운 소음 커서 실리콘 매트 필수',
      '단단해서 유리컵·도자기 그릇 잘못 놓으면 오히려 그릇이 깨짐',
      '모서리 무거운 물건 부딪히면 칩(이 나감) 발생·겨울 냉기'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '뜨거운 냄비·김치 국물에도 얼룩·흠집 걱정 제로',
    checkLine: '그릇 닿는 소리 날카로우니 테이블 매트 함께 사용',
    altName: '세라믹 식탁 + 실리콘 테이블 매트 필수 조합',
    altSearchKeyword: '세라믹 식탁 실리콘 매트'
  },
  {
    id: 'ikea-nyboda',
    brand: 'IKEA',
    name: '이케아 뉘보달(NYBODA) 보조테이블',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '5~8만 원대',
    chips: ['양면 리버시블', '10분 직관 조립', '튼튼한 스틸다리'],
    oneLiner: '분위기 따라 상판 색을 뒤집어 쓸 수 있고 구조가 심플해 활용도가 높은 보조테이블.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '상판 양면 컬러가 달라 기분이나 인테리어 톤에 맞춰 뒤집어 쓰기 좋고 조립도 10분 내외로 간단함',
      '하부 그리드 선반이 함께 있어 리모컨·책·노트북을 올려두기 편해 원룸 침대/소파 옆에 최적화'
    ],
    pairTips: [
      '뜨거운 냄비나 컵을 자주 올려둔다면 코스터(받침)를 함께 두어 시트지 변형을 예방하면 오래 씀',
      '높낮이가 낮아 좌식용 간이 테이블이나 소파 사이드 테이블로 활용 시 가장 자연스러움'
    ],
    checks: [
      '리뷰 검증: 상판 뒤집어 분위기 전환 가능하고 조립 간단',
      '시간 지나면 다리/바퀴 나사 느슨해져 한 번씩 조여야 함',
      '뜨거운 냄비 바로 올리면 상판 자국 남음'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀', '컬러 포인트'],
    pairIds: ['apix-gaming-desk', 'roomnhome-steel'],
    goodLine: '양면 상판 컬러 전환 가능+10분 간편 조립',
    checkLine: '뜨거운 컵·냄비는 코스터 깔아 상판 시트 보호',
    altName: '이케아 뉘보달 + 규조토/코르크 코스터 세트',
    altSearchKeyword: '실리콘 냄비받침 코스터'
  },
  {
    id: 'ikea-risatorp',
    brand: 'IKEA',
    name: '이케아 리사토르프(RISATORP) 철망 바구니',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '1~1.5만 원대',
    chips: ['완제품 무조립', '원목 손잡이', '통기성 메쉬'],
    oneLiner: '조립 없이 바로 놓기만 해도 주방·책상 위 잡동사니를 깔끔하게 묶어주는 바구니.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '손잡이만 걸면 되는 사실상 완제품에 스틸 메쉬가 튼튼해 과일·빵·화장품·수건 어디에나 잘 어울림',
      '통풍이 잘 되는 메쉬 구조라 양파·감자·간식류나 데일리 잡화를 한눈에 찾기 좋음'
    ],
    pairTips: [
      '빵 부스러기나 작은 소품을 넣을 땐 바닥에 키친타월·린넨 천 한 장 깔아주면 훨씬 깔끔하게 관리됨',
      '물기가 고이는 싱크대 안쪽·욕실보다 건식 주방 상판, 팬트리, 드레스룸 선반 위에 두는 것이 가장 오래 감'
    ],
    checks: [
      '리뷰 검증: 완제품/손잡이만 끼우는 수준이라 조립 스트레스 0',
      '습한 욕실·싱크대 물기 방치 시 철망 이음새 녹 발생',
      '작은 가루·부스러기 떨어지는 식품엔 종이호일 깔기 추천'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '무조립 완제품에 스틸 메쉬로 주방·책상 만능 수납',
    checkLine: '싱크대 물기 피하고 건식 주방·팬트리에 두고 쓰기',
    altName: '이케아 리사토르프 바스켓 2개 세트',
    altSearchKeyword: '이케아 리사토르프 바스켓'
  },
  {
    id: 'stainless-dish-rack',
    brand: '쿠팡·오늘의집',
    name: '스텐 1단/2단 식기건조대',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '2~5만 원대',
    chips: ['조리대 공간 점유', '물곰팡이 지옥', '2단 상부장 충돌'],
    oneLiner: '좁은 원룸 싱크대 다 차지하고, 물받이 트레이 매주 안 닦으면 분홍 물곰팡이.',
    specs: { dust: 2, deposit: 1, trouble: 4 },
    pros: [
      '스테인리스 소재로 녹에 강하고 설거지 후 자연 물빠짐 배수 가이드가 있어 위생적으로 오래 씀',
      '원룸 싱크대 규격에 맞는 슬림 폭(20~25cm대)을 고르면 수직 공간을 알차게 활용 가능'
    ],
    cautions: [
      '구매 전 상부장 높이 간섭 여부를 재고, 물받이 트레이는 주 1회 헹궈 물때만 관리하면 깔끔함'
    ],
    checks: [
      '리뷰 검증: 물빠짐 트레이·배수구에 주 1회 세척 안 하면 물때 고착',
      '1단은 프라이팬 자리 없고, 2단은 원룸 상부장에 걸리는 경우 다수',
      '원룸 좁은 주방에선 조리 공간 사라져 요리 포기하게 됨'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['apix-gaming-desk', 'roomnhome-steel'],
    goodLine: '녹에 강한 스텐+배수 가이드로 설거지 건조 편함',
    checkLine: '상부장 높이 먼저 재고 물받이 주 1회 헹구기',
    altName: '규조토/실리콘 롤업 건조 매트 + 접이식 식기거치대',
    altSearchKeyword: '싱크대 롤업 식기건조 매트'
  },
  {
    id: 'microwave-rack',
    brand: '쿠팡·오늘의집',
    name: '1~2만 원대 철제 전자레인지 선반',
    category: '식탁·주방·생활',
    verdict: 'NOPE',
    priceTier: '1.5~3만 원대',
    chips: ['작동 시 진동 흔들림', '조립 수평 불량', '문·코드 간섭'],
    oneLiner: '얇은 철제 프레임이라 전자레인지 돌릴 때마다 덜덜 떨리고 문 열림 간섭 잦음.',
    specs: { dust: 3, deposit: 1, trouble: 4 },
    checks: [
      '저가형 얇은 파이프는 전자레인지 진동·상단 밥솥 무게에 흔들림',
      '발판·문 열림 반경·뒤쪽 전원코드 길이 미계산 시 기둥에 걸림',
      '나사 조립 수평 안 맞아 덜컹거리는 후기 빈번'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['apix-gaming-desk', 'roomnhome-steel'],
    goodLine: '1~2만 원대 초저가로 전자레인지 위 수납 확보',
    checkLine: '얇은 철제라 작동 시 흔들림·소음 심함',
    altName: '두꺼운 스틸/목재 전자레인지 전용 렌지대 수납장',
    altSearchKeyword: '튼튼한 주방 렌지대 수납장'
  },
  {
    id: 'laundry-drying-rack',
    brand: '쿠팡·오늘의집',
    name: '저가형 접이식 실내 빨래건조대',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '2~4만 원대',
    chips: ['한쪽 쏠림 넘어짐', '원룸 동선 파괴', '겨울 빨래 쉰내'],
    oneLiner: '청바지·수건 한쪽에 널면 기우뚱 쓰러지고, 원룸 한가운데 펴면 걸을 길 없음.',
    specs: { dust: 2, deposit: 1, trouble: 4 },
    pros: [
      '접어서 틈새에 숨길 수 있고 펼치면 속옷부터 이불까지 넉넉하게 널 수 있는 자취 필수 생활템',
      '튼튼한 이중 잠금 관절·대형 X자형 제품을 고르면 무거운 빨래에도 안정적'
    ],
    cautions: [
      '한쪽 날개에만 무거운 청바지·수건을 몰아 널지 말고, 장마철엔 서큘레이터와 함께 쓰면 빨래 쉰내 방지'
    ],
    checks: [
      '리뷰 검증: 얇은 알루미늄/스틸 날개형은 무게 쏠릴 때 전도 빈번',
      '겨울·장마철 자연건조 지연 → 쉰내 예방 위해 서큘레이터/제습 병행',
      '접었을 때 틈새 보관 폭(두께) 확인 필수'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '접어서 틈새 보관 가능하고 이불까지 널 수 있음',
    checkLine: '무거운 빨래 한쪽 쏠림 주의·장마철 서큘 병행',
    altName: '하중 분산 H형 튼튼한 건조대 또는 창틀 거치형',
    altSearchKeyword: '무너지지 않는 H형 빨래건조대'
  },

  // ==================== 5. 조명 · 협탁 · 거울 (7종) ====================
  {
    id: 'ikea-fado',
    brand: 'IKEA',
    name: '이케아 파도(FADO) 원형 달 조명',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '2~3만 원대',
    chips: ['유리 파손 위험', '하단 가벼움', '전구 별매'],
    oneLiner: '은은한 감성 최고지만 갓 전체가 유리라 전선 스치면 떨어져 깨질 위험.',
    specs: { dust: 2, deposit: 1, trouble: 4 },
    pros: [
      '오팔 유리 특유의 부드러운 360도 확산광으로 2~3만 원대에 침실·거실 무드를 가장 예쁘게 바꿔주는 조명',
      '심플한 구체 디자인이라 원목·모던·미니멀 어떤 방 톤에도 자연스럽게 스며듦'
    ],
    cautions: [
      '유리 갓 대비 하단 받침이 가벼우니 발에 걸리지 않는 협탁·선반 안쪽에 두고, E26 2700K 전구색 전구 별매 체크'
    ],
    checks: [
      '장점: 오팔 유리 특유의 은은한 확산광으로 침실 무드등 연출이 뛰어남',
      '주의: 유리 갓 무게 대비 하단 베이스가 가벼워 전선 걸림·낙하 파손 주의',
      '참고 스펙: E26 전구 별매 (따뜻한 전구색 2700K LED 전구 조합 권장)'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '감성 빈티지', '컬러 포인트'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '오팔 유리 확산광으로 침실·거실 무드 연출 최상',
    checkLine: '유리 갓 무게 대비 하단 가벼워 협탁 안쪽 배치',
    altName: '충전식 무선 포터블 램프 (유선·파손 0)',
    altSearchKeyword: '무선 충전식 버섯 단스탠드'
  },
  {
    id: 'ikea-tertial',
    brand: 'IKEA',
    name: '이케아 테르티알(TERTIAL) 스윙 조명',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '2~3만 원대',
    chips: ['집게 클램프 파손', '스프링 삐걱', '전구 별매'],
    oneLiner: '작업등 가성비 좋지만 플라스틱 클램프 힘주면 쪼개지고 관절 스프링 소음.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '2만 원대 가성비에 자유로운 관절 각도 조절이 가능해 작업등·침대 독서등으로 활용도가 높음',
      '클램프(집게)와 벽 고정 브래킷을 모두 제공해 책상 공간을 차지하지 않음'
    ],
    cautions: [
      '책상 상판에 클램프 고정 시 플라스틱 파손을 막기 위해 과하게 조이지 말고 벽 뒤 여유 간격(10cm) 확보'
    ],
    checks: [
      '리뷰 검증: 책상 물리는 클램프 과조임 시 쪼개짐 빈번',
      '각도 바꿀 때 스프링 쇠 긁히는 삐걱 소리',
      '책상 뒤벽에 딱 붙이면 관절 움직일 공간 부족'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '감성 빈티지'],
    pairIds: ['apix-gaming-desk', 'roomnhome-steel'],
    goodLine: '2만 원대 자유로운 각도 조절 작업등·클램프 램프',
    checkLine: '플라스틱 집게 과조임 피하고 벽 뒤 10cm 여유',
    altName: '모니터 상단 거치 스크린바 (공간 0 차지)',
    altSearchKeyword: '모니터 스크린바 LED 조명'
  },
  {
    id: 'marketb-rusta',
    brand: 'MARKETB',
    name: '마켓비 루스타(RUSTA) 단스탠드',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '1~3만 원대',
    chips: ['전구 별도', '밝기 부족', '마감 유격'],
    oneLiner: '인테리어 무드엔 좋지만 공부·독서용으론 너무 어둡고 전구 크기 안 맞음 주의.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '슬림한 머쉬룸/모던 실루엣으로 낮에는 오브제, 밤에는 은은한 간접조명 역할을 톡톡히 함',
      '색상 선택 폭이 넓고 가격 부담이 적어 침대 옆 포인트 조명으로 인기가 많음'
    ],
    cautions: [
      '무드등 밝기이므로 책상 독서등 용도론 어둡고, E26 전구 별매 시 갓 크기 안에 들어가는 미니 볼전구 확인'
    ],
    checks: [
      '리뷰 검증: 무드등 전용이라 책 읽기엔 어두움',
      'E26 전구 별매 + 갓 크기 안 맞으면 전구 삐져나와 눈부심',
      '금속 연결부 미세 유격·도장 까짐 간혹 발생'
    ],
    tones: ['walnut-vintage', 'white-minimal', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['감성 빈티지', '모던·스틸'],
    pairIds: ['desker-desk', 'ikea-fjallbo'],
    goodLine: '버섯형 슬림 실루엣으로 포인트 오브제 조명 역할',
    checkLine: '독서등으론 어둡고 E26 미니 볼전구 호환 체크',
    altName: '밝기 3단 조절 무선 스탠드 (전구 포함)',
    altSearchKeyword: '3단 밝기조절 무선 단스탠드'
  },
  {
    id: 'ikea-nesna',
    brand: 'IKEA',
    name: '이케아 네스나(NESNA) 대나무 협탁',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '2만 원대',
    chips: ['유리상판 충격주의', '가벼운 흔들림', '오픈 먼지'],
    oneLiner: '2만 원대 감성 협탁이지만 가벼워 툭 치면 흔들리고 하단 선반 먼지 쌓임.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '대나무 프레임과 강화유리 상판 조합이 시원하고 가벼워 2만 원대에 감성적인 침대 협탁을 만들 수 있음',
      '하단 2단 선반에 잡지·충전기·안경 등을 분리해 올려두기 좋은 적당한 높이'
    ],
    cautions: [
      '가벼운 협탁이므로 정수기·무거운 가전 대신 스탠드·컵 등 가벼운 침실 소품용으로 활용 권장'
    ],
    checks: [
      '리뷰 검증: 얇은 대나무+유리 상판이라 무거운 가전·정수기 금지',
      '대나무 가시 거칠 수 있음 · 나사 수평 잘 맞춰야 함',
      '서랍 없는 오픈 구조라 지저분한 물건 안 가려짐'
    ],
    tones: ['oak-natural', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '깔끔 미니멀', '컬러 포인트'],
    pairIds: ['livart-ronan', 'hanssem-sam'],
    goodLine: '대나무+유리 조합 2만 원대 시원한 감성 협탁',
    checkLine: '가벼운 프레임이라 가전 대신 스탠드·컵 정도 적당',
    altName: '네스나 + 상단 소형 트레이로 잡동사니 정리',
    altSearchKeyword: '미니 서랍 침대 협탁'
  },
  {
    id: 'ikea-gladom',
    brand: 'IKEA',
    name: '이케아 글라돔(GLADOM) 트레이테이블',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '2만 원대',
    chips: ['쟁반 덜그럭 소음', '도장 까짐', '초경량 흔들림'],
    oneLiner: '10분 컷 가성비 협탁이지만 분리형 철제 쟁반이라 건드리면 덜그럭 소음·도장 까짐.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '상판 쟁반을 분리해 티 트레이로 그대로 들고 이동할 수 있는 재치 있고 깔끔한 사이드 테이블',
      '10분 내외의 간단한 조립과 슬림한 다리 라인으로 소파 옆에 두기 딱 좋음'
    ],
    cautions: [
      '얹어두는 쟁반 구조라 다리 모서리에 투명 실리콘 범폰(충격방지 패드)을 붙이면 덜그럭 소음 없이 완벽함'
    ],
    checks: [
      '리뷰 검증: 얹혀 있는 쟁반 상판이라 투명 실리콘 범폰 붙이면 소음 해결',
      '매우 가벼워 컵 올려둔 채 부딪히면 쏟기 쉬움',
      '보급형 분체도장이라 날카로운 물건 긁히면 벗겨짐'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['모던·스틸', '깔끔 미니멀', '컬러 포인트'],
    pairIds: ['apix-gaming-desk', 'roomnhome-steel'],
    goodLine: '상판 쟁반을 분리해 티 트레이로 쓰는 영리한 구조',
    checkLine: '모서리 실리콘 범폰 붙이면 덜그럭 소음 해결',
    altName: '글라돔 + 실리콘 범폰(완충 스티커) 병행',
    altSearchKeyword: '투명 실리콘 범폰 가구 소음방지'
  },
  {
    id: 'marketb-side-table',
    brand: 'MARKETB',
    name: '마켓비 철제 사이드 테이블',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '2~4만 원대',
    chips: ['조립 손아픔', '철제 물기 녹', '미세 흔들림'],
    oneLiner: '인테리어 감성 좋지만 설명서 불친절하고 물기 오래 닿으면 녹·도장 까짐.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '감성적인 컬러 스틸 라인업으로 포인트 협탁·화분 받침대·침대 옆 테이블로 두기 예쁨',
      '가격 대비 인테리어 분위기 전환 효과가 크고 하부 수납 칸이 있어 실용적'
    ],
    cautions: [
      '차가운 음료 컵을 올려둘 땐 코스터를 사용해 도장면 물기·녹을 예방하고, 가벼운 소품 위주로 배치 권장'
    ],
    checks: [
      '리뷰 검증: 철제 아귀 맞추다 손 아프고 조립 시간 은근히 걸림',
      '차가운 컵 물기 방치 시 나사 주변 녹 발생 위험',
      '묵직한 가전 올리기엔 다소 흔들림'
    ],
    tones: ['steel-modern', 'walnut-vintage', 'sage-terracotta'],
    styles: ['감성 빈티지', '모던·스틸', '컬러 포인트'],
    pairIds: ['apix-gaming-desk', 'roomnhome-steel'],
    goodLine: '포인트 컬러 철제로 소파·침대 옆 분위기 전환',
    checkLine: '찬 음료는 코스터 써서 도장면 물기·녹 예방',
    altName: '완제품 모듈 협탁 + 코스터 병행',
    altSearchKeyword: '완제품 원룸 사이드 테이블'
  },
  {
    id: 'full-stand-mirror',
    brand: '오늘의집·쿠팡',
    name: '스탠드형 아치·원목 전신거울',
    category: '조명·거울',
    verdict: 'NOPE',
    priceTier: '4~9만 원대',
    chips: ['바닥 35cm 차지', '전도 파손 위험', '이사 처분 헬'],
    oneLiner: '뒤로 다리가 펼쳐져 5평 원룸 동선 막고, 이사 갈 때 파손·처분 골치.',
    specs: { dust: 2, deposit: 3, trouble: 4 },
    checks: [
      '스탠드 지지대 때문에 방 구석 죽는 공간 큼',
      '비산방지 필름 미부착 저가형은 깨지면 파편 위험',
      '10kg+ 유리라 이사 시 용달 부담 및 당근 급처분'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['livart-ronan', 'hanssem-sam'],
    goodLine: '전신 코디 확인에 좋은 아치·원목 스탠드 거울',
    checkLine: '뒷다리 펼쳐져 5평 원룸 동선 막고 파손 처분 골치',
    altName: '도어후크형 비산방지 슬림 전신거울 (공간 0)',
    altSearchKeyword: '도어후크 비산방지 전신거울'
  },

  // ==================== 6. 무타공 · 창문 · 욕실 (6종) ====================
  {
    id: '3m-command',
    brand: '3M',
    name: '3M 코맨드 무타공 테이프·후크',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '0.5~1.5만 원대',
    chips: ['실크벽지 뜯김', '여름 고온다습 약함', '수평 제거 필수'],
    oneLiner: '타일·유리엔 최고지만 실크·합지 벽지에 붙였다 잘못 떼면 도배 뜯김.',
    specs: { dust: 1, deposit: 5, trouble: 3 },
    pros: [
      '유리·타일·매끈한 가구 옆면에 못질 없이 멀티탭·수건걸이·리모컨을 깔끔하게 고정하는 검증된 접착 솔루션',
      '정품 스트립은 수직 아래로 천천히 당기면 자국 없이 깔끔하게 제거됨'
    ],
    cautions: [
      '요철 있는 실크·합지 벽지에는 사용을 피하고(벽지엔 꼭꼬핀), 표기 하중의 70% 이내로 부착 권장'
    ],
    checks: [
      '리뷰 검증: 요철 있는 실크벽지엔 접착력 급락 또는 제거 시 찢어짐',
      '반드시 아래로 천천히 수평 당기기(끊어지면 참사)',
      '표기 무게 70% 이하로만 사용 권장'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '타일·유리·가구에 못질 없이 깔끔하게 접착 고정',
    checkLine: '요철 벽지엔 뜯김 주의·벽지엔 꼭꼬핀 사용',
    altName: '벽지는 꼭꼬핀(2kg 이하), 타일엔 3M/진공흡착',
    altSearchKeyword: '진공흡착 욕실 선반'
  },
  {
    id: 'daiso-kkokkopin',
    brand: '다이소',
    name: '다이소 꼭꼬핀 (벽지 전용 핀)',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '1~2천 원대',
    chips: ['보증금 100% 방어', '공구 불필요', '초가성비'],
    oneLiner: '벽지 훼손 없이 포스터·시계를 걸어 퇴실 원상복구 스트레스를 없애주는 자취 필수템.',
    specs: { dust: 1, deposit: 2, trouble: 2 },
    pros: [
      '미세 핀을 벽지 틈에만 꽂는 방식이라 제거 후 자국이 거의 남지 않아 전·월세 보증금 방어에 최고',
      '1~2천 원대 가격으로 시계·가벼운 액자·패브릭 포스터를 1분 만에 걸 수 있음'
    ],
    pairTips: [
      '벽지 뒤가 비어 있지 않은 콘크리트 직시공 벽면엔 안 꽂히므로 손톱으로 벽지를 살짝 눌러 확인 후 구매',
      '지나가다 가방이나 팔에 걸리지 않는 눈높이 이상 벽면에 두고, 무거운 거울 대신 초경량 패브릭·아크릴 소품 추천'
    ],
    checks: [
      '리뷰 검증: 벽지 뒤 틈 없는 콘크리트 직시공 벽엔 핀이 안 꽂힘',
      '시계·엽서·가벼운 포스터만 (거울·선반 비추)',
      '지나가다 가방 걸리면 핀 휘며 벽지 찢어짐'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '감성 빈티지', '모던·스틸', '컬러 포인트'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '제거 후 자국 거의 없어 전·월세 보증금 100% 방어',
    checkLine: '콘크리트 직시공 벽엔 안 꽂히니 도배 틈 확인',
    altName: '꼭꼬핀 정품 + 초경량 캔버스/패브릭 포스터',
    altSearchKeyword: '다이소 꼭꼬핀 2kg'
  },
  {
    id: 'blackout-curtain',
    brand: '오늘의집·쿠팡',
    name: '원룸 암막 커튼 (기성·아일렛형)',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '2~6만 원대',
    chips: ['무게로 압축봉 추락', '먼지 세탁 필수', '낮에도 어두움'],
    oneLiner: '우풍·빛 차단 최고지만 원단 매우 무거워 무타공 압축봉 달면 잘 떨어짐.',
    specs: { dust: 4, deposit: 3, trouble: 3 },
    pros: [
      '외풍 차단(단열)과 햇빛 차단 효과가 뛰어나 침실 숙면 질을 높이고 겨울 난방비를 줄여줌',
      '깔끔한 원색 린넨룩을 고르면 좁은 원룸 벽면 정리 정돈 효과가 매우 큼'
    ],
    cautions: [
      '원단 무게가 꽤 나가므로 무타공 압축봉 대신 기존 커튼레일·피스 고정 브래킷을 확인하고 주기적 먼지 세탁 권장'
    ],
    checks: [
      '리뷰 검증: 두꺼운 암막 원단 무게 때문에 저가 압축봉·꼭꼬핀 추락 다수',
      '기존 커튼봉/레일 여부 확인 필수 · 주기적 세탁 필요',
      '여름엔 커튼과 창문 사이 복사열 고여 열 주머니 형성'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸', '컬러 포인트'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '외풍·햇빛 차단으로 숙면과 겨울 난방비 절약',
    checkLine: '무게 나가니 저가 압축봉 대신 기존 레일 확인',
    altName: '기존 레일 확인 후 형상기억 암막커튼 / 경량 허니콤',
    altSearchKeyword: '기존 레일용 경량 형상기억 암막커튼'
  },
  {
    id: 'wood-roll-screen',
    brand: '오늘의집·쿠팡',
    name: '우드룩 롤스크린 블라인드',
    category: '무타공·욕실',
    verdict: 'NOPE',
    priceTier: '2~5만 원대',
    chips: ['물세탁 불가', '줄 고장·편심 말림', '양옆 빛샘'],
    oneLiner: '저렴하지만 한쪽으로 비뚤게 말려 올라가는 편심 고장과 세탁 불가 단점.',
    specs: { dust: 4, deposit: 3, trouble: 4 },
    checks: [
      '저가형은 올림줄·내부 톱니 고장 및 한쪽 쏠림(편심) 빈번',
      '물세탁 불가능해 음식 기름·얼룩 묻으면 닦기 까다로움',
      '창틀 밀착 안 돼 양옆 틈새 빛샘 심함'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['livart-ronan', 'hanssem-sam'],
    goodLine: '우드 질감 느낌 내는 가성비 롤스크린 블라인드',
    checkLine: '한쪽 비뚤게 감기는 편심 고장과 세탁 불가 단점',
    altName: '워셔블 암막커튼 또는 창틀 고정 허니콤 블라인드',
    altSearchKeyword: '창틀 무타공 허니콤 블라인드'
  },
  {
    id: 'wood-blind',
    brand: '오늘의집·쿠팡',
    name: '원목 / PVC 우드 블라인드',
    category: '무타공·욕실',
    verdict: 'NOPE',
    priceTier: '4~10만 원대',
    chips: ['천장 피스 타공', '날개 먼지 지옥', '무타공 추락'],
    oneLiner: '천장 드릴 타공 필수라 보증금 위험 높고 날개 수십 개 손으로 닦아야 함.',
    specs: { dust: 5, deposit: 5, trouble: 4 },
    checks: [
      '집주인 허가 없는 천장 피스 타공 시 원상복구 청구',
      '슬랫 한 줄씩 손으로 닦아야 해 먼지 관리 최악',
      '무거운 원목을 무타공 클립으로 달면 추락 파손 위험'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['livart-ronan', 'hanssem-sam'],
    goodLine: '원목 슬랫으로 햇빛 각도 조절되는 카페 무드',
    checkLine: '천장 드릴 타공 필수(보증금 위험)+날개 먼지 지옥',
    altName: '형상기억 암막커튼 또는 초경량 창틀 클립 블라인드',
    altSearchKeyword: '무타공 창틀 클립 블라인드'
  },
  {
    id: 'hard-diatomite',
    brand: '쿠팡·다이소',
    name: '하드 타입 규조토 발매트',
    category: '무타공·욕실',
    verdict: 'NOPE',
    priceTier: '1~2만 원대',
    chips: ['주기적 사포질', '바닥 단차 깨짐', '분진 날림'],
    oneLiner: '한 달 지나면 물기 안 먹어 사포질(가루 날림) 해야 하고 잘못 디디면 깨짐.',
    specs: { dust: 2, deposit: 1, trouble: 4 },
    checks: [
      '발 유분으로 구멍 막히면 사포로 갈아야 함(미세 분진)',
      '욕실 앞 타일 단차 있으면 밟다 두 동강 깨짐',
      '저가 상품은 KC 인증 여부 확인 필수'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'muji-pp-drawer'],
    goodLine: '물기 즉시 흡수해 젖은 발 뽀송하게 말려줌',
    checkLine: '한 달 뒤 사포질(가루 날림) 필수+깨짐 위험',
    altName: '빨아쓰는 소프트 규조토 매트 또는 면 와플 발매트',
    altSearchKeyword: '소프트 규조토 발매트 KC인증'
  },
  {
    id: 'ikea-knarrevik',
    brand: 'IKEA',
    name: '이케아 크나르빅(KNARREVIK) 미니 협탁',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '1만 원대',
    chips: ['1만 원대 가성비', '37cm 슬림 폭', '파스텔·블랙 컬러'],
    oneLiner: '1만 원대 가격으로 37cm 좁은 침대 틈새에 들어가고 15분 만에 조립 끝나는 철제 협탁.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '폭 37cm로 침대와 벽 사이 좁은 틈새에도 쏙 들어가고 하단 선반까지 2단 수납 가능',
      '블랙부터 파스텔 그린·베이지까지 색상이 다양해 6대 방 톤 어디에나 맞추기 쉬움'
    ],
    pairTips: [
      '철판 울림 소리가 신경 쓰인다면 상판에 얇은 코스터나 천 매트를 1장 깔아두면 조용함',
      '조립 시 처음부터 한쪽 나사를 꽉 조이지 말고 바닥 수평을 맞춘 뒤 마무리 체결 추천'
    ],
    checks: [
      '강점: 1만 원대 초가성비 · 15분 컷 조립 · 37×28cm 틈새 맞춤',
      '참고: 가벼운 철제 구조라 소형 조명·컵·스마트폰 등 가벼운 물건 위주 적당'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['ikea-fado', 'ikea-klippan'],
    goodLine: '1만 원대 초가성비에 37cm 틈새 쏙 들어가는 협탁',
    checkLine: '상판에 얇은 매트 깔면 철판 울림 없이 깔끔함',
    altName: '이케아 크나르빅 (화이트/파스텔/블랙 옵션)',
    altSearchKeyword: '이케아 크나르빅 협탁'
  },
  {
    id: 'sidiz-t20',
    brand: 'SIDIZ',
    name: '시디즈 T20 탭플러스 의자',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '10만 원 후반대',
    chips: ['국내 공식 A/S', '정자세 서포트', '부드러운 바퀴'],
    oneLiner: '20만 원 이하 입문용 브랜드 의자 중 허리 지지력과 조용한 바퀴 주행감이 가장 무난한 모델.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '저가 보급형 의자와 달리 척추 라인을 받쳐주는 메쉬 등판과 탱탱한 좌판 탄력이 안정적',
      '바퀴 소음이 적고 국내 공식 A/S·부품 교체가 가능해 오래 쓰기 좋음'
    ],
    pairTips: [
      '패브릭 좌판 오염이 걱정된다면 얇은 전용 좌판 커버나 방석 패드를 함께 두면 관리가 편함',
      '고정형 요추 지지대 구조이므로 키 180cm 이상이거나 푹신함을 원하면 T50 이상 고려'
    ],
    checks: [
      '강점: 10만 원 후반대 시디즈 정식 A/S와 탄탄한 학습·재택 정자세 지지',
      '참고: 단단한 스펀지 좌판과 고정형 팔걸이 스펙 확인'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸', '포근 내추럴'],
    pairIds: ['desker-desk', 'livart-ronan'],
    goodLine: '10만 원대 시디즈 정식 A/S와 탄탄한 정자세 지지',
    checkLine: '좌판 커버 씌우면 패브릭 오염 없이 깔끔히 오래 씀',
    altName: '시디즈 T20 탭플러스 화이트쉘',
    altSearchKeyword: '시디즈 T20 탭플러스'
  },

  // ==================== 7. 조명 · 식탁 · 무타공 · 월넛/스틸 보강 (20종) ====================
  {
    id: 'lexon-mina-portable',
    brand: 'LEXON',
    name: '렉슨 미나 M 무선 포터블 무드등',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '4~6만 원대',
    chips: ['USB-C 무선 충전', '생활방수', '전구색·백색 조광'],
    oneLiner: '선 없이 침대 협탁·책상·욕실까지 들고 다닐 수 있는 손바닥 크기의 완성형 간접등.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '무선 충전식이라 콘센트 위치와 무관하게 원하는 곳에 따뜻한 2700K 포인트 조명을 둘 수 있음',
      '크롬·월넛·버터·세이지 등 톤 매칭 컬러가 다양해 어떤 무드에도 자연스럽게 섞임'
    ],
    pairTips: [
      '방 천장 형광등을 끄고 미나 램프 + 책상 스탠드 2개만 켜면 작은 원룸도 아늑한 호텔 분위기로 바뀜'
    ],
    checks: [
      '강점: 무선이라 전선 지저분함이 0이고 생활방수 지원',
      '참고: 은은한 보조 무드등 광량이므로 독서·공부 주조명과는 별도 사용'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '감성 빈티지', '모던·스틸', '컬러 포인트'],
    pairIds: ['ikea-knarrevik', 'walnut-bedside-nightstand'],
    goodLine: '전선 없이 어디든 2700K 감성 무드를 켜는 무선 램프',
    checkLine: '공부용 주조명보다는 취침 전·저녁 간접 무드등 용도',
    altName: '렉슨 미나 M (알루미늄/메탈 컬러)',
    altSearchKeyword: '렉슨 미나 M 무선 조명'
  },
  {
    id: 'snowman-mushroom-lamp',
    brand: 'ILKW',
    name: '스노우맨8 / 머쉬룸 포터블 테이블 램프',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '5~10만 원대',
    chips: ['2700K 전구색', '눈부심 차단 갓', '오브제 존재감'],
    oneLiner: '빛이 아래로 부드럽게 퍼지는 반구형 갓 구조라 밤에 틀어둬도 눈이 전혀 부시지 않음.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '버섯형 아크릴 갓이 전구를 가려 직사광 피로감 없이 방 전체에 따뜻한 간접광을 채움',
      '켜지 않은 낮 시간에도 화이트·버터·피치 컬러 오브제 역할을 톡톡히 함'
    ],
    pairTips: [
      '월넛 원목 테이블이나 철제 모듈 선반 2단 위에 두면 전선 노출이 가려져 더욱 정돈돼 보임'
    ],
    checks: [
      '강점: 직사광 눈부심 제로 · 인테리어 완성도 최고',
      '참고: 충전식 포터블형 vs 유선 전원형 모델 구분해 구매'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트', '감성 빈티지'],
    pairIds: ['walnut-round-cafe-table', 'midcentury-module-shelf'],
    goodLine: '전구가 안 보이는 반구형 갓이라 밤새 켜도 눈이 편함',
    checkLine: '콘센트 위치 제약 피하려면 USB 충전식 포터블 모델 권장',
    altName: '일광전구 스노우맨8 포터블',
    altSearchKeyword: '일광전구 스노우맨8 포터블'
  },
  {
    id: 'acrylic-cloud-neon',
    brand: 'GENERIC',
    name: '저가형 아크릴 LED 네온사인 · 구름등',
    category: '조명·거울',
    verdict: 'NOPE',
    priceTier: '1~2만 원대',
    chips: ['눈부심 심함', '벽지 접착 손상', '단자 불량'],
    oneLiner: '사진 찍을 땐 예쁘지만 실생활에선 눈이 시려 금방 안 켜게 되고 USB 단자가 잘 고장 남.',
    specs: { dust: 2, deposit: 4, trouble: 4 },
    checks: [
      '실사용: 확산 갓 없이 LED 띠가 그대로 노출돼 저녁에 켜면 시야 피로가 큼',
      '원상복구: 벽 부착용 투명 아크릴 테이프 뗄 때 실크벽지 찢김 주의',
      '내구성: 저가 스위치·5핀 단자 접촉 불량 빈번'
    ],
    tones: ['butter-pastel', 'white-minimal'],
    styles: ['컬러 포인트'],
    pairIds: ['lexon-mina-portable', 'snowman-mushroom-lamp'],
    goodLine: '1만 원대 초반 파티·촬영 소품용',
    checkLine: '직사광 눈부심 + 벽지 훼손 + 단자 고장이 잦음',
    altName: '렉슨 미나 또는 스노우맨 포터블 (확산 갓 간접등)',
    altSearchKeyword: '포터블 무드등 2700K 전구색'
  },
  {
    id: 'door-hook-mirror',
    brand: 'LIVING',
    name: '문걸이형 무타공 전신거울',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '3~5만 원대',
    chips: ['바닥 면적 0cm', '전도 위험 없음', '원상복구'],
    oneLiner: '좁은 방 바닥 공간을 1cm도 안 쓰고 방문 뒤에 걸어 쓰는 가장 안전한 전신거울.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '스탠드 거울처럼 다리가 튀어나오지 않아 4~6평 원룸 동선을 방해하지 않고 넘어질 염려도 없음',
      '후크 고리에 거는 무타공 방식이라 못질 없이 퇴실 시 그대로 챙겨 나오면 끝'
    ],
    pairTips: [
      '거울 뒷면 하단에 투명 실리콘 범퍼를 2개 붙여두면 문 여닫을 때 쿵 소리가 안 남'
    ],
    checks: [
      '필수 측정: 방문 상단 두께(보통 3.5~4.5cm)와 문틀 위 여유 틈새 2mm 확인',
      '비산방지 안전 필름 적용 여부 체크'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['3m-command', 'ikea-mulig'],
    goodLine: '바닥 0cm 차지 + 못질 없이 문에 거는 안전 거울',
    checkLine: '구매 전 우리 집 방문 두께와 문틀 위 틈새만 체크',
    altName: '비산방지 무타공 도어후크 전신거울',
    altSearchKeyword: '문걸이 전신거울 비산방지'
  },
  {
    id: 'ikea-forsa-clamp',
    brand: 'IKEA',
    name: '이케아 포르스오(FORSÅ) 스틸 작업 스탠드',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '3만 원대',
    chips: ['묵직한 스틸 바디', '각도 자유 조절', '빈티지·모던'],
    oneLiner: '묵직한 쇠 베이스 덕분에 관절을 쭉 뻗어도 쓰러지지 않는 3만 원대 클래식 책상 스탠드.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '니켈·블랙·다크그린 등 금속 마감이 고급스러워 월넛 우드나 실버 스틸 방에 완벽하게 어울림',
      'E14 규격 전구 교체형이라 3000K 온백색(작업)부터 2700K 전구색(휴식)까지 취향껏 세팅 가능'
    ],
    pairTips: [
      'E14 전구가 미포함인 경우가 많으니 따뜻하고 눈 편한 LED E14(400~600lm)를 같이 담아야 바로 씀'
    ],
    checks: [
      '강점: 튼튼한 철제 관절과 묵직한 하부 무게추',
      '주의: 전구 별매 확인 (E14 소켓)'
    ],
    tones: ['walnut-vintage', 'steel-modern', 'sage-terracotta', 'white-minimal'],
    styles: ['감성 빈티지', '모던·스틸', '깔끔 미니멀'],
    pairIds: ['dodot-quattro', 'walnut-bedside-nightstand'],
    goodLine: '묵직한 철제 관절과 클래식 실루엣의 작업·독서 스탠드',
    checkLine: '전구 별매(E14 규격)인지 옵션 확인 후 전구색·주백색 선택',
    altName: '이케아 포르스오 + E14 LED 전구',
    altSearchKeyword: '이케아 포르스오 단스탠드'
  },
  {
    id: 't5-indirect-ledbar',
    brand: 'OSRAM / LED',
    name: '침대·선반 뒤 T5 간접 조명 바 (2700K)',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '1~3만 원대',
    chips: ['방 넓어 보이는 효과', '2700K~3000K', '접착 테이프 주의'],
    oneLiner: '침대 헤드나 선반 뒤에 숨겨 벽을 비추면 자취방이 1.5배 넓고 아늑해지지만 고정 방식을 잘 골라야 함.',
    specs: { dust: 1, deposit: 3, trouble: 2 },
    pros: [
      '천장의 하얀 형광등 대신 벽면 간접광을 쓰면 천장이 높아 보이고 눈 피로가 확 줄어듦',
      '길이별(30~90cm) 연결과 리모컨 디밍 옵션도 있어 침대 옆 스위치 조작이 편함'
    ],
    cautions: [
      '동봉된 강한 양면테이프를 벽지에 바로 붙이면 퇴실 시 도배지가 뜯기므로 가구 뒷면에 부착할 것'
    ],
    checks: [
      '원상복구: 벽면이 아닌 침대 헤드·책상 뒷면에 부착해 간접 반사광 유도',
      '색온도: 자취방은 2700K~3000K(전구색·온백색)이 가장 편안함'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸', '감성 빈티지'],
    pairIds: ['desker-desk', 'walnut-bedside-nightstand'],
    goodLine: '벽에 간접광을 쏴 천장이 높아 보이고 호텔 같은 밤 무드 완성',
    checkLine: '벽지 말고 가구 뒷판에 붙여야 퇴실 시 벽지 훼손 없음',
    altName: '전원 스위치형 T5 3000K LED 바 (클립·자석 거치)',
    altSearchKeyword: 'T5 간접조명 3000K 스위치'
  },
  {
    id: 'walnut-round-cafe-table',
    brand: 'MARKET B / WOOD',
    name: '월넛 원형 카페 테이블 750~800mm',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '8~14만 원대',
    chips: ['모서리 없음', '1~2인 겸용', '월넛 빈티지 무드'],
    oneLiner: '각진 사각 테이블보다 동선 회전 반경이 넓어져 작은 자취방에 홈카페 존 만들기 가장 좋은 비율.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '750~800mm 원형 상판은 1인 노트북 작업부터 2인 식사까지 넉넉하면서 사방 모서리가 걸리지 않음',
      '짙은 월넛 상판과 중앙 외다리 스틸 기둥 조합이 빈티지·모던 무드를 한 번에 잡아줌'
    ],
    pairTips: [
      '원형 외다리 테이블은 흔들림 방지를 위해 하부 원판 베이스 직경이 45cm 이상인지 체크하면 안정적'
    ],
    checks: [
      '강점: 동선 막힘 없는 라운드 상판 · 홈카페·식사 멀티 사용',
      '주의: 중앙 1자 다리형은 가장자리 강하게 누를 때 쏠림 여부(원판 무게) 확인'
    ],
    tones: ['walnut-vintage', 'oak-natural', 'sage-terracotta', 'white-minimal'],
    styles: ['감성 빈티지', '포근 내추럴', '깔끔 미니멀'],
    pairIds: ['ikea-forsa-clamp', 'snowman-mushroom-lamp'],
    goodLine: '각진 모서리 없이 동선을 살려주는 1~2인 홈카페 라운드 식탁',
    checkLine: '중앙 기둥 베이스가 묵직한 철제 원판인지 확인하면 흔들림 적음',
    altName: '원형 카페 테이블 800 (LPM 방수 상판)',
    altSearchKeyword: '원형 카페 테이블 800 월넛'
  },
  {
    id: 'marble-film-table',
    brand: 'GENERIC',
    name: '저가 대리석 무늬 필름(시트지) 식탁',
    category: '식탁·주방·생활',
    verdict: 'NOPE',
    priceTier: '4~7만 원대',
    chips: ['열기 자국 남음', '모서리 시트 들뜸', '물 스밈'],
    oneLiner: '겉만 대리석 사진 인쇄 시트지를 붙인 MDF라 뜨거운 국그릇 몇 번 올리면 허옇게 변색·들뜸.',
    specs: { dust: 2, deposit: 1, trouble: 5 },
    checks: [
      '소재 주의: 진짜 세라믹·포세린이 아닌 얇은 PVC 시트지 마감',
      '실사용: 뜨거운 찌개 냄비·물기 스밈으로 가장자리 엣지 테이프 벗겨짐 다수',
      '흔들림: 얇은 15T 이하 상판 + 가벼운 튜브 다리로 식사 시 흔들림 큼'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['walnut-round-cafe-table', 'ceramic-2p-table'],
    goodLine: '4~7만 원대 저렴한 대리석 느낌 외관',
    checkLine: '시트지 마감이라 열기·물기에 쉽게 들뜨고 변색됨',
    altName: '세라믹 상판 또는 LPM 23T 방수 원형 테이블',
    altSearchKeyword: 'LPM 방수 원형 식탁 800'
  },
  {
    id: 'ikea-norden-dropleaf',
    brand: 'IKEA',
    name: '이케아 노르덴(NORDEN) 접이식 드롭리프 테이블',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '18~26만 원대',
    chips: ['양쪽 날개 접이식', '중앙 서랍 6개', '40kg대 무게'],
    oneLiner: '평소 폭 26cm 콘솔처럼 접어뒀다 손님 올 때 152cm 4인 식탁으로 펼치는 마법 같은 공간절약형.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '자작나무 원목 감성과 중앙 6칸 깊은 서랍 덕분에 식기·커트러리·상비약까지 수납 가능',
      '한쪽 날개만 펴서 1~2인 식탁·책상으로 쓰고 평소엔 접어 원룸 바닥을 넓게 확보'
    ],
    cautions: [
      '원목+서랍 구조로 40kg 이상 무거워 자주 옮기긴 어렵고, 조립 시 서랍 레일 간격 맞추기가 까다로움'
    ],
    checks: [
      '강점: 4~7평 원룸 공간 활용 끝판왕 · 6칸 서랍 수납',
      '주의: 무게 40kg 이상 + 장시간 조립 필요 (이사 시 운반 주의)'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '깔끔 미니멀', '감성 빈티지'],
    pairIds: ['ikea-raskog', 'muji-pp-drawer'],
    goodLine: '접으면 26cm 콘솔, 펴면 4인 식탁 되는 공간 활용 최고봉',
    checkLine: '40kg 이상 묵직한 원목이라 1인 조립·이사 이동이 힘든 편',
    altName: '이케아 노르덴 게이트레그 테이블 (화이트/자작)',
    altSearchKeyword: '이케아 노르덴 접이식 식탁'
  },
  {
    id: 'ss304-under-sink-rack',
    brand: 'LIVING',
    name: '싱크대 하부 슬라이딩 철제 수납랙',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '2~4만 원대',
    chips: ['하부장 공간 2배', '슬라이딩 바스켓', '물기·세제 정리'],
    oneLiner: '자취방 싱크대 아래 어지럽게 쌓인 세제·수세미를 꺼내기 쉽게 2단 서랍처럼 정리하는 필수템.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '하단 서랍이 앞으로 미끄러져 나와 안쪽 세제·청소용품을 허리 숙여 뒤지지 않아도 됨',
      '배수관 파이프 위치를 피해 좁은 폭(20~27cm)으로 들어가는 슬림 L자형 구조'
    ],
    pairTips: [
      '설치 전 싱크대 하부장 문 열었을 때 배수관 왼쪽/오른쪽 여유 폭과 경첩 돌출 길이를 꼭 자로 재세요'
    ],
    checks: [
      '필수 측정: 하부장 문 경첩 위치 및 배수관 옆 유효 폭(22~28cm) 확인',
      '소재: 습기 많은 싱크대 아래엔 스텐 또는 분체도장 철제 권장'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['stainless-dish-rack', 'pedal-stainless-bin'],
    goodLine: '싱크대 하부 죽은 공간을 슬라이딩 서랍처럼 살리는 정리템',
    checkLine: '하부장 경첩과 배수 파이프 간섭 폭(약 25cm)만 재고 구매',
    altName: '분체도장·스텐 L자 슬라이딩 싱크대 선반',
    altSearchKeyword: '싱크대 하부장 슬라이딩 수납선반'
  },
  {
    id: 'pedal-stainless-bin',
    brand: 'EKO / LIVING',
    name: '소프트 클로징 발페달 스텐 휴지통 12~20L',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '3~8만 원대',
    chips: ['냄새 밀폐 뚜껑', '조용한 댐퍼', '이너버킷 세척'],
    oneLiner: '뚜껑 없는 오픈 휴지통 대신 두기만 해도 방 안 배달 음식 냄새와 지저분한 비닐봉투가 사라짐.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '소프트 댐퍼 덕분에 뚜껑이 쾅 닫히지 않고 발로 밟아 비위생적인 손 접촉 없이 버릴 수 있음',
      '안쪽 플라스틱 내통(이너버킷)만 쏙 빼서 씻을 수 있고 봉투가 밖으로 안 삐져나와 깔끔함'
    ],
    pairTips: [
      '1인 자취방엔 12~20L가 10L 종량제 봉투 딱 맞게 들어가고 1주일 비우기도 적당한 크기'
    ],
    checks: [
      '강점: 냄새 차단 + 종량제 봉투 숨김 + 지문방지 스텐/매트 컬러',
      '크기: 1인가구 기준 12~20L(10L 봉투 호환) 가장 추천'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '모던·스틸', '포근 내추럴'],
    pairIds: ['ss304-under-sink-rack', 'stainless-dish-rack'],
    goodLine: '냄새 밀폐+종량제 봉투 숨김으로 방이 단번에 깔끔해짐',
    checkLine: '자취방은 12~20L 용량이 10L 종량제 봉투 넣기 딱 맞음',
    altName: '소프트클로징 페달 휴지통 15L~20L (이너버킷 포함)',
    altSearchKeyword: '소프트클로징 페달 휴지통 20L 이너버킷'
  },
  {
    id: 'plastic-rice-rack',
    brand: 'GENERIC',
    name: '저가 플라스틱 3단 밥솥·렌지 선반',
    category: '식탁·주방·생활',
    verdict: 'NOPE',
    priceTier: '1~2만 원대',
    chips: ['스팀 열기 휘어짐', '심한 흔들림', '무거운 전자레인지 비추'],
    oneLiner: '가벼운 플라스틱 기둥이라 12kg 넘는 전자레인지 올리고 문 열 때마다 선반 전체가 기우뚱함.',
    specs: { dust: 3, deposit: 1, trouble: 5 },
    checks: [
      '하중 한계: 전자레인지 무게 + 버튼 누르는 힘에 기둥이 뒤틀림',
      '열기 변형: 전기밥솥 고압 증기 계속 닿으면 상판 플라스틱 처짐·변색'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['stainless-dish-rack', 'ikea-raskog'],
    goodLine: '1만 원대 가벼운 플라스틱 수납 가격',
    checkLine: '전자레인지 무게·밥솥 증기에 기둥 흔들림과 판 휘어짐',
    altName: '두꺼운 스틸 프레임 전자레인지대 (상판 20mm+)',
    altSearchKeyword: '스틸 프레임 전자레인지 선반 튼튼한'
  },
  {
    id: 'ss304-tension-bath-rod',
    brand: 'LIVING',
    name: '스테인리스 304 무타공 압축봉 욕실 코너선반',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '2~4만 원대',
    chips: ['욕실 습기 녹 없음', '바닥~천장 압축 고정', '원상복구 100%'],
    oneLiner: '접착식 선반이 자꾸 떨어지는 타일 욕실에서 못질 없이 샴푸·바디워시를 가장 안전하게 받쳐줌.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '바닥과 천장 사이에 스프링 텐션으로 밀어 고정하므로 습기가 차도 절대 떨어지지 않음',
      '스테인리스 304 소재를 고르면 물기 닿아도 녹이 안 슬고 퇴실 시 1분 만에 철거 가능'
    ],
    pairTips: [
      '욕실 천장 재질(SMC 플라스틱)이 너무 약한 곳은 천장 판이 살짝 들릴 수 있으니 적당한 텐션으로 고정하세요'
    ],
    checks: [
      '필수 측정: 욕실 바닥(또는 젠다이)~천장까지 정확한 높이 cm 측정',
      '소재: 저가 크롬도금 철제 말고 304 스테인리스/알루미늄 선택'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['soft-diatomite-mat', '3m-command'],
    goodLine: '습기에도 절대 안 떨어지고 녹 없는 무타공 304 스텐 선반',
    checkLine: '설치 위치(바닥~천장 또는 젠다이~천장) 높이 cm 먼저 재기',
    altName: '스텐304 기둥형 무타공 욕실 코너선반',
    altSearchKeyword: '스텐304 무타공 압축봉 욕실 코너선반',
    creatorPick: { source: '자취 살림 채널 무타공 필수템 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 오늘의집',
      ratingSummary: '흡착 선반 실패 후 갈아탄 실사용 만족 후기 중심',
      praised: '습기 차도 안 떨어지고 샴푸 3~4통 올려도 튼튼함',
      repeatedComplaint: 'SMC 천장 약한 집·높이 오차 미측정 시 고정 불량',
      trapNote: '저가 크롬도금(201 스텐·철제)은 3개월 내 녹 발생하므로 SUS304 표기 필수 확인'
    },
    deepSpecs: [
      { k: '권장 강종', v: 'SUS 304 (18-8 스테인리스 · 녹 방어)' },
      { k: '고정 구조', v: '바닥-천장 스프링 압축 텐션' },
      { k: '퇴실 복구', v: '벽면 손상 0% · 1분 철거' }
    ],
    tierLadder: { budget: 'SUS304 3~4단 압축선반 (2~4만)', reference: '심플휴먼(simplehuman) 텐션 샤워 캐디' }
  },
  {
    id: 'suction-corner-rack',
    brand: 'GENERIC',
    name: '저가 흡착 · 양면테이프 플라스틱 욕실 선반',
    category: '무타공·욕실',
    verdict: 'NOPE',
    priceTier: '1만 원 미만',
    chips: ['밤중 추락 사고', '습기 접착 풀림', '타일 틈새 공기 유입'],
    oneLiner: '처음 일주일은 잘 붙어 있다가 따뜻한 샤워 수증기가 차면 밤중에 샴푸통째로 와르르 떨어짐.',
    specs: { dust: 2, deposit: 2, trouble: 5 },
    checks: [
      '실사용: 무광 타일이나 줄눈(시멘트 틈)에 걸리면 며칠 내 공기 들어가 탈락',
      '위험성: 밤에 유리병·대용량 샴푸가 세면대나 발등으로 떨어질 수 있음'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['ss304-tension-bath-rod', 'soft-diatomite-mat'],
    goodLine: '1만 원 미만의 간편한 임시 부착 비용',
    checkLine: '뜨거운 샤워 수증기+샴푸 하중으로 수개월 내 추락 빈번',
    altName: '바닥~천장 스텐304 기둥형 압축 선반',
    altSearchKeyword: '스텐304 무타공 압축봉 욕실 선반'
  },
  {
    id: 'soft-diatomite-mat',
    brand: 'LIVING',
    name: '워셔블 소프트 규조토 발매트',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['세탁기 세탁 가능', '깨짐·가루 없음', '미끄럼 방지 바닥'],
    oneLiner: '딱딱한 돌 규조토의 단점(깨짐·사포질·차거움)을 없애고 물 흡수력과 세탁 편의성을 둘 다 잡은 대안.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '표면이 부드러운 스웨이드·나파 촉감이라 겨울철 발바닥이 시리지 않고 말아서 보관 가능',
      '때가 타면 사포로 갈아낼 필요 없이 울코스·세탁망에 넣어 돌리면 위생적임'
    ],
    pairTips: [
      '건조기 고열에는 하단 고무 논슬립 층이 상할 수 있으니 그늘에서 자연 건조만 지키면 오래 씀'
    ],
    checks: [
      '강점: 1분 건조 흡수력 + 깨짐 0% + 물세탁 위생 관리',
      '주의: 건조기 사용 금지 (자연 건조 권장)'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['ss304-tension-bath-rod', 'pedal-stainless-bin'],
    goodLine: '사포질 없이 세탁기 돌리는 뽀송한 소프트 규조토 매트',
    checkLine: '건조기 고열만 피하고 그늘 자연건조하면 논슬립 수명 길어짐',
    altName: 'KC인증 논슬립 소프트 규조토 발매트',
    altSearchKeyword: '소프트 규조토 발매트 워셔블'
  },
  {
    id: 'pin-sheer-curtain',
    brand: 'DECO',
    name: '무타공 꼭꼬핀 커튼봉 + 린넨 쉬폰 커튼',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '3~6만 원대',
    chips: ['원상복구 가능', '자연광 투과', '사생활 보호'],
    oneLiner: '어두운 암막 커튼 대신 햇빛을 부드럽게 걸러 방이 훨씬 넓고 따뜻해 보이는 자취방 치트키.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '가벼운 쉬폰·린넨 커튼은 무타공 커튼 브라켓(꼭꼬핀)이나 압축봉만으로도 처짐 없이 지탱 가능',
      '낮 동안 외부 시선은 가려주면서도 자연광이 은은하게 들어와 5~7평 방이 답답하지 않음'
    ],
    pairTips: [
      '숙면을 위해 빛 차단이 꼭 필요한 창이라면 창틀 안쪽 압축봉에 쉬폰을 달고 바깥쪽엔 얇은 롤스크린을 겹치세요'
    ],
    checks: [
      '원상복구: 무거운 암막 대신 400g~800g대 쉬폰을 써야 무타공 핀이 안정적으로 버팀',
      '치수: 가로 창폭의 1.5~2배 주름으로 사야 헐렁하고 예쁨'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['daiso-kkokkopin', 'snowman-mushroom-lamp'],
    goodLine: '햇빛을 부드럽게 걸러 좁은 방을 넓어 보이게 하는 가벼운 커튼',
    checkLine: '창폭 1.5배 이상 주름으로 맞추고 압축봉·꼭꼬핀으로 무타공 설치',
    altName: '도톰 린넨 쉬폰 커튼 + 무타공 압축 커튼봉',
    altSearchKeyword: '무타공 쉬폰 커튼 린넨 압축봉'
  },
  {
    id: 'walnut-bedside-nightstand',
    brand: 'SOODAM / WOOD',
    name: '월넛 원목 서랍형 협탁',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '9~16만 원대',
    chips: ['깊은 월넛 질감', '전선·잡동사니 숨김', '완제품 옵션'],
    oneLiner: '침대 옆 핸드크림·충전기·안경 같은 생활감을 서랍 안에 싹 숨겨 월넛 빈티지 무드를 완성하는 협탁.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '오픈형 협탁과 달리 서랍이 1~2칸 있어 머리맡 잡동사니가 보이지 않아 방이 정돈됨',
      '고무나무·애쉬 원목 월넛 스테인 마감은 시트지 가구와 달리 긁힘이 생겨도 빈티지하게 어울림'
    ],
    pairTips: [
      '높이 45~55cm 제품을 고르면 일반 침대 매트리스 높이와 나란히 맞아 누워서 물건 집기 가장 편함'
    ],
    checks: [
      '강점: 시트지 들뜸 없는 원목 질감 + 서랍 깔끔 수납',
      '치수: 매트리스 상단 높이와 ±5cm 이내 맞추기'
    ],
    tones: ['walnut-vintage', 'oak-natural', 'sage-terracotta'],
    styles: ['감성 빈티지', '포근 내추럴'],
    pairIds: ['ikea-forsa-clamp', 'lexon-mina-portable'],
    goodLine: '생활감을 서랍에 숨기고 깊은 월넛 무드를 완성하는 침대 협탁',
    checkLine: '내 침대 매트리스 높이와 5cm 이내로 맞추면 사용감 최고',
    altName: '애쉬·고무나무 월넛 원목 2단 협탁 (완제품)',
    altSearchKeyword: '월넛 원목 서랍 협탁 완제품'
  },
  {
    id: 'midcentury-module-shelf',
    brand: 'USM STYLE / LIVING',
    name: '미드센추리 크롬 스틸 모듈 선반 2단',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '12~22만 원대',
    chips: ['크롬 파이프 감성', '원룸 오브제 포인트', '지문·도장 스크래치'],
    oneLiner: '스틸·버터·화이트 어떤 방에 놔도 핀터레스트 감성을 내지만 저가형은 유격·도장 까짐을 가려야 함.',
    specs: { dust: 4, deposit: 1, trouble: 3 },
    pros: [
      '반짝이는 크롬 파이프와 얇은 패널 구조라 부피감 없이 오브제·턴테이블·책을 진열하기 좋음',
      '2단 높이(약 70~75cm)는 좁은 방 시야를 가리지 않아 TV 다이 겸용으로도 인기'
    ],
    cautions: [
      '오픈형 패널이라 먼지가 잘 보이고 크롬 기둥에 손자국이 남으며, 강화유리 패널은 무거운 물건 낙하 주의'
    ],
    checks: [
      '리뷰 검증: 볼트 유격 없이 딱 맞는지, 패널 도장(LPM/분체도장) 마감 확인',
      '관리: 아래 1칸은 수납 바스켓/도어 옵션을 넣어야 너저분해 보이지 않음'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'walnut-vintage'],
    styles: ['모던·스틸', '컬러 포인트', '깔끔 미니멀'],
    pairIds: ['snowman-mushroom-lamp', 'ikea-helmer'],
    goodLine: '두기만 해도 힙한 인스타 감성 크롬 파이프 모듈 선반',
    checkLine: '저가 유격 피하고, 1칸엔 리빙박스를 넣어 시각적 정돈 유지',
    altName: '국내 제작 도장패널 스틸 모듈 2단 선반',
    altSearchKeyword: '미드센추리 모듈 선반 2단 크롬'
  },
  {
    id: 'walnut-magazine-rack',
    brand: 'MARKET B / WOOD',
    name: '월넛 슬림 매거진랙 · 북선반',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '4~7만 원대',
    chips: ['폭 15~25cm 슬림', '잡지·LP 표지 진열', '원목/철제'],
    oneLiner: '벽과 침대 사이 남는 20cm 자투리 공간에 책·태블릿·LP를 세워 좁은 방 감성을 살리는 틈새템.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '일반 책장(깊이 30~40cm)을 둘 수 없는 작은 방 복도나 책상 옆 자투리 벽에 쏙 들어감',
      '표지가 예쁜 책·포스터북 한두 권만 꽂아도 허전한 벽이 바로 채워짐'
    ],
    pairTips: [
      '바닥에 두는 자립형은 넘어지지 않게 하단 발판 깊이가 22cm 이상인지 확인하세요'
    ],
    checks: [
      '강점: 20cm대 초슬림 폭으로 동선 방해 제로 · 벽 인테리어 효과',
      '참고: 많은 책 보관보다는 자주 보는 5~10권 진열용'
    ],
    tones: ['walnut-vintage', 'oak-natural', 'steel-modern'],
    styles: ['감성 빈티지', '포근 내추럴', '모던·스틸'],
    pairIds: ['walnut-bedside-nightstand', 'walnut-round-cafe-table'],
    goodLine: '20cm 틈새 벽을 감성 서재처럼 채우는 슬림 매거진랙',
    checkLine: '자립 안정감 위해 하단 발판 폭·벽 기대기 여부 확인',
    altName: '원목/스틸 슬림 매거진랙',
    altSearchKeyword: '원목 슬림 매거진랙 월넛'
  },
  {
    id: 'corduroy-beanbag-1p',
    brand: 'LOUNGE / FABRIC',
    name: '코듀로이 · 부클레 1인 빈백 소파',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '7~14만 원대',
    chips: ['좁은 방 소파 대안', '이동 초간편', '여름 땀·충전재 꺼짐'],
    oneLiner: '무거운 소파 대신 5평대 원룸에서 영화 보기 좋지만, 6개월 지나면 EPP 충전재 꺼짐과 세탁 여부가 갈림.',
    specs: { dust: 4, deposit: 1, trouble: 3 },
    pros: [
      '단단한 프레임이 없어 모서리에 부딪힐 일 없고 청소할 때 한 손으로 번쩍 들어 치우기 쉬움',
      '코듀로이·부클레 소재가 포근한 빈티지·파스텔 방 분위기를 한층 부드럽게 만들어줌'
    ],
    cautions: [
      '겉커버만 벗겨 세탁 가능한 이중 지퍼(속커버 포함) 제품이 아니면 커피 쏟았을 때 세탁 불가',
      '수개월 사용 후 알갱이 숨이 죽기 때문에 리필용 충전재 추가가 필요한 편'
    ],
    checks: [
      '필수 확인: 겉커버+속커버 이중 분리 세탁 가능 여부 & 국내 EPP 비즈 사용 여부',
      '주의: 바닥 열기·여름철 땀 참에 취약할 수 있음'
    ],
    tones: ['walnut-vintage', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지', '컬러 포인트'],
    pairIds: ['walnut-round-cafe-table', 'snowman-mushroom-lamp'],
    goodLine: '무거운 소파 대신 좁은 방에 한 손으로 옮겨 쓰는 푹신한 휴식존',
    checkLine: '반드시 겉·속 이중 커버로 커버만 세탁 가능한 모델 선택',
    altName: '이중커버 워셔블 1인용 빈백 소파 (EPP 비즈)',
    altSearchKeyword: '이중커버 워셔블 코듀로이 빈백 소파'
  },

  // ==================== 8. 오늘의집 자취 베스트셀러 추가 검증 (12종) ====================
  {
    id: 'ikea-lersta',
    brand: 'IKEA',
    name: '이케아 레르스타(LERSTA) 플로어 장스탠드',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '1~2만 원대',
    chips: ['1만 원대 가성비', '각도 자유 조절', '베이스 가벼움'],
    oneLiner: '2만 원 미만으로 체리목 몰딩·노란 장판 방도 아늑하게 바꾸는 가성비 장스탠드지만 전구 별매·하단 경량 주의.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '유연한 상단 관절로 벽을 향해 쏘는 간접등부터 침대 옆 독서등까지 자유롭게 각도 조절 가능',
      '알루미늄 소재로 가벼워 청소·배치 변경 시 한 손으로 쉽게 옮길 수 있음'
    ],
    cautions: [
      '가벼운 스틸 베이스 구조라 반려동물이나 좁은 동선에 세게 부딪히면 넘어질 수 있고 E26 전구는 별도 구매해야 함'
    ],
    checks: [
      '강점: 1~2만 원대 극강의 가성비로 천장 형광등을 끄는 원룸 간접광 입문용 1순위',
      '필수 체크: E26 전구색(2700K) LED 전구 함께 구매 필요'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['sisal-look-rug', 'low-slatted-pallet'],
    goodLine: '2만 원 미만으로 원룸 분위기를 단숨에 바꾸는 국민 장스탠드',
    checkLine: 'E26 전구 별매 확인 및 동선에 걸리지 않는 침대·소파 코너 배치',
    altName: '이케아 레르스타 장스탠드 + E26 2700K LED 전구',
    altSearchKeyword: '이케아 레르스타 장스탠드 전구포함'
  },
  {
    id: 'rareraw-system',
    brand: 'RARERAW',
    name: '레어로우(RARERAW) 스틸 시스템 선반',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '20~50만 원대',
    chips: ['모던 스틸 감성', '벽 타공 옵션 확인', '부품 추가 고가'],
    oneLiner: '인스타 감성 모던·스틸 인테리어의 끝판왕이지만 전월세 원룸에선 벽 타공 불가 여부를 반드시 먼저 체크해야 함.',
    specs: { dust: 3, deposit: 4, trouble: 2 },
    pros: [
      '단단한 분체도장 철제 프레임과 선반 조합으로 변형이 없고 북엔드·후크 등 모듈 확장성이 뛰어남',
      '스틸·화이트·컬러 선반 커스터마이징만으로 방 전체 분위기 수준이 달라짐'
    ],
    cautions: [
      '기본 벽 고정(타공) 라인은 집주인 동의 없이 원룸 설치가 불가능하므로 무타공 천장·바닥 압축형(포스트) 모델인지 꼭 구분해야 함'
    ],
    checks: [
      '원상복구 필수 체크: 벽타공형 vs 무타공 포스트형 구분 (전월세는 무타공 포스트 필수)',
      '예산: 기본 유닛 외 선반·액세서리 추가 시 가격 상승 폭 큼'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel', 'walnut-vintage'],
    styles: ['모던·스틸', '컬러 포인트', '깔끔 미니멀'],
    pairIds: ['midcentury-module-shelf', 'ikea-forsa-clamp'],
    goodLine: '압도적인 모던·스틸 존재감과 튼튼한 철제 확장 시스템',
    checkLine: '전월세라면 벽타공 모델 대신 바닥-천장 무타공 포스트형 선택 필수',
    altName: '레어로우 포스트(무타공) 또는 국내 스틸 포스트 선반',
    altSearchKeyword: '무타공 포스트 시스템 선반 스틸'
  },
  {
    id: 'sisal-look-rug',
    brand: 'DECO / RUG',
    name: '사이잘룩 단모 사계절 러그 (PP 직조)',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '3~7만 원대',
    chips: ['먼지 날림 최소', '의자 바퀴 호환', '반려동물 스크래치 방어'],
    oneLiner: '샤기 러그와 달리 털 빠짐·먼지 뭉침이 거의 없고 의자 바퀴가 잘 굴러가 자취방 구역 분리에 최적.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '짧고 단단한 폴리프로필렌(PP) 루프 직조라 비염이 있거나 청소가 잦은 자취생에게 가장 위생적',
      '커피·음식을 흘려도 바로 물티슈·중성세제로 닦기 쉽고 여름에도 답답해 보이지 않음'
    ],
    pairTips: [
      '까슬거리는 내추럴 직조감이 특징이라 맨살에 닿는 포근한 낮잠용보다는 책상·식탁 아래 구역 분리용으로 최고'
    ],
    checks: [
      '강점: 먼지 끼임 최소화 + 반려동물 발톱 뜯김 방어 + 사계절 사용',
      '참고: 폭신한 촉감이 아닌 탄탄·까슬한 조직감'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '감성 빈티지'],
    pairIds: ['walnut-round-cafe-table', 'ikea-lersta'],
    goodLine: '털 빠짐·먼지 걱정 없이 책상·식탁 아래 구역 분리하는 단모 러그',
    checkLine: '폭신함보다는 깔끔한 청소·바퀴 굴림·사계절 실용성 중시할 때 최적',
    altName: '논슬립 워셔블 사이잘룩 단모 러그',
    altSearchKeyword: '사이잘룩 단모 러그 워셔블'
  },
  {
    id: 'low-slatted-pallet',
    brand: 'LIVING',
    name: '원목 · PE 저상형 매트리스 깔판',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '3~9만 원대',
    chips: ['층고 높아 보임', '결로·곰팡이 차단', '하부 먼지 청소'],
    oneLiner: '무거운 침대 프레임 없이 매트리스 바닥 곰팡이를 막고 방을 넓어 보이게 하지만 깔판 아래 청소는 주기적으로 필요.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '바닥에서 3~10cm 띄워 공기층을 만들어 주므로 온돌 바닥 열기·장마철 매트리스 결로 곰팡이를 예방',
      '침대 헤드와 높은 프레임이 없어 4~6평 원룸 시야가 트이고 층고가 높아 보이는 개방감 확보'
    ],
    cautions: [
      '바닥과의 틈새에 머리카락·먼지가 쌓이면 매트리스를 세워 청소해야 하며, 저가 소나무·얇은 플라스틱 연결부는 삐걱임 가능'
    ],
    checks: [
      '체크포인트: 미끄럼 방지 패드 동봉 여부 + 지지 하중(150kg+) 및 모서리 라운드 마감',
      '관리: 계절 바뀔 때 매트리스 세워 환기·바닥 청소'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage', 'butter-pastel'],
    styles: ['포근 내추럴', '깔끔 미니멀', '감성 빈티지'],
    pairIds: ['zinus-mattress', 'sisal-look-rug'],
    goodLine: '높은 프레임 없이 바닥 습기·곰팡이 막고 방을 넓어 보이게 함',
    checkLine: '모서리 다치지 않는 라운드 PE/고무나무 깔판 & 논슬립 패드 확인',
    altName: '미끄럼방지 고무나무·라운드 PE 저상형 깔판',
    altSearchKeyword: '저상형 매트리스 깔판 원목'
  },
  {
    id: 'curtain-dress-hanger',
    brand: 'WANGJA / LIVING',
    name: '패브릭 커튼형 2단 행거 커버 세트',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '5~9만 원대',
    chips: ['옷 먼지·시각 정돈', '고정형 벽체 안정', '자취방 깔끔 치트키'],
    oneLiner: '붙박이장 없는 원룸에서 오픈 행거의 옷 색깔·먼지 스트레스를 커튼 한 장으로 깔끔하게 가려주는 대안.',
    specs: { dust: 2, deposit: 2, trouble: 2 },
    pros: [
      '알록달록한 옷을 린넨·아이보리 커튼으로 가리는 순간 방 전체 톤이 한 톤으로 정리돼 넓어 보임',
      '상단·측면까지 덮이는 커버형은 겨울 코트·니트에 쌓이는 미세먼지를 크게 줄여줌'
    ],
    pairTips: [
      '커튼 원단이 바닥에 끌리면 먼지가 타니 행거 높이 + 2cm 맞춰 길이를 재고 천장 압축형은 3개월마다 나사 재조임 하세요'
    ],
    checks: [
      '강점: 도어형 옷장을 들이기 좁은 방에서 비용 1/3로 시각적 미니멀리즘 구현',
      '관리: 커튼 분리 세탁 가능 여부 & 바닥 천장형 압축 패드 점검'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['wangja-hanger', 'pin-sheer-curtain'],
    goodLine: '옷장 들이기 좁은 원룸에서 옷 먼지·알록달록함을 커튼으로 즉시 가림',
    checkLine: '커튼 분리 물세탁 가능 제품인지, 행거 하중 40kg+ 봉 두께인지 확인',
    altName: '커튼 일체형 무타공 2단 스틸 행거 (방진 패드)',
    altSearchKeyword: '커튼형 2단 행거 드레스룸'
  },
  {
    id: 'rattan-point-nightstand',
    brand: 'DECO / WOOD',
    name: '라탄 도어 원목 협탁',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '7~13만 원대',
    chips: ['포근한 내추럴 무드', '숨김 수납 도어', '가벼운 시각 무게'],
    oneLiner: '천연·인조 케인 라탄 도어로 통풍이 되고 답답해 보이지 않으면서 충전기·약통은 깔끔히 가려주는 감성 협탁.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '꽉 막힌 원목 도어보다 가볍고 통풍이 잘되며 오크·세이지·빈티지 방에 자연스러운 소재감을 줌',
      '도어 안쪽 선반에 멀티탭과 스킨케어 제품을 숨겨 침대 주변이 정돈됨'
    ],
    pairTips: [
      '습한 방에서 천연 라탄 곰팡이가 걱정된다면 닦기 쉽고 갈라짐 없는 PE 인조 라탄(케인) 도어 모델도 실용적'
    ],
    checks: [
      '강점: 감성 인테리어 포인트 + 숨김 도어 수납',
      '관리: 라탄 틈새는 한 달에 1번 작은 솔이나 청소기 브러시로 먼지 제거'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'sage-terracotta', 'butter-pastel'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['snowman-mushroom-lamp', 'pin-sheer-curtain'],
    goodLine: '감성 소재감과 도어 숨김 수납을 동시에 잡는 침대 옆 협탁',
    checkLine: '습한 원룸은 관리 쉬운 PE 라탄 또는 원목 건조 마감 확인',
    altName: '오크·월넛 라탄 도어 침대 협탁 (완제품/반조립)',
    altSearchKeyword: '라탄 도어 원목 협탁'
  },
  {
    id: 'folding-camping-chair-room',
    brand: 'LIVING',
    name: '폴딩 우드·패브릭 1인 릴렉스 체어',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '4~9만 원대',
    chips: ['접어서 벽 세우기', '좁은 방 소파 대안', '장판 고무캡 확인'],
    oneLiner: '평소엔 감성 1인 소파처럼 기대 쉬다가 청소·손님 방문 시 3초 만에 접어 벽에 세워둘 수 있는 실속 아이템.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '무게가 가볍고 접으면 폭 15cm 이내로 줄어들어 4~6평 원룸 동선을 전혀 차지하지 않음',
      '아이보리 캔버스·우드 프레임 조합이 내추럴·테라코타 무드와 아주 잘 어울림'
    ],
    cautions: [
      '장기간 사용 시 천 시트가 늘어질 수 있고, 금속·원목 다리 끝 고무캡이 없으면 장판이 찍힐 수 있어 펠트 패드 부착 권장'
    ],
    checks: [
      '강점: 3초 폴딩으로 바닥 면적 회수 가능 · 이동·이사 편리',
      '관리: 세탁 가능한 분리형 캔버스 시트 & 바닥 펠트 패드 추가'
    ],
    tones: ['oak-natural', 'sage-terracotta', 'white-minimal', 'walnut-vintage'],
    styles: ['포근 내추럴', '감성 빈티지', '컬러 포인트'],
    pairIds: ['ikea-gladom', 'sisal-look-rug'],
    goodLine: '소파 들이기 좁은 원룸에서 쉬고 접어두는 1인 릴렉스 체어',
    checkLine: '시트 세탁 가능 여부 + 바닥 긁힘 막는 펠트 패드 부착 체크',
    altName: '워셔블 캔버스 폴딩 릴렉스 체어 (우드프레임)',
    altSearchKeyword: '실내 폴딩 릴렉스 체어 패브릭'
  },
  {
    id: 'fabric-cafe-chair',
    brand: 'DECO',
    name: '부클레·패브릭 원목/스틸 카페 의자',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '5~11만 원대',
    chips: ['디자인 완성도', '생활방수 원단 필수', '장시간 작업 비추'],
    oneLiner: '원형 식탁·화장대 옆에 두면 잡지 속 한 컷처럼 예쁘지만 4시간 이상 공부·재택용 메인 의자로는 허리가 아픔.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '사무용 메쉬 의자 특유의 투박함 없이 미니멀·빈티지·파스텔 무드를 가장 예쁘게 살려줌',
      '이지클린(발수) 패브릭을 고르면 커피·음식물을 흘려도 물티슈로 닦아내기 수월함'
    ],
    cautions: [
      '높낮이 조절과 요추 지지대가 없어 장시간 컴퓨터 작업용이라면 시디즈 등 메쉬 의자와 용도를 분리해야 함'
    ],
    checks: [
      '소재 체크: 일반 면·부클레 대신 생활방수(이지클린/아쿠아텍스) 원단 선택',
      '용도: 식사·화장·1~2시간 가벼운 작업용 추천'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트', '모던·스틸'],
    pairIds: ['walnut-round-cafe-table', 'ikea-docksta'],
    goodLine: '투박한 사무의자 없이 홈카페·화장대 감성을 살리는 디자인 체어',
    checkLine: '꼭 이지클린 방수 원단 고르고, 장시간 재택용으론 비추',
    altName: '이지클린 발수 패브릭 디자인 체어 (완제품)',
    altSearchKeyword: '이지클린 패브릭 디자인 식탁의자'
  },
  {
    id: 'pb-sheet-drawer',
    brand: 'GENERIC',
    name: '초저가 시트지 PB 5단 서랍장 (5~8만 원대)',
    category: '수납·행거',
    verdict: 'NOPE',
    priceTier: '5~8만 원대',
    chips: ['서랍 레일 처짐', '시트지 모서리 까짐', '이사 시 파손'],
    oneLiner: '무겁게 옷을 채우면 몇 달 뒤 서랍 바닥 합판이 빠지고 2년 뒤 이사 때 나사 구멍이 부서져 버리고 가는 제품.',
    specs: { dust: 2, deposit: 2, trouble: 5 },
    checks: [
      '구조 결함: 얇은 3mm MDF 서랍 바닥판이 무거운 청바지·니트 하중에 쉽게 빠짐',
      '레일·냄새: 저가 플라스틱/볼레일 뻑뻑함 및 시트지 본드 냄새 오래 감',
      '조립: 수십 개 목다보·캠볼트 셀프 조립 후 수평 어긋남 빈번'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀'],
    pairIds: ['muji-pp-drawer', 'ikea-helmer'],
    goodLine: '5~8만 원대로 서랍 칸 수만 많이 확보하는 저가 옵션',
    checkLine: '서랍 바닥 빠짐 + 시트지 까짐 + 재조립 불가로 오래 못 씀',
    altName: '무인양품 PP 서랍 또는 스틸 프레임 + LPM 서랍장 (완제품)',
    altSearchKeyword: '완제품 5단 서랍장 LPM'
  },
  {
    id: 'alumi-slim-blind',
    brand: 'DECO',
    name: '알루미늄 슬림 블라인드 25mm',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '2~5만 원대',
    chips: ['모던·스틸 햇살 맛집', '날개 꺾임 주의', '무타공 브라켓 필수'],
    oneLiner: '창문으로 들어오는 햇살 줄기를 예쁘게 쪼개주며 우드 블라인드보다 가볍지만 날개가 얇아 구부러지기 쉬움.',
    specs: { dust: 3, deposit: 2, trouble: 2 },
    pros: [
      '우드 블라인드 무게의 1/3 수준이라 무타공 창틀 클램프 브라켓으로도 안정적으로 거치 가능',
      '화이트·실버·버터 컬러가 모던·미니멀·스틸 방에 아주 선명하고 깔끔한 직선미를 줌'
    ],
    cautions: [
      '0.18~0.21mm 얇은 알루미늄 슬랫은 창문을 세게 열거나 반려동물·몸에 걸리면 한 번 꺾인 자국이 펴지지 않음'
    ],
    checks: [
      '원상복구: 드릴 타공 없이 창틀 틈새에 끼우는 무타공 브라켓 함께 주문',
      '주의: 창 여닫을 때 블라인드 올리고 여닫기 (날개 구김 방지)'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel'],
    styles: ['모던·스틸', '깔끔 미니멀', '컬러 포인트'],
    pairIds: ['rareraw-system', 'pin-sheer-curtain'],
    goodLine: '우드보다 3배 가벼워 무타공 설치 가능하고 예쁜 빛 줄기 연출',
    checkLine: '창틀 무타공 브라켓 추가 & 손 걸려 날개 꺾이지 않게 주의',
    altName: '무타공 브라켓 세트 알루미늄 블라인드 25mm',
    altSearchKeyword: '알루미늄 블라인드 25mm 무타공'
  },
  {
    id: 'stackable-acrylic-box',
    brand: 'LIVING',
    name: '투명 아크릴 · 폴딩 리빙 정리함',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '1~3만 원대',
    chips: ['내용물 한눈에 파악', '내부 보이면 어수선', '정전기 먼지'],
    oneLiner: '모자·가방·화장품을 바로 찾아 꺼내기는 편하지만 색색의 옷과 생필품이 그대로 비쳐 방이 복잡해 보일 수 있음.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '전면 도어가 자석으로 열려 박스를 위로 들어올리지 않고도 아래 칸 물건을 꺼낼 수 있음',
      '피규어·향수·가방 등 보여주고 싶은 소장품 진열장에 넣으면 먼지 차단 쇼케이스 역할'
    ],
    cautions: [
      '일반 생활용품·양말·케이블을 투명 박스에 채우면 방 전체가 창고처럼 어수선해 보이므로 불투명 화이트/아이보리 박스가 유리'
    ],
    checks: [
      '감각 팁: 보여줄 소품(향수·모자·컵)은 투명, 잡동사니·옷은 반투명/불투명 리빙박스로 분리',
      '관리: 아크릴 정전기로 붙은 먼지는 마른 수건 말고 극세사로 살살 닦기 (스크래치 방지)'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['muji-pp-drawer', 'ikea-helmer'],
    goodLine: '박스 안 치우고 앞문으로 꺼내는 모듈 정리 · 소장품 진열에 좋음',
    checkLine: '생활 잡동사니까지 투명으로 넣으면 어수선하니 불투명 제품과 섞기',
    altName: '불투명 아이보리 앞열림 폴딩 리빙박스',
    altSearchKeyword: '앞열림 폴딩 리빙박스 불투명 아이보리'
  },
  {
    id: 'ikea-vittsjo-shelf',
    brand: 'IKEA',
    name: '이케아 빗셰(VITTSJÖ) 스틸·강화유리 선반',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '7~12만 원대',
    chips: ['시야 탁 트임', '유리 먼지·지문', '스틸 얇은 프레임'],
    oneLiner: '얇은 블랙 스틸 선과 투명 강화유리 덕분에 큰 선반인데도 작은 원룸이 답답해 보이지 않는 가성비 대표 선반.',
    specs: { dust: 4, deposit: 2, trouble: 2 },
    pros: [
      '판넬이 막혀 있지 않고 유리라 빛과 시야가 통과해 좁은 방에서도 덩치가 작아 보임',
      '조명·화분·LP·책을 올려두면 모던 스틸 인테리어의 중심 잡기가 쉬움'
    ],
    cautions: [
      '검정 프레임과 유리 선반 위 먼지·손지문이 잘 눈에 띄므로 1주 1회 유리 닦기가 필요하고, 유리 파손 방지 실리콘 범퍼 체결 필수'
    ],
    checks: [
      '강점: 시야가 뚫려 좁은 방에서도 개방감이 유지되는 가성비 스틸 선반',
      '관리: 강화유리 지문/먼지 관리 + 2단 이상 높이는 전도 방지 주의'
    ],
    tones: ['steel-modern', 'white-minimal', 'walnut-vintage'],
    styles: ['모던·스틸', '깔끔 미니멀', '감성 빈티지'],
    pairIds: ['ikea-lersta', 'rareraw-system'],
    goodLine: '얇은 스틸+유리 선반으로 시야가 뚫려 작은 방이 답답하지 않음',
    checkLine: '유리 지문·먼지가 티 나므로 오브제 위주 최소 진열 추천',
    altName: '이케아 빗셰 랩탑·낮은 선반유닛',
    altSearchKeyword: '이케아 빗셰 선반'
  },

  // ==================== 9. Batch A: 책상·의자 · 주방·식탁 확장 (21종) ====================
  {
    id: 'desker-motion-desk',
    brand: 'DESKER',
    name: '데스커 모션데스크 (전동 높낮이 조절)',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '50~70만 원대',
    chips: ['기사 시공 권장', '스탠딩 시 미세 흔들림', '배선 트레이 필수'],
    oneLiner: '허리 디스크·재택근무엔 최고지만 최대 높이로 올리면 타이핑 시 모니터 떨림과 배선 길이 여유 체크가 필수.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '앉고 서는 높낮이를 버튼으로 저장해 허리·거북목 피로를 낮추는 검증된 국내 브랜드 모션데스크',
      '1400~1600mm 와이드 상판은 듀얼 모니터와 데스크테리어 소품을 올리기 넉넉함'
    ],
    cautions: [
      '스탠딩 높이(105cm 이상)로 올릴수록 2다리 구조 특성상 미세 흔들림이 있고, 선 정리를 느슨하게 안 하면 상승 시 모니터 선이 빠질 수 있음'
    ],
    checks: [
      '무게·설치: 50kg 이상 묵직하므로 기사 방문 시공 옵션 강력 권장',
      '배선 팁: 멀티탭을 상판 아래 배선트레이에 고정해 코드 1줄만 바닥으로 내릴 것'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern', 'walnut-vintage'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['sidiz-t50', 'monitor-stand-shelf'],
    goodLine: '재택·장시간 작업 시 자세 전환으로 허리 피로를 줄여주는 정석 모션데스크',
    checkLine: '상승 시 선 씹힘 막기 위해 하부 배선트레이+1.5m 이상 여유 케이블 필수',
    altName: '데스커 모션데스크 + 하부 배선트레이 세트',
    altSearchKeyword: '데스커 모션데스크 1400'
  },
  {
    id: 'lunarlab-motion-desk',
    brand: 'LUNARLAB',
    name: '루나랩 싱글·듀얼모터 전동 모션데스크',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '25~45만 원대',
    chips: ['가성비 전동책상', '듀얼모터 추천', '셀프 조립 무거움'],
    oneLiner: '가성비 전동 책상으로 인기가 높지만 싱글모터보다 소음·안정감 좋은 듀얼모터를 고르고 상판 무게 조립 인원 필요.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '메모리 버튼과 충돌 방지 센서가 탑재돼 20~30만 원대 합리적 예산으로 스탠딩 데스크 입문 가능',
      '라지·와이드 옵션과 화이트/블랙 프레임이 깔끔하게 떨어짐'
    ],
    cautions: [
      '싱글모터는 최대 하중과 승강 속도가 아쉽고, 전동 다리가 매우 무거워 1인 뒤집기·조립 시 주의 필요'
    ],
    checks: [
      '모델 선택: 모니터암+본체 올린다면 듀얼모터 사양 선택 권장',
      '조립: 박스 무게가 30kg+이므로 전동드릴과 2인 조립 또는 설치 옵션 체크'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['sidiz-t20', 'monitor-stand-shelf'],
    goodLine: '합리적 가격대로 메모리 높이 저장·스탠딩 작업 가능한 전동 데스크',
    checkLine: '무거운 듀얼 모니터라면 싱글 말고 듀얼모터 사양 추천',
    altName: '루나랩 듀얼모터 모션데스크',
    altSearchKeyword: '루나랩 듀얼모터 모션데스크'
  },
  {
    id: 'l-shape-corner-desk',
    brand: 'APIX / SOFSYS',
    name: 'L자형 코너 게이밍 · 듀얼 작업 책상',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '10~22만 원대',
    chips: ['작업 공간 극대화', '원룸 배치 고정', '좌우 방향 확인'],
    oneLiner: '본체·공부·식사 공간을 ㄱ자로 나눌 수 있지만 5~7평 원룸에선 방 한쪽 코너에만 묶여 배치 변경이 어려워짐.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '1400×1200mm 이상 코너 면적으로 듀얼 모니터와 서류·노트북 공간을 동시에 넓게 활용 가능',
      '코너 연결부 하단에 본체나 서랍장을 숨기기 편함'
    ],
    cautions: [
      '문·창문 위치와 좌형/우형 방향이 안 맞으면 방 동선이 막히고, 일반 1200 일자 책상보다 이사 후 새 방에 맞출 확률이 낮음'
    ],
    checks: [
      '치수 체크: 이사 갈 가능성 높다면 L자 일체형보다 일자 책상+이동식 사이드테이블 조합이 유리',
      '조립: 코너 연결판 나사 유격이 생길 수 있어 수평 글라이드 확인 필수'
    ],
    tones: ['steel-modern', 'white-minimal', 'walnut-vintage'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['xenics-arena', 'ikea-helmer'],
    goodLine: '듀얼 모니터와 서류 작업을 한 번에 펼치는 넓은 코너 작업실',
    checkLine: '원룸 잦은 이사 예정이면 일자 책상 + 이동식 보조테이블이 배치 유연함',
    altName: '데스커·두닷 1400 일자 책상 + 이동식 사이드 트롤리',
    altSearchKeyword: '두닷 1400 일자 책상'
  },
  {
    id: 'folding-floor-desk',
    brand: 'LIVING',
    name: '접이식 600·800 좌식 미니 테이블',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '2~4만 원대',
    chips: ['접어서 벽 보관', '장시간 공부 비추', '다리 락킹 확인'],
    oneLiner: '간단한 식사·간식용으로 4평 원룸에 최고지만 하루 2시간 이상 노트북·공부하면 목·허리가 바로 아픔.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '사용 후 3초 만에 다리를 접어 침대 옆이나 틈새에 끼워두면 바닥이 텅 비어 방이 넓어 보임',
      '컵홀더·태블릿 거치 홈이 있는 모델은 침대 위 트레이로도 활용 가능'
    ],
    cautions: [
      '고정 래치 없는 저가형은 상판을 앞으로 밀면 다리가 접힐 수 있고, 좌식 자세 자체가 척추·무릎 부담이 큼'
    ],
    checks: [
      '용도: 식사·1시간 이내 가벼운 영상 시청용으로만 사용 (메인 책상 대체 불가)',
      '안전: 다리 접힘 방지 안전 버튼(락킹) 유무 확인'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'walnut-vintage'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['corduroy-beanbag-1p', 'sisal-look-rug'],
    goodLine: '식사 후 접어서 틈새에 넣어두는 4~5평 초소형 원룸 보조 상',
    checkLine: '메인 공부·재택용으로는 거북목·허리 통증이 오니 짧은 사용만 권장',
    altName: '안전잠금 접이식 원목/LPM 좌식 테이블 800',
    altSearchKeyword: '접이식 좌식 테이블 800 안전잠금'
  },
  {
    id: 'hermanmiller-aeron',
    brand: 'HERMAN MILLER',
    name: '허먼밀러 에어론 · 세일 체어',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '90~220만 원대',
    chips: ['12년 장기 보증', '한국인 체형 사이즈 주의', '겨울 메쉬 서늘함'],
    oneLiner: '인체공학 의자의 정점이지만 서양인 체형 기준이라 B/C 사이즈 선택 실패 시 허벅지 눌림과 겨울 냉기가 큼.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '바닥 쿠션 꺼짐 없는 펠리클 메쉬와 12년 보증으로 하루 8시간 이상 앉는 직군에서 최강의 내구성 입증',
      '중고 감가가 적어 나중에 처분할 때도 환금성이 가장 높음'
    ],
    cautions: [
      '키 160~175cm라도 다리 길이·체중에 따라 A/B/C 사이즈가 확 갈리며, 겨울철 방이 추우면 메쉬 좌판이 꽤 차갑게 느껴짐'
    ],
    checks: [
      '사이즈: 반드시 매장 앉아보고 A/B 사이즈 및 헤드레스트(별매 아틀라스) 필요 여부 체크',
      '관리: 펠리클 메쉬 아래에 먼지가 떨어지고 니트·얇은 바지 마찰 주의'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['desker-motion-desk', 'monitor-stand-shelf'],
    goodLine: '12년 보증·쿠션 꺼짐 없는 하이엔드 인체공학 메쉬 체어',
    checkLine: '서양인 규격(A/B/C)이라 반드시 착석 후 구매 + 겨울 방석 고려',
    altName: '허먼밀러 세일 체어 (100만 이하 입문/스튜디오 감성)',
    altSearchKeyword: '허먼밀러 세일 체어 정품'
  },
  {
    id: 'sizeof-chair',
    brand: 'SIZEOF',
    name: '사이즈오브체어 (체형 맞춤 의자)',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '30~40만 원대',
    chips: ['키·체중 맞춤 제작', '국산 A/S', '주문제작 반품 주의'],
    oneLiner: '내 키와 몸무게에 맞춰 좌판 길이·요추 지지 높이를 맞춰주는 국내 맞춤 의자 (단, 커스텀 특성상 단순 반품 어려움).',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '기성 의자가 크거나 작아 발이 뜨거나 오금이 닿는 소·장신 자취생에게 좌판 깊이 맞춤 만족도가 높음',
      '완제품 형태로 배송되거나 간단한 체결만 필요해 조립 부담이 낮음'
    ],
    pairTips: [
      '키가 160cm 이하이거나 양반다리 습관이 있다면 맞춤 옵션에서 좌판 넓이·팔걸이 간격을 넉넉히 상담하세요'
    ],
    checks: [
      '주문 전: 키·체중 입력 맞춤 제작이므로 옵션 오입력 시 반품 수수료 확인',
      '소재: 통기성 원할 땐 메쉬, 포근함 원할 땐 패브릭 선택'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['desker-desk', 'dodot-quattro-air'],
    goodLine: '기성 의자 높이가 안 맞는 소신·장신 체형을 위한 국산 맞춤 의자',
    checkLine: '주문제작 특성상 구매 전 키·다리 길이 치수 측정 정확히 입력하기',
    altName: '사이즈오브체어 베이직 / 몰디브 에디션',
    altSearchKeyword: '사이즈오브체어 맞춤의자'
  },
  {
    id: 'duoback-dk2500',
    brand: 'DUOBACK',
    name: '듀오백 브라보 · Q1W 메쉬 의자',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '15~26만 원대',
    chips: ['투백 허리 지지', '국내 3년 무상AS', '등받이 디자인 호불호'],
    oneLiner: '인테리어 감성보단 실속과 허리 지지력을 택했을 때 20만 원 전후에서 가장 실패 확률이 낮은 국산 스테디셀러.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '좌우 분리형 듀얼 등받이가 척추를 가운데 두고 양쪽 근육을 감싸줘 장시간 공부·인강 시청에 편안함',
      '국내 공식 A/S망과 부품 교체(바퀴·중심봉·커버)가 매우 쉬움'
    ],
    pairTips: [
      '등받이 연결 고무 부속에서 오래 쓰면 삐걱임이 날 때 실리콘 오일이나 커버 워싱으로 손쉽게 해결됨'
    ],
    checks: [
      '강점: 3년 A/S·튼튼한 바퀴·가성비 최고 수준의 요추 밀착감',
      '취향 체크: 듀얼 등받이 특유의 스포티/사무실 외관 확인'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['dodot-quattro', 'desker-desk'],
    goodLine: '감성보단 허리 편안함과 3년 무상 A/S가 우선일 때 확실한 선택',
    checkLine: '모던 원룸엔 화이트 프레임+그레이/아이보리 시트 조합이 덜 투박함',
    altName: '듀오백 Q1W 화이트 메쉬',
    altSearchKeyword: '듀오백 Q1W 화이트'
  },
  {
    id: 'dodot-quattro-air',
    brand: 'DODOT',
    name: '두닷 콰트로 에어 책상 (라운드 마감)',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '10~17만 원대',
    chips: ['모서리 라운드 안전', '튼튼한 스틸 다리', '자취방 좁은 동선 적합'],
    oneLiner: '기존 콰트로의 흔들림 없는 뼈대에 뾰족한 모서리를 둥글게 깎아 좁은 원룸 동선에서 허벅지 찍힐 걱정을 줄인 모델.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '모서리가 둥글고 프레임 안쪽 배치가 매끈해 침대 옆 좁은 통로에서도 부딪힐 위험이 낮음',
      'E0 등급 LPM 상판이라 컵 물기·음식 국물이 떨어져도 닦아내기 쉬움'
    ],
    pairTips: [
      '깊이 600mm(슬림) vs 800mm(모니터+작업) 중 5평 미만 원룸엔 1200×600mm가 가장 답답하지 않음'
    ],
    checks: [
      '치수: 원룸은 1200×600mm, 듀얼 모니터·넓은 작업은 1400×700mm 추천',
      '조립: 전동드릴 있으면 20분 컷 완조립'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['sidiz-t20', 'monitor-stand-shelf'],
    goodLine: '튼튼한 프레임에 둥근 모서리 마감으로 좁은 방 동선까지 배려한 책상',
    checkLine: '원룸 메인 책상은 1200×600mm 규격이 가장 균형 잡힘',
    altName: '두닷 콰트로 에어 1200×600 (화이트/우드)',
    altSearchKeyword: '두닷 콰트로 에어 1200'
  },
  {
    id: 'ikea-micke-desk',
    brand: 'IKEA',
    name: '이케아 미케(MICKE) 서랍형 책상 105cm',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '11~15만 원대',
    chips: ['전선 구멍·수납', '폭 50cm 슬림 깊이', '상판 얇고 종이심재'],
    oneLiner: '폭 50cm로 좁은 벽면에 들어가고 서랍+전선 홀이 있어 화장대·노트북 책상 겸용으로 인기지만 모니터암 거치는 불가.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '깊이 50cm라 원룸 통로를 거의 막지 않고 서랍 2개+측면 수납장까지 일체형으로 깔끔함',
      '후면 전선 구멍과 하부 선반이 있어 멀티탭 숨기기가 편함'
    ],
    cautions: [
      '상판 내부가 파티클보드+허니콤 심재라 무거운 클램프형 모니터암을 조이면 파손 위험이 있고, 조립 부품 수가 꽤 많음'
    ],
    checks: [
      '용도: 24인치 이하 모니터 스탠드·노트북·화장대 겸용 적합 (모니터암 금지)',
      '치수: 깊이 50cm라 큰 데스크탑 작업엔 좁음'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['ikea-helmer', 'snowman-mushroom-lamp'],
    goodLine: '깊이 50cm 슬림 사이즈+서랍+전선구멍이 다 있는 화장대 겸용 책상',
    checkLine: '깊이 좁고 허니콤 구조라 모니터암 거치는 피하고 노트북/화장대용 추천',
    altName: '이케아 미케 105×50 화이트',
    altSearchKeyword: '이케아 미케 책상 105'
  },
  {
    id: 'monitor-stand-shelf',
    brand: 'LIVING',
    name: '원목 · 알루미늄 모니터 받침대 (800mm)',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '2~5만 원대',
    chips: ['거북목 높이 보정', '키보드·노트북 하부 수납', '상판 휨 체크'],
    oneLiner: '모니터 시선을 8~10cm 높여 목 통증을 줄이고, 아래 공간에 키보드·마우스를 밀어 넣어 책상을 넓게 쓰는 필수 소품.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '사용 후 키보드와 노트북을 받침대 아래로 밀어 넣으면 식사·필기 공간이 즉시 생김',
      '멀티탭이나 작은 수납 트레이를 올려도 책상이 훨씬 정돈돼 보임'
    ],
    pairTips: [
      '폭 1000mm 이상 너무 긴 MDF 받침대는 무거운 모니터 올릴 때 중앙이 휘므로 500~800mm 원목 또는 스틸/알루미늄 추천'
    ],
    checks: [
      '체크: 하부 통과 높이 7cm 이상이어야 기계식 키보드도 간섭 없이 들어감',
      '소재: 중앙 처짐 막으려면 18T 이상 원목 또는 스틸/알루미늄 선택'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸', '감성 빈티지'],
    pairIds: ['desker-desk', 'dodot-quattro-air'],
    goodLine: '모니터 눈높이 교정+하부 키보드 수납으로 좁은 책상 효율 2배 상승',
    checkLine: '기계식 키보드 수납하려면 하단 높이 7cm+ · 중앙 안 휘는 원목/스틸 고르기',
    altName: '알루미늄·고무나무 원목 800mm 모니터 받침대',
    altSearchKeyword: '원목 모니터 받침대 800'
  },
  {
    id: 'homebar-island-table',
    brand: 'HANSSEM / 오늘의집',
    name: '수납형 홈바 아일랜드 식탁 1200',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '15~32만 원대',
    chips: ['조리대+식탁+렌지대 3in1', '원룸 부피 주의', '방수 상판 필수'],
    oneLiner: '주방 조리공간이 손바닥만 한 원룸에서 밥솥·전자레인지·도마 작업·식사를 한 번에 해결하지만 방 폭 실측 필수.',
    specs: { dust: 2, deposit: 2, trouble: 3 },
    pros: [
      '하부에 전자레인지·밥솥 슬라이딩 칸과 식료품 도어 수납이 있어 주방이 완전히 정리됨',
      '상판 위에서 재료 손질과 홈카페·식사까지 해결 가능'
    ],
    cautions: [
      '깊이 55~75cm, 길이 120cm로 덩치가 커서 6평 이하 원룸에선 출입 동선을 막을 수 있으며 셀프 조립 시 반나절 소요'
    ],
    checks: [
      '필수 체크: 슬라이딩 레일 밥솥 칸 유무 + 상판 생활방수 LPM 마감 여부',
      '시공: 무게가 크므로 가급적 기사 방문 조립 또는 부분 완제품 선택'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['sliding-rice-rack', 'door-hook-foodbin'],
    goodLine: '좁은 자취방 주방에 조리대·렌지대·홈바 식탁을 한 번에 추가',
    checkLine: '깊이 60cm+ 덩치 크므로 동선 60cm 남는지 먼저 재고 기사 조립 권장',
    altName: '기사설치 LPM 방수 홈바 아일랜드 1000~1200',
    altSearchKeyword: '수납형 홈바 아일랜드 식탁 1200'
  },
  {
    id: 'sliding-rice-rack',
    brand: 'LIVING',
    name: '슬라이딩 밥솥 · 전자레인지대 (LPM 방수)',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '7~14만 원대',
    chips: ['밥솥 증기 탈출 레일', '방수 LPM 상판', '콤팩트 폭 60cm'],
    oneLiner: '좁은 폭(60cm)으로 틈새에 들어가면서 밥할 때만 슬라이딩 선반을 앞으로 뽑아 상판 부풀어 오름을 막아주는 정석템.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '하단 슬라이딩 트레이를 앞으로 당겨 취사하면 뜨거운 밥솥 김이 윗판에 직접 닿지 않아 시트지 들뜸 방지',
      '전자레인지·에어프라이어·전기포트까지 수직 3~4단으로 모아 깔끔함'
    ],
    pairTips: [
      '뒤판이 뚫려 있거나 배선 홀이 있는 제품을 골라야 두꺼운 가전 콘센트 플러그가 벽에 안 걸림'
    ],
    checks: [
      '필수 스펙: 상단 판 두께 18T 이상 + 방수 LPM/스틸 + 슬라이딩 레일 스토퍼 유무',
      '전기 안전: 고용량 가전(밥솥+렌지) 동시 사용 시 4000W 고용량 멀티탭 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['homebar-island-table', 'ss304-under-sink-rack'],
    goodLine: '폭 60cm 틈새에 밥솥·렌지·포트를 안전하게 모으는 슬라이딩 렌지대',
    checkLine: '저가 PVC 시트지 말고 LPM 방수+스틸 프레임 모델인지 확인',
    altName: '스틸프레임 LPM 4단 슬라이딩 렌지대 600',
    altSearchKeyword: '스틸 LPM 슬라이딩 렌지대 600'
  },
  {
    id: 'door-hook-foodbin',
    brand: 'LIVING',
    name: '싱크대 도어형 · 푸시락 밀폐 음식물쓰레기통 3L',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['날파리·악취 차단', '1인 2~3L 적정', '실리콘 패킹 세척'],
    oneLiner: '싱크대 문 안쪽이나 상판에 걸어두는 소형 밀폐통으로 여름철 원룸 날파리·음식물 악취를 막는 가성비 필수템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '혼자 살 때 5L 이상 큰 통은 꽉 채우기 전 곰팡이가 피지만 2~3L는 2~3일마다 비우기 딱 적당한 용량',
      '실리콘 패킹 뚜껑이 달려 상온에서도 냄새가 새지 않고 설거지 시 바로 버리기 편함'
    ],
    pairTips: [
      '도어 걸이형은 싱크대 문 상단 두께(보통 2cm 이내)와 고리 접촉부 스크래치 방지 실리콘 패드가 있는지 확인하세요'
    ],
    checks: [
      '용량: 1인가구 기준 2.5~3L 추천 (여름엔 냉동실 보관용 실리콘 지퍼백과 병행)',
      '관리: 내통과 뚜껑 실리콘 패킹 분리 세척 가능한지 체크'
    ],
    tones: ['white-minimal', 'butter-pastel', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['pedal-stainless-bin', 'ss304-under-sink-rack'],
    goodLine: '2~3L 딱 맞는 크기와 패킹 뚜껑으로 원룸 날파리·악취 완벽 차단',
    checkLine: '싱크대 문 두께 확인 후 걸이 고리 실리콘 패드 있나 보기',
    altName: '분리형 내통 도어걸이 밀폐 음식물쓰레기통 3L',
    altSearchKeyword: '밀폐 음식물쓰레기통 도어형 3L'
  },
  {
    id: 'mesh-3tier-trolley',
    brand: 'MARKETB / LIVING',
    name: '슬림 철제 메쉬 3단 주방·욕실 트롤리',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '2~4만 원대',
    chips: ['틈새 18~30cm 이동', '청소 시 밀어 이동', '망 틈새 이너매트 필요'],
    oneLiner: '냉장고 옆이나 세면대 옆 20cm 틈새를 살리기 좋지만 저가형은 바퀴 뻑뻑함·망 틈새 작은 병 넘어짐이 있음.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '바퀴가 달려 바닥 물걸레질할 때 통째로 밀고 닦을 수 있어 고정 선반보다 위생적',
      '원룸에선 간식·양념·세탁세제·화장품까지 구역별로 옮겨 다니며 쓰기 좋음'
    ],
    cautions: [
      '플라스틱 기둥+얇은 철망 저가형은 무거운 1.5L 생수·세제를 많이 올리면 기우뚱하고, 작은 양념통은 메쉬 망 사이에 빠짐'
    ],
    checks: [
      '보완 팁: 라스크호그처럼 전체 스틸 프레임 모델 또는 얇은 PP 이너매트 깔고 사용',
      '크기: 틈새용이라면 바퀴 폭 포함한 전체 폭(예: 18cm/22cm) 실측 필수'
    ],
    tones: ['white-minimal', 'butter-pastel', 'sage-terracotta', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['ikea-raskog', 'ss304-under-sink-rack'],
    goodLine: '냉장고 옆 죽은 틈새를 움직이는 수납장으로 살리는 3단 카트',
    checkLine: '바퀴 포함 실제 너비 실측하고 무거운 물건은 맨 아래 칸에 적재',
    altName: '올스틸 분체도장 슬림 틈새 트롤리 3단',
    altSearchKeyword: '스틸 틈새 트롤리 3단 바퀴'
  },
  {
    id: 'cafe-machine-shelf',
    brand: 'LIVING',
    name: '홈카페 커피머신 · 캡슐 서랍 선반',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '2~5만 원대',
    chips: ['캡슐·티백 숨김 수납', '상부 머신 거치', '공간 절약'],
    oneLiner: '네스프레소 등 커피머신 바로 아래에 깔아 캡슐·티백·시럽을 서랍에 숨기면 좁은 테이블도 깔끔한 카페 존이 됨.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '원래 머신이 차지하던 바닥 면적 그대로 아래층 수납 서랍만 추가돼 공간을 1cm도 더 안 씀',
      '철제·우드 상판 제품이 많아 방 톤에 맞춰 홈카페 존 완성도가 확 올라감'
    ],
    pairTips: [
      '물통 채울 때 머신 높이가 위로 올라가므로 상부장 바로 아래에 둘 땐 윗공간 15cm 이상 여유 확인하세요'
    ],
    checks: [
      '호환: 내 캡슐(오리지널 vs 버츄오 vs 돌체구스토) 칸 크기 호환 확인',
      '진동: 머신 추출 시 덜그럭 소리 막기 위해 하단 논슬립 고무패드 필수'
    ],
    tones: ['white-minimal', 'walnut-vintage', 'steel-modern', 'oak-natural'],
    styles: ['깔끔 미니멀', '감성 빈티지', '모던·스틸'],
    pairIds: ['walnut-round-cafe-table', 'sliding-rice-rack'],
    goodLine: '머신 놓던 자리 그대로 아래에 캡슐·티백 서랍을 숨기는 정리함',
    checkLine: '오리지널/버츄오 캡슐 규격 호환과 상단 물통 빼는 높이 확인',
    altName: '스틸·우드 커피캡슐 수납 서랍 선반',
    altSearchKeyword: '커피머신 캡슐 수납 서랍 선반'
  },
  {
    id: 'ikea-variera-organizer',
    brand: 'IKEA',
    name: '이케아 바리에라(VARIERA) 주방 2단 선반·수납통',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '5천~1만 원대',
    chips: ['상부장 접시 분리', '1만 원 미만 가성비', '물세척 가능'],
    oneLiner: '자취방 주방 상부장이나 하부장 높이가 남아돌 때 그릇·컵을 2층으로 쌓아 공간 효율을 2배 늘리는 국민 정리템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '겹쳐 쌓으면 아래 접시 꺼낼 때마다 힘들던 그릇들을 위아래 층으로 나눠 한 번에 꺼내기 쉬움',
      '분체도장 스틸 선반과 둥근 PP 박스는 오염 시 통째로 물세척 가능'
    ],
    pairTips: [
      '크기가 큰 버전(32×28cm)과 작은 버전(32×13cm)을 상부장 깊이에 맞춰 2개 조합하면 공간 낭비가 없음'
    ],
    checks: [
      '실측: 상부장 내경 가로·깊이 측정 후 대/소 조합',
      '조립: 나사 4개만 조이면 1분 컷 완성'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['ss304-under-sink-rack', 'stainless-dish-rack'],
    goodLine: '만 원 안팎으로 주방 상·하부장 수납량을 2배로 늘리는 필수 선반',
    checkLine: '상부장 깊이(보통 30cm 내외) 재고 대·소 조합해 구매하기',
    altName: '이케아 바리에라 선반인서트 대+소 세트',
    altSearchKeyword: '이케아 바리에라 선반인서트'
  },
  {
    id: 'silicone-drying-mat',
    brand: 'LIVING',
    name: '실리콘 물빠짐 배수 식기 건조 매트',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '1만 원대',
    chips: ['원룸 협소 싱크대 최적', '말아서 보관', '열탕·식세기 소독'],
    oneLiner: '거대한 식기건조대를 놓을 자리조차 없는 1인 원룸 주방에서 설거지할 때만 펼쳐 쓰고 말아 치우는 대안.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '배수구 쪽 경사형 립(날개)이 달린 제품은 물이 싱크대로 자연스럽게 흘러 물고임·물곰팡이 걱정이 적음',
      '사용 후 돌돌 말아 세워두면 조리 공간이 온전히 살아남'
    ],
    pairTips: [
      '100% 백금 실리콘 제품을 골라야 끓는 물 소독이나 식기세척기 세척 시 냄새·변형 없이 위생적으로 씀'
    ],
    checks: [
      '디자인: 싱크볼 쪽으로 물이 빠지는 경사 배수 립 구조 선택',
      '관리: 주 1회 베이킹소다·끓는 물 소독으로 물때 완벽 제거'
    ],
    tones: ['white-minimal', 'oak-natural', 'sage-terracotta', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['stainless-dish-rack', 'door-hook-foodbin'],
    goodLine: '건조대 놓을 자리 없는 원룸 싱크대를 넓게 쓰는 배수형 실리콘 매트',
    checkLine: '싱크볼 쪽으로 물이 흐르는 배수 날개형 + 열탕 가능한 국내산 실리콘 추천',
    altName: '배수구 물빠짐 실리콘 식기건조매트',
    altSearchKeyword: '실리콘 물빠짐 식기건조매트'
  },
  {
    id: 'expandable-dish-rack',
    brand: 'LIVING',
    name: '싱크볼 거치형 스텐 확장 식기건조대',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '2~5만 원대',
    chips: ['싱크볼 위 공간 활용', '바스켓 길이 실측 필수', '수전 간섭 주의'],
    oneLiner: '싱크볼 위 허공에 걸쳐 조리대를 아끼는 똑똑한 아이템이지만 내 싱크볼 가로 폭과 수도꼭지 높이 안 재면 설치 불가.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '그릇에서 떨어지는 물이 바로 싱크볼로 빠지므로 물받이 판을 따로 닦을 필요가 없음',
      '바닥 면적을 0cm 차지해 좁은 주방 조리 공간을 그대로 보존'
    ],
    cautions: [
      '싱크볼 폭을 벗어나는 조절 길이 한계나 벽/수도꼭지(수전) 위치에 걸려 얹히지 않는 경우가 잦음'
    ],
    checks: [
      '필수 측정: 싱크볼 내경/외경 가로 길이(cm) + 뒤쪽 수전 돌출 길이 확인',
      '소재: 물이 계속 닿으므로 꼭 SUS304 스테인리스 확인'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['stainless-dish-rack', 'silicone-drying-mat'],
    goodLine: '물받이 청소 없이 싱크볼 위 허공에 그릇을 말리는 공간 절약형 건조대',
    checkLine: '구매 전 싱크볼 가로 길이와 수전(수도꼭지) 간섭 여부 꼭 측정하기',
    altName: '304 스텐 길이조절 싱크볼 식기건조대',
    altSearchKeyword: '싱크볼 거치 스텐304 식기건조대'
  },
  {
    id: 'magnetic-fridge-rack',
    brand: 'LIVING',
    name: '냉장고 옆면 자석 마그네틱 키친타올·양념랙',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '1~3만 원대',
    chips: ['무타공 1초 부착', '원상복구 100%', '초강력 자석 체크'],
    oneLiner: '못질이나 테이프 없이 냉장고 옆면에 딱 붙여 키친타올·랩·자주 쓰는 양념을 공중 수납하는 자취 필수품.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '벽면·타공 걱정 0%로 1초 만에 붙였다가 이사할 때 그대로 떼어 가져갈 수 있음',
      '싱크대 위 조리 공간에 굴러다니던 키친타올·호일·가위가 깔끔히 정리됨'
    ],
    pairTips: [
      '최근 냉장고 중 강화유리(글라스) 도어 전면은 자석이 안 붙지만 옆면 철판에는 대부분 붙으니 구매 전 냉장고 옆면에 일반 자석부터 대보세요'
    ],
    checks: [
      '사전 체크: 내 냉장고 옆면이 자석 붙는 철판인지 먼저 테스트',
      '하중: 고무 자석판 넓은 제품(2~4kg 하중)을 골라야 키친타올 뜯을 때 안 밀림'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural'],
    styles: ['깔끔 미니멀', '모던·스틸', '포근 내추럴'],
    pairIds: ['door-hook-foodbin', 'ss304-under-sink-rack'],
    goodLine: '못질·테이프 없이 냉장고 옆면에 붙이는 원상복구 100% 공중 수납',
    checkLine: '내 냉장고 옆면에 자석 붙는지 먼저 확인하고 하중 3kg+ 통자석 모델 구매',
    altName: '고하중 분체도장 마그네틱 냉장고 선반',
    altSearchKeyword: '냉장고 옆면 자석 선반 키친타올'
  },
  {
    id: 'airfryer-heat-rack',
    brand: 'GENERIC',
    name: '저가 조립식 플라스틱/얇은 철선 에어프라이어 랙',
    category: '식탁·주방·생활',
    verdict: 'NOPE',
    priceTier: '1만 원대',
    chips: ['고온 열기 변형', '진동 흔들림', '코팅 벗겨짐'],
    oneLiner: '에어프라이어·오븐 작동 시 나오는 고열과 진동을 버티지 못해 플라스틱 부품이 뒤틀리거나 윗판이 처짐.',
    specs: { dust: 2, deposit: 1, trouble: 5 },
    checks: [
      '열기 주의: 에어프라이어·토스터 상단/후면 배기구 고열에 저가 코팅·플라스틱 부품 손상',
      '안정성: 얇은 와이어 선반은 무거운 바스켓 꺼낼 때마다 선반째 끌려 나와 위험'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['sliding-rice-rack', 'homebar-island-table'],
    goodLine: '1만 원대 저렴한 2단 거치 가격',
    checkLine: '고온 열기와 바스켓 당기는 힘에 흔들림·변형이 심함',
    altName: '두꺼운 스틸 프레임 LPM 전자레인지·에어프라이어 선반',
    altSearchKeyword: '튼튼한 스틸 전자레인지 선반 LPM'
  },
  {
    id: 'foldable-round-dining',
    brand: 'DECO / WOOD',
    name: '원목 반접이식 버터플라이 식탁 900',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '11~19만 원대',
    chips: ['원형 ↔ 반달 벽밀착', '원목 내구성', '손님 초대 확장'],
    oneLiner: '평소엔 한쪽 날개를 접어 벽에 붙인 반달 테이블로 쓰다가 손님이 오면 900mm 둥근 식탁으로 펴는 원룸 맞춤 설계.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '반원 상태로 벽에 바짝 붙이면 방 통로가 넓게 남고, 동그란 모서리 덕분에 지나다니며 부딪힐 일이 없음',
      '고무나무·애쉬 원목 모델이 많아 오크·내추럴·빈티지 톤과 잘 어울림'
    ],
    pairTips: [
      '접히는 경첩 아래 받침 다리가 고정되는 잠금 걸쇠가 튼튼한지 확인하면 기대었을 때도 안 접힘'
    ],
    checks: [
      '강점: 벽 밀착 반달 형태(1인)와 원형(2~3인)을 자유롭게 전환',
      '관리: 원목 제품은 뜨거운 냄비 받침 필수'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'white-minimal', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지', '깔끔 미니멀'],
    pairIds: ['walnut-round-cafe-table', 'fabric-cafe-chair'],
    goodLine: '평소엔 벽에 붙이는 반달 식탁, 손님 올 땐 둥근 식탁으로 변신',
    checkLine: '날개 지탱 잠금장치 튼튼한 원목·LPM 방수 마감 모델 선택',
    altName: '고무나무 원목 반타원 접이식 버터플라이 테이블',
    altSearchKeyword: '반타원 접이식 원목 식탁'
  },

  // ==================== 10. Batch B: 조명·거울 · 무타공·욕실 확장 (21종) ====================
  {
    id: 'ikea-simrishamn',
    brand: 'IKEA',
    name: '이케아 심리스함(SIMRISHAMN) 크롬 유리 스탠드',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '6~18만 원대',
    chips: ['크롬+오팔유리 감성', 'E14 전구 별매', '생각보다 큰 부피'],
    oneLiner: '크롬 파이프와 동글한 유리 볼 조합으로 모던 스틸 방 완성도가 높지만 E14 규격 전구와 생각보다 큰 높이·눈부심 주의.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '반짝이는 크롬 프레임과 우유빛 유리 구체가 꺼져 있을 때도 오브제 같은 존재감을 발휘',
      '장스탠드 모델은 광량이 풍부해 방 전체 서브 메인등 역할까지 가능'
    ],
    cautions: [
      '동네 마트에 잘 없는 E14 꼬마전구 소켓을 쓰며, 유리 갓 바로 옆에 앉으면 전구 빛이 다소 눈부실 수 있음'
    ],
    checks: [
      '규격 체크: 전구 별매(E14 소켓)이므로 이케아/온라인에서 전구색 LED 함께 주문',
      '치수: 사진보다 볼 지름과 전체 높이가 크므로 협탁 위 여유 공간 실측 필수'
    ],
    tones: ['steel-modern', 'white-minimal', 'butter-pastel'],
    styles: ['모던·스틸', '컬러 포인트'],
    pairIds: ['midcentury-module-shelf', 'rareraw-system'],
    goodLine: '실물 존재감이 압도적인 크롬 메탈 + 오팔 유리 오브제 조명',
    checkLine: 'E14 소켓 전구 별도 구매 + 침대 바로 옆 눈부심 거리 두기',
    altName: '이케아 심리스함 테이블 스탠드 + E14 2700K 전구',
    altSearchKeyword: '이케아 심리스함 스탠드 조명'
  },
  {
    id: 'ikea-tarnaby',
    brand: 'IKEA',
    name: '이케아 테르나뷔(TÄRNABY) 디밍 테이블 램프',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '3만 원대',
    chips: ['밝기 조절 다이얼', '빈티지 램프 감성', '전구 1개 E14'],
    oneLiner: '전통 등유 램프 디자인에 밝기 조절(디머) 스위치가 달려 잠들기 전 최소 광량으로 낮춰 쓰기 완벽한 감성 무드등.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '본체 옆 노브를 돌려 독서용 밝기부터 은은한 취침 수면등까지 자유롭게 조광 가능',
      '유리 갓 안으로 보이는 필라멘트 LED 전구가 월넛·오크·세이지 방 무드를 확 살려줌'
    ],
    pairTips: [
      '디밍 기능이 있는 조명이라 일반 전구가 아닌 반드시 "밝기조절용(Dimmable) E14 LED 전구"를 끼워야 깜빡임 없이 부드럽게 작동함'
    ],
    checks: [
      '전구 필수 체크: 일반 E14 전구 넣으면 디머에서 깜빡일 수 있으므로 디밍 지원 E14 전구 사용',
      '크기: 높이 25cm 콤팩트 사이즈라 좁은 협탁에도 딱 맞음'
    ],
    tones: ['walnut-vintage', 'oak-natural', 'sage-terracotta', 'steel-modern'],
    styles: ['감성 빈티지', '포근 내추럴'],
    pairIds: ['walnut-bedside-nightstand', 'walnut-round-cafe-table'],
    goodLine: '다이얼로 밝기 조절되는 빈티지 감성 침대 옆 무드등',
    checkLine: '깜빡임 없으려면 꼭 밝기조절용(디밍 가능) E14 전구 장착하기',
    altName: '이케아 테르나뷔 + 디밍가능 E14 필라멘트 전구',
    altSearchKeyword: '이케아 테르나뷔 테이블스탠드'
  },
  {
    id: 'ikea-tokabo',
    brand: 'IKEA',
    name: '이케아 토카보(TOKABO) 1만 원대 유리 무드등',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '1만 원 후반대',
    chips: ['1만 원대 미니 갓', '손바닥 크기', '좁은 선반 쏙'],
    oneLiner: '1만 원대 가격으로 손바닥만 한 공간을 차지해 책장 칸이나 좁은 창틀에 쏙 들어가는 버섯형 오팔 유리 램프.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '지름 15cm의 앙증맞은 크기라 빌리/칼락스 선반 칸 내부나 아주 좁은 침대 협탁에도 여유롭게 들어감',
      '오팔 유리가 빛을 둥글게 감싸 직사광 눈부심이 없음'
    ],
    pairTips: [
      '바닥 코르크/파스텔 버전에 2700K 전구색 E14 전구를 넣으면 가격 대비 감성 가성비가 최고'
    ],
    checks: [
      '전구 체크: E14 소켓 전구 별매 (따뜻한 전구색 추천)',
      '안전: 상단 유리 갓이 얹혀진 구조라 흔들리는 위치 피해서 배치'
    ],
    tones: ['white-minimal', 'butter-pastel', 'oak-natural', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '컬러 포인트', '포근 내추럴'],
    pairIds: ['ikea-kallax', 'ikea-knarrevik'],
    goodLine: '1만 원대로 책장 칸이나 좁은 틈새에 놓기 딱 좋은 미니 오팔 램프',
    checkLine: '전구(E14) 별매 확인 + 떨어지지 않는 선반 안쪽 배치 추천',
    altName: '이케아 토카보 테이블 스탠드',
    altSearchKeyword: '이케아 토카보 스탠드'
  },
  {
    id: 'ikea-lauters',
    brand: 'IKEA',
    name: '이케아 라우테르스(LAUTERS) 원목 삼각 장스탠드',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '7~10만 원대',
    chips: ['애쉬 원목 삼각다리', '높이 조절', '전선 다리 내부 숨김'],
    oneLiner: '전선을 나무 다리 속으로 숨겨 깔끔하고 패브릭 갓 덕분에 밤에 방을 가장 포근하게 채우는 우드 장스탠드.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '삼각 원목 다리 홈 안쪽으로 전선을 숨길 수 있어 플로어 스탠드 특유의 선 지저분함이 없음',
      '높이를 119~151cm 사이로 조절 가능해 소파·침대 높이에 맞춰 세팅 가능'
    ],
    pairTips: [
      '삼각 다리 반경이 약 60cm 차지하므로 4~5평 초소형 원룸보다는 소파·침대 옆 코너가 남는 6평 이상 방에 어울림'
    ],
    checks: [
      '공간 체크: 삼각 다리 지름 62cm 바닥 면적 여유 필요',
      '전구: E26 일반 규격 사용 (패브릭 갓이 빛을 잘 걸러줌)'
    ],
    tones: ['oak-natural', 'white-minimal', 'sage-terracotta', 'butter-pastel'],
    styles: ['포근 내추럴', '깔끔 미니멀', '감성 빈티지'],
    pairIds: ['ikea-klippan', 'pin-sheer-curtain'],
    goodLine: '전선까지 나무 다리에 숨기는 포근한 애쉬 원목 삼각 장스탠드',
    checkLine: '하부 삼각 다리 지름 62cm 코너 공간 남는지 먼저 재보기',
    altName: '이케아 라우테르스 플로어 스탠드 (애쉬/화이트)',
    altSearchKeyword: '이케아 라우테르스 플로어 스탠드'
  },
  {
    id: 'smart-bulb-wifi',
    brand: 'TP-LINK / PHILIPS',
    name: '스마트 Wi-Fi LED 전구 (밝기·색온도 앱 제어)',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['침대 위 스마트폰 소등', '2700K~6500K 전환', '2.4GHz 와이파이 확인'],
    oneLiner: '이케아·마켓비 스탠드에 이 전구만 끼우면 잘 때 일어나 스위치 끌 필요 없이 앱으로 색감·취침 타이머까지 조절됨.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '낮엔 집중용 주백색(4000K)으로 공부하다가 밤 10시엔 전구색(2700K) 밝기 20%로 자동 전환 가능',
      '스위치 끄러 침대 밖으로 나갈 필요 없이 폰·음성으로 바로 소등'
    ],
    pairTips: [
      '스탠드 소켓 규격(한국/이케아 큰 소켓 E26 vs 작은 소켓 E14)을 꼭 확인하고 사야 헛걸음 안 함'
    ],
    checks: [
      '와이파이 조건: 초기 연결 시 공유기 2.4GHz 대역만 지원하는 경우가 많음',
      '규격: E26 소켓인지 E14 소켓인지 스탠드 상세표 확인'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '모던·스틸', '포근 내추럴'],
    pairIds: ['ikea-lersta', 'ikea-fado'],
    goodLine: '기존 스탠드를 1만 원대 스마트 취침 예약 조명으로 업그레이드',
    checkLine: '내 스탠드 소켓 크기(E26/E14) 확인 & 2.4GHz 와이파이 페어링',
    altName: '티피링크 타포 / 필립스 위즈 E26 스마트 LED 전구',
    altSearchKeyword: '티피링크 타포 스마트 전구 E26'
  },
  {
    id: 'strap-round-mirror',
    brand: 'DECO',
    name: '스트랩 원형 벽거울 500mm (가죽/패브릭)',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '3~7만 원대',
    chips: ['화장대·현관 포인트', '무게 2.5~4kg 낙하 주의', '꼭꼬핀 한계 확인'],
    oneLiner: '동그란 거울+가죽 스트랩 조합이 감성적이지만 거울 자체가 무거워 실크벽지 일반 꼭꼬핀으론 떨어질 수 있음.',
    specs: { dust: 2, deposit: 3, trouble: 3 },
    pros: [
      '사각 거울보다 곡선 라인이 방 분위기를 부드럽게 만들고 화장대·서랍장 위에 걸면 좁은 벽이 트여 보임',
      '바닥 면적을 안 써 좁은 원룸에 공간 효율이 좋음'
    ],
    cautions: [
      '지름 500mm 이상 유리 거울은 무게가 3~4kg에 달해 꼭꼬핀 1개로 버티다 새벽에 떨어져 깨질 수 있으므로 다중 하중 핀·타공 불가 시 주의'
    ],
    checks: [
      '하중 체크: 제품 실제 무게(kg) 확인 → 2kg 이하는 대형 꼭꼬핀 2중 분산, 3kg 이상은 선반 위 기대어 사용 권장',
      '안전: 비산방지 필름 부착 여부 확인'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage', 'butter-pastel'],
    styles: ['포근 내추럴', '감성 빈티지', '깔끔 미니멀'],
    pairIds: ['daiso-kkokkopin', 'ikea-micke-desk'],
    goodLine: '곡선감으로 화장대·서랍장 위 벽을 카페처럼 만드는 원형 거울',
    checkLine: '무게 3kg 넘는 유리는 무타공 핀에 매달기 위험하므로 서랍 위 세움 권장',
    altName: '경량 알루미늄 프레임 원형 탁상/벽거울 (비산방지)',
    altSearchKeyword: '비산방지 원형 거울 500'
  },
  {
    id: 'led-touch-vanity-mirror',
    brand: 'LIVING',
    name: 'USB 충전 LED 터치 탁상 화장 거울',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '2~4만 원대',
    chips: ['그늘 없는 정면 조명', '3단 색온도 전환', '무선 C타입 충전'],
    oneLiner: '어두운 원룸 화장대·책상에서 천장 형광등 역광 때문에 얼굴에 그림자 지는 스트레스를 해결해 주는 실속템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '자연광(4500K)·전구색·주광색 3단 전환이 되어 외출 전 피부 톤·메이크업 확인이 정확함',
      '하단 받침대가 립밤·귀걸이 놓는 미니 트레이 역할을 겸하는 모델이 많아 책상 정리에 유리'
    ],
    pairTips: [
      '건전지 4개 들어가는 구형 말고 USB-C 충전 내장배터리 모델을 사야 유지비 없이 오래 씀'
    ],
    checks: [
      '전원: USB-C타입 무선 충전 지원 + 각도 90° 조절 가능 여부',
      '크기: 가로는 최소 18~20cm 이상이어야 얼굴 전체가 한눈에 들어옴'
    ],
    tones: ['white-minimal', 'butter-pastel', 'oak-natural'],
    styles: ['깔끔 미니멀', '컬러 포인트'],
    pairIds: ['ikea-micke-desk', 'stackable-acrylic-box'],
    goodLine: '역광 원룸에서도 자연광 톤으로 정확히 얼굴 비춰주는 LED 화장거울',
    checkLine: '건전지형 말고 USB-C 충전 내장배터리 · 받침대 트레이형 고르기',
    altName: 'USB-C 3색 조명 LED 탁상 거울 (트레이 받침)',
    altSearchKeyword: 'USB C타입 LED 탁상 화장거울'
  },
  {
    id: 'ikea-nissedal-mirror',
    brand: 'IKEA',
    name: '이케아 니세달(NISSEDAL) 슬림 전신거울 40×150',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '6~8만 원대',
    chips: ['슬림 프레임', '경첩 문/벽 겸용', '비산방지 보호필름'],
    oneLiner: '거추장스러운 지지대 없이 벽에 기대어 세우거나 경첩으로 열어 쓰는 슬림한 40cm 폭의 깔끔한 전신거울.',
    specs: { dust: 2, deposit: 2, trouble: 2 },
    pros: [
      '군더더기 없는 얇은 베젤(화이트·블랙·월넛 등)이라 방이 넓어 보이고 어느 무드에도 자연스러움',
      '뒷면 비산방지 안전 필름 처리 및 바닥 고정/벽 기대기 모두 깔끔함'
    ],
    pairTips: [
      '원룸에서 벽에 못 박지 않고 세워둘 땐 바닥에 얇은 논슬립 실리콘 패드를 깔아 미끄러짐을 막으세요'
    ],
    checks: [
      '크기: 폭 40cm라 좁은 벽 틈새에도 쏙 들어가며 전신 확인 충분',
      '안전: 타공 없이 세울 땐 하단 미끄럼 방지 패드 추가 필수'
    ],
    tones: ['white-minimal', 'steel-modern', 'walnut-vintage', 'oak-natural'],
    styles: ['깔끔 미니멀', '모던·스틸', '감성 빈티지'],
    pairIds: ['door-hook-mirror', 'ikea-mulig'],
    goodLine: '군더더기 없는 얇은 베젤과 40cm 슬림 폭의 정석 전신거울',
    checkLine: '원룸 무타공 바닥 세움 시 거울 하단 논슬립 패드 붙이면 밀림 방지',
    altName: '이케아 니세달 40×150 화이트/월넛/블랙',
    altSearchKeyword: '이케아 니세달 거울 40 150'
  },
  {
    id: 'acrylic-wave-mirror',
    brand: 'GENERIC',
    name: '저가 아크릴 웨이브 · 구름 전신/벽거울',
    category: '조명·거울',
    verdict: 'NOPE',
    priceTier: '1~3만 원대',
    chips: ['거울 상 왜곡(울렁거림)', '기스 잘 남', '양면테이프 벽 손상'],
    oneLiner: '유리가 아닌 얇은 아크릴 재질이라 두 걸음만 뒤로 물러서도 얼굴과 몸이 울렁울렁 찌그러져 실용성 제로.',
    specs: { dust: 2, deposit: 3, trouble: 5 },
    checks: [
      '왜곡: 1~2mm 아크릴 거울은 벽면 굴곡을 그대로 따라 휘어져 거울 구실을 못함',
      '스크래치: 휴지로 닦아도 잔기스가 금방 생겨 뿌옇게 변함',
      '벽지 손상: 동봉 양면 폼테이프로 붙이면 퇴실 시 도배지 찢어짐'
    ],
    tones: ['butter-pastel', 'white-minimal'],
    styles: ['컬러 포인트'],
    pairIds: ['full-stand-mirror', 'door-hook-mirror'],
    goodLine: '깨지지 않고 가벼운 1만 원대 사진 소품 가격',
    checkLine: '반사가 울렁거려 실사용 불가 + 양면테이프 벽지 훼손 위험',
    altName: '진짜 유리 비산방지 필름 아치형 전신거울 (3mm 이상)',
    altSearchKeyword: '유리 비산방지 아치형 전신거울'
  },
  {
    id: 'paper-hanji-lamp',
    brand: 'DECO / PAPER',
    name: '아카리 스타일 한지 · 라이스페이퍼 단/장스탠드',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '3~7만 원대',
    chips: ['빛 확산 최고 부드러움', '종이 찢김·습기 주의', '먼지 털기 조심'],
    oneLiner: '전구 빛을 한지가 구름처럼 부드럽게 퍼뜨려 인테리어 잡지 분위기를 내지만 습한 방·반려동물엔 찢김 주의.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '전구 직사광을 가장 포근하고 균일하게 분산시켜 좁은 방을 아늑한 갤러리 무드로 바꿔줌',
      '무게가 아주 가벼워 택배 배송·이사 시 접어서 부피 없이 가져갈 수 있음'
    ],
    cautions: [
      '얇은 한지·쌀종이 갓은 모서리에 스치면 찢어지거나 장마철 습기를 먹어 누렇게 변색될 수 있으며 물걸레질 불가'
    ],
    checks: [
      '조립: 와이어 지지대 끼울 때 종이 안 찢어지게 조심해 천천히 펼칠 것',
      '전구: 발열 없는 LED 전구(2700K, 5~8W)만 사용 필수 (백열등 열기 변색 위험)'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지', '깔끔 미니멀'],
    pairIds: ['walnut-bedside-nightstand', 'low-slatted-pallet'],
    goodLine: '빛을 가장 부드럽고 포근하게 퍼뜨려 방 전체 분위기를 180도 바꿈',
    checkLine: '저발열 LED 전구 필수 + 물기/반려동물/날카로운 모서리 스침 주의',
    altName: '이케아 비드야(VIDJA) / 패브릭 갓 스탠드 (내구성 대체)',
    altSearchKeyword: '한지 라이스페이퍼 단스탠드 조명'
  },
  {
    id: 'filter-shower-head',
    brand: 'LIVING',
    name: '원룸 녹물 · 수압상승 필터 샤워기 헤드',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '1~3만 원대',
    chips: ['노후 배관 녹물 차단', '약한 수압 보강', '리필 필터 유지비'],
    oneLiner: '오래된 원룸 빌라의 녹물·잔류염소 걱정을 눈으로 확인하며 거르고 수압까지 시원하게 높여주는 입주 1순위 필수템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '1분 만에 돌려서 무타공 교체 가능하고 퇴실 시 원래 샤워기 헤드만 다시 껴두면 원상복구 완료',
      '투명 손잡이 내부 세디먼트 필터 색 변화로 우리 집 배관 상태를 바로 확인 가능'
    ],
    pairTips: [
      '너무 무거운 헤드는 기존 벽걸이 거치대에서 고개가 아래로 꺾이므로 150~200g대 가벼운 제품으로 고르세요'
    ],
    checks: [
      '체크: 기존 원룸 샤워기 헤드는 버리지 말고 세면대 하부장 안쪽에 비닐에 싸서 보관 (퇴실 시 원복용)',
      '교체 주기: 물 색에 따라 1~2개월마다 세디먼트 필터 교체'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['soft-diatomite-mat', 'no-drill-toilet-seat'],
    goodLine: '구옥 원룸 녹물·약한 수압 해결 + 퇴실 시 원래 헤드로 1분 원복',
    checkLine: '가벼운 헤드 고르고 원래 있던 집주인 샤워기 헤드는 꼭 보관해 두기',
    altName: '초경량 수압상승 비타민·세디먼트 필터 샤워기 + 리필',
    altSearchKeyword: '수압상승 녹물 필터 샤워기 헤드'
  },
  {
    id: 'no-drill-toilet-seat',
    brand: 'DAELIM / LIVING',
    name: '무타공 셀프 교체 소프트 변기커버',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '1~3만 원대',
    chips: ['공구 없이 5분 교체', '이전 사용자 흔적 리셋', 'O형·U형 규격 필수'],
    oneLiner: '전 세입자가 쓰던 낡고 변색된 변기커버를 공구 없이 5분 만에 새것으로 갈아 위생을 챙기는 자취 입주 꿀템.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '하부 플라스틱 볼트/너트를 손으로 돌려 푸는 방식이라 드라이버 없이 5분 내 교체 가능',
      '소프트 클로징(천천히 닫힘) 댐퍼 모델은 밤에 뚜껑 쾅 닫히는 층간·욕실 소음까지 막아줌'
    ],
    pairTips: [
      '쿠션형 비닐 커버는 이음새가 터져 물이 스며들 수 있으므로 위생 관리가 편한 단단한 PP/ABS 방수 소프트닫힘형 추천'
    ],
    checks: [
      '필수 측정: 변기 앞모양(둥근 O형 / 뾰족 V형 / U형) + 볼트 구멍 간격(보통 13~17cm) + 길이 실측',
      '원복: 오래된 기존 커버 사진 찍어두거나 세입자 협의 후 교체'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['filter-shower-head', 'silicone-toilet-brush'],
    goodLine: '공구 없이 5분 만에 새 욕실처럼 위생 리셋 + 조용한 소프트 닫힘',
    checkLine: '변기 모양(O/U형)과 볼트 간격 안 재면 100% 반품되니 줄자로 꼭 재기',
    altName: '소프트클로징 원터치 분리세척 변기커버 (PP)',
    altSearchKeyword: '소프트클로징 변기커버 원터치'
  },
  {
    id: 'door-towel-bar',
    brand: 'LIVING',
    name: '문걸이형 스테인리스 욕실 수건걸이',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '1만 원대',
    chips: ['습기에 절대 안 떨어짐', '타일 훼손 제로', '문 두께 2~4.5cm 확인'],
    oneLiner: '흡착·테이프 수건걸이가 습기에 떨어지는 걸 원천 차단하고 욕실 문이나 싱크대 문에 톡 걸어 쓰는 100% 무타공 걸이.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '접착제나 타공 없이 문 상단에 걸기만 하면 돼 무거운 젖은 바스타월 2장 걸어도 추락 위험 제로',
      '설치·철거가 1초라 이사할 때도 그대로 챙겨 가면 됨'
    ],
    pairTips: [
      '걸이 안쪽에 EVA 폼/실리콘 패드가 붙어있는지 봐야 문틀 기스를 막고 덜그럭 소리가 안 남'
    ],
    checks: [
      '실측 체크: 걸려는 문 상단 두께(싱크대 문 2cm vs 방문 3.5~4.5cm) 및 문 닫힐 때 위쪽 틈새 2mm 확인',
      '소재: 습한 욕실엔 SUS304 스테인리스 추천'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ss304-tension-bath-rod', 'door-hook-mirror'],
    goodLine: '타일 접착 추락 없이 젖은 수건 여러 장 버티는 무타공 문걸이',
    checkLine: '싱크대 문용(2cm) vs 욕실 방문용(4cm) 걸이 폭 꼭 구분해 주문',
    altName: '스텐304 문걸이형 2단 수건걸이 (기스방지 패드)',
    altSearchKeyword: '문걸이 스텐 수건걸이 무타공'
  },
  {
    id: 'gel-sticky-towel-bar',
    brand: 'GENERIC',
    name: '매직테이프 · 겔 패드 접착식 수건·휴지걸이',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '5천~1.5만 원대',
    chips: ['유광 타일 건조 부착 필수', '무광·줄눈 위 추락', '드라이기 가열 제거'],
    oneLiner: '매끈한 유광 타일에 유분기 닦고 24시간 말려 붙이면 튼튼하지만 대충 붙이거나 줄눈에 걸치면 밤새 떨어짐.',
    specs: { dust: 1, deposit: 2, trouble: 3 },
    pros: [
      '원하는 위치·높이(세면대 옆 손 닿는 자리)에 못질 없이 정확히 배치 가능',
      '수건뿐 아니라 드라이기 거치대·칫솔꽂이 등 다양한 파츠 호환'
    ],
    cautions: [
      '유광 타일이 아닌 거친 돌·무광 타일이나 타일 사이 시멘트 줄눈에 걸치면 공기 유입으로 탈락하며, 퇴실 시 뗄 땐 드라이기 열을 가해야 끈적이 안 남음'
    ],
    checks: [
      '부착 규칙: 알코올/물티슈 탈지 → 물기 완전 건조 → 부착 후 24시간 뒤 물건 거치',
      '주의: 벽지엔 절대 부착 금지 (타일·유리·매끈한 가구 옆면 전용)'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ss304-tension-bath-rod', 'door-towel-bar'],
    goodLine: '원하는 타일 위치에 못질 없이 붙이는 심플한 욕실 정리',
    checkLine: '반드시 줄눈 피한 매끈한 타일 위·완전 건조 후 24시간 뒤 사용하기',
    altName: 'SUS304 무타공 접착 수건걸이 (예비 매직패드 포함)',
    altSearchKeyword: '무타공 접착 스텐304 수건걸이'
  },
  {
    id: 'foldable-laundry-basket',
    brand: 'LIVING',
    name: '슬림 폴딩 메쉬 · 방수 패브릭 빨래바구니',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['세탁기 옆 틈새 맞춤', '통풍으로 냄새 방지', '분리 운반 가능'],
    oneLiner: '딱딱한 대형 플라스틱 바구니 대신 세탁기·변기 옆 20cm 틈새에 들어가고 빨래 없는 날엔 접어 치우는 자취 필수품.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '통풍되는 메쉬·방수 옥스포드 소재라 젖은 수건·운동복 넣어둬도 쉰내·곰팡이가 덜 피움',
      '폭 18~22cm 슬림형은 작은 원룸 욕실·베란다 틈새 동선을 방해하지 않음'
    ],
    pairTips: [
      '어깨끈 또는 튼튼한 손잡이가 달려 있으면 코인세탁방 갈 때도 그대로 들고 나가기 좋음'
    ],
    checks: [
      '크기: 세탁기 옆이나 화장실 문 뒤 남는 폭(보통 20cm 전후) 실측 후 선택',
      '구조: 바닥 지지대 와이어가 있어 빈 상태에서도 자립되는 모델 추천'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['soft-diatomite-mat', 'mesh-3tier-trolley'],
    goodLine: '20cm 좁은 틈새에 쏙 들어가고 통풍돼 빨래 쉰내 막아주는 바구니',
    checkLine: '흐물거리지 않게 상단·바닥 프레임 자립형 + 손잡이 튼튼한지 보기',
    altName: '틈새 슬림 자립형 폴딩 메쉬 빨래바구니 20cm',
    altSearchKeyword: '슬림 틈새 폴딩 빨래바구니'
  },
  {
    id: 'no-drill-door-stopper',
    brand: 'DAISO / LIVING',
    name: '무타공 자석 · 실리콘 현관문 도어스토퍼',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '3천~1.5만 원대',
    chips: ['환기 시 문 쾅 방지', '택배·분리수거 편리', '발로 톡 고정'],
    oneLiner: '창문 열고 맞통풍 환기할 때 현관문이 바람에 쾅 닫히는 걸 막아주고 분리수거 나갔다 문 잠기는 대참사를 예방.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '양손에 분리수거·배달음식 들었을 때 발로 톡 눌러 문을 열어둘 수 있어 자취 생활 만족도 급상승',
      '철제 현관문에 붙이는 강력 자석형이나 바닥 끼움 실리콘형 모두 구멍 0개'
    ],
    pairTips: [
      '자석형 도어스토퍼는 우리 집 현관문 아랫단이 철판인지(알루미늄·우드 시트 내부 철판 여부) 자석부터 붙여보고 주문하세요'
    ],
    checks: [
      '타입: 현관문 틈새 높이(1~3cm)에 맞는 쐐기형 실리콘 vs 발페달 자석형 중 선택',
      '주의: 자석형은 자석 약하면 문 열 때마다 흘러내리니 3M+네오디뮴 자석 이중 타입 권장'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['door-hook-mirror', 'magnetic-fridge-rack'],
    goodLine: '환기할 때 현관문 쾅 닫힘·자동 잠김 사고를 막는 1만 원 이하 꿀템',
    checkLine: '문 바닥과 현관 바닥 높이 차이를 재고 자석/실리콘형 고르기',
    altName: '자석 부착형 무타공 발페달 현관 도어스토퍼',
    altSearchKeyword: '무타공 자석 현관 도어스토퍼'
  },
  {
    id: 'silicone-toilet-brush',
    brand: 'LIVING',
    name: '물 안 고이는 TPR 실리콘 변기솔 (벽걸이·자립)',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '5천~1.5만 원대',
    chips: ['털 빠짐·세균 0%', '통풍 받침대', '납작 헤드 구석 청소'],
    oneLiner: '기존 나일론 모 변기솔 안에 찌꺼기가 끼고 바닥에 물이 고여 냄새나던 단점을 없앤 깔끔한 실리콘 브러시.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '납작하고 유연한 실리콘 헤드라 변기 안쪽 턱(물 나오는 틈)까지 구부러져 들어가고 머리카락이 솔에 안 감김',
      '하단 통풍 구멍이 뚫린 케이스라 물기가 금방 말라 세균·악취가 적음'
    ],
    pairTips: [
      '변기 뒤쪽 벽 타일에 무타공 패드로 띄워 거치하면 욕실 바닥 물청소할 때 솔통을 매번 들지 않아도 됨'
    ],
    checks: [
      '디자인: 하부 물빠짐 이중 받침대 분리 세척 가능 여부 확인',
      '주의: 물 얼룩만 가볍게 씻기는 용도이며 심한 묵은 때는 락스/거품세정제 병행 필요'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['no-drill-toilet-seat', 'soft-diatomite-mat'],
    goodLine: '솔에 오물이 안 끼고 물기 빨리 마르는 위생적인 실리콘 변기솔',
    checkLine: '하부 통풍 받침대 분리 세척 가능한지 체크해 곰팡이 방지',
    altName: '통풍 받침대 분리형 TPR 실리콘 변기솔',
    altSearchKeyword: '통풍 실리콘 변기솔 TPR'
  },
  {
    id: 'window-draft-seal',
    brand: '3M / LIVING',
    name: '창문 틈새 우풍 차단 모헤어 · 실리콘 테이프',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '5천~1.5만 원대',
    chips: ['겨울 난방비 절감', '미세먼지·날벌레 차단', '창틀 프레임 전용'],
    oneLiner: '구옥 원룸 창문 틈으로 들어오는 찬 바람·도로 소음·여름 날벌레를 1만 원 미만으로 막아주는 월동 필수템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '창문 하단과 겹쳐지는 중간 레일 틈에 모헤어/실리콘 스트립만 붙여도 겨울철 실내 체감 온도가 2~3°C 올라감',
      '여름엔 창문 물구멍 방충망 스티커와 함께 쓰면 초파리·날벌레 유입을 크게 줄임'
    ],
    pairTips: [
      '샷시 알루미늄/PVC 프레임에 붙이므로 벽지 훼손 걱정이 없고, 젤형보다 잔여물 적게 남는 투명 실리콘/모헤어 타입이 퇴실 때 깔끔함'
    ],
    checks: [
      '실측: 창문 틈새 두께(보통 3~6mm vs 8~12mm)에 맞는 폭·두께 고르기',
      '함께 챙길 것: 창틀 하단 물구멍 방충망 스티커'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['blackout-curtain', 'pin-sheer-curtain'],
    goodLine: '구옥 원룸 우풍·벌레·소음을 1만 원 미만으로 잡는 방한 틈새 테이프',
    checkLine: '벽지 말고 샷시 틈새에만 붙이고 창틀 물구멍 방충망도 함께 막기',
    altName: '투명 실리콘 창문 문풍지 + 창틀 물구멍 방충망 스티커',
    altSearchKeyword: '투명 실리콘 문풍지 창문 틈새'
  },
  {
    id: 'drain-hair-catcher',
    brand: 'DAISO / LIVING',
    name: '실리콘 · 일회용 욕실 배수구 머리카락 거름망',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '2천~1만 원대',
    chips: ['하수구 막힘 예방', '냄새·벌레 1차 차단', '초가성비'],
    oneLiner: '배수구 막혀서 출장비 10만 원 날리는 참사와 나방파리 올라오는 문제를 2천 원대로 막는 자취생 생존템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '샤워 후 모인 머리카락을 손대지 않고 스티커형이나 실리콘 손잡이로 한 번에 떼어 버릴 수 있음',
      '세면대·욕실 배수구 물고임과 악취 트랩 역할까지 보완'
    ],
    pairTips: [
      '배수구 덮개 지름(보통 10×10cm 사각 유가 vs 원형)을 자로 재고 맞춰 사면 물 넘침 없이 딱 붙음'
    ],
    checks: [
      '규격 체크: 우리 집 바닥 배수구 가로×세로 크기 확인',
      '관리: 머리카락 방치하면 물이 역류하니 2~3일 1회 교체/비우기'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀'],
    pairIds: ['silicone-toilet-brush', 'soft-diatomite-mat'],
    goodLine: '배수구 막힘 수리비와 나방파리를 막는 자취방 1순위 소모품',
    checkLine: '배수구 유가 크기(10cm 내외) 재고 실리콘/스티커형 선택',
    altName: '실리콘 욕실 배수구 트랩 · 머리카락 거름망',
    altSearchKeyword: '실리콘 욕실 배수구 머리카락 거름망'
  },
  {
    id: 'adhesive-wallpaper-sheet',
    brand: 'GENERIC',
    name: '저가 점착식 시트지 벽지 · 접착식 바닥 데코타일',
    category: '무타공·욕실',
    verdict: 'NOPE',
    priceTier: '2~6만 원대',
    chips: ['보증금 공제 1순위', '도배지 찢김·끈적이', '원상복구 지옥'],
    oneLiner: '누런 장판·낡은 벽지 가리겠다고 전월세 방에 붙였다가 퇴실 때 본드가 안 떼어져 도배·장판비 수십만 원 청구받는 주범.',
    specs: { dust: 1, deposit: 5, trouble: 5 },
    checks: [
      '원상복구 재앙: 1년 뒤 뗄 때 기존 실크벽지·장판 표면 코팅까지 통째로 뜯겨 나감',
      '실사용: 장판 위 접착 데코타일은 바닥 난방 열기에 본드가 녹아 틈새로 끈적한 풀이 새어 나옴',
      '대안: 바닥은 비접착 조립식 데코타일이나 대형 러그, 벽면은 패브릭 포스터(꼭꼬핀) 활용'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['sisal-look-rug', 'pin-sheer-curtain'],
    goodLine: '방 전체 색감을 한 번에 가려주는 착시 효과',
    checkLine: '퇴실 시 본드 자국·벽지 찢김으로 도배·장판 원상복구비 폭탄 주의',
    altName: '비접착 깔기식 데코타일 또는 대형 사이잘룩 러그',
    altSearchKeyword: '무접착 끼움식 데코타일 원룸'
  },
  {
    id: 'tension-curtain-rod-black',
    brand: 'MARKETB / LIVING',
    name: '논슬립 굵은(32mm) 무타공 압축 커튼봉',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '1~3만 원대',
    chips: ['못질 0개 원상복구', '32mm 두꺼운 강관', '창틀 안쪽 처짐 없음'],
    oneLiner: '1만 원 미만 얇은 압축봉이 암막커튼 무게에 휘어 떨어지는 문제를 32mm 굵은 파이프와 넓은 논슬립 고무발로 잡은 제품.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '창틀 안쪽(콘크리트/우드 샷시 틀) 벽 사이에 밀어 고정하므로 벽지 손상 없이 무거운 암막커튼도 거치 가능',
      '커튼뿐 아니라 원룸 공간 분리용 파티션 가림막 커튼 설치에도 활용'
    ],
    pairTips: [
      '반드시 1~2cm 넓고 얇은 16mm봉이 아니라 지름 25~32mm 이상 두꺼운 압축봉을 사야 2m 창 가로에서도 중앙이 안 휨'
    ],
    checks: [
      '필수 측정: 창틀 안쪽 좌우 내경 길이(cm)와 커튼봉 설치 가능 평면 폭(최소 4cm)',
      '설치: 스프링 압축 구간 외에 안전 고정 너트까지 끝까지 조여 떨어짐 방지'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural'],
    styles: ['깔끔 미니멀', '모던·스틸', '포근 내추럴'],
    pairIds: ['pin-sheer-curtain', 'blackout-curtain'],
    goodLine: '못질 없이 창틀에 꽉 물려 무거운 커튼·가림막을 버티는 32mm 강관 봉',
    checkLine: '지름 25~32mm 이상 굵기 확인 + 창틀 안쪽 평평한 너비 4cm+ 확인',
    altName: '32mm 초강력 무타공 논슬립 압축 커튼봉',
    altSearchKeyword: '32mm 초강력 무타공 압축봉 커튼'
  },

  // ==================== 11. Batch C: 소파·침대·수납 확장 (21종) ====================
  {
    id: 'jack-sofa-bed',
    brand: '오늘의집 / LIVING',
    name: '원룸 2인 접이식 소파베드 (3단 각도 조절)',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '12~25만 원대',
    chips: ['소파+침대 2in1', '접힘 이음새 배김', '별도 토퍼 권장'],
    oneLiner: '5평 원룸에 소파·침대를 동시에 놓기 좁을 때 매력적이지만, 펴서 잘 때 가운데 접힘선 배김과 기어 유격 주의.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '낮엔 등받이를 세워 소파로 쓰고 손님 오거나 밤엔 180° 펼쳐 침대로 전환 가능',
      '1인 가구 원룸 공간과 가구 예산을 동시에 절약'
    ],
    cautions: [
      '매일 주 침대로 쓰기엔 쿠션이 단단하거나 가운데 틈이 배기고, 등받이 기어 고장 시 각도 고정이 안 풀릴 수 있음'
    ],
    checks: [
      '보완 팁: 매일 잠자리로 쓴다면 얇은 5cm 토퍼/요패드를 위에 깔아 이음새 배김 방지',
      '커버: 음식물 흘림 대비 생활방수 원단이나 커버 분리 가능 여부 확인'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['silent-waterproof-cover', 'waffle-linen-throw'],
    goodLine: '소파와 침대를 한 번에 해결하는 좁은 원룸 다목적 소파베드',
    checkLine: '접힘 틈새 배김을 막으려면 얇은 토퍼를 위에 깔고 이지클린 원단 고르기',
    altName: '이케아 프리헤텐 또는 생활방수 2인 소파베드',
    altSearchKeyword: '생활방수 2인용 접이식 소파베드'
  },
  {
    id: 'silent-waterproof-cover',
    brand: 'LIVING / DECO',
    name: '순면 무소음 방수 매트리스 · 토퍼 커버',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '1~3만 원대',
    chips: ['커피·땀 100% 방어', '바스락 소음 없음', '집먼지진드기 차단'],
    oneLiner: '세탁 불가능한 매트리스·토퍼에 커피 쏟거나 여름 땀 배는 참사를 막아주며 순면 상단이라 비닐 소리도 안 남.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '고밀도 TPU 무소음 방수막 덕분에 뒤척여도 비닐 바스락 소리가 안 나고 액체 투과를 100% 차단',
      '집먼지진드기 통과를 막아 자취방 비염·피부 트러블 예방에 큰 도움'
    ],
    pairTips: [
      '위에는 일반 감성 이불/패드를 덮고, 그 아래 매트리스에 딱 맞게 씌워두면 인테리어 색감을 해치지 않으면서 수명을 3배 늘림'
    ],
    checks: [
      '소재 체크: 저렴한 PVC/PE 비닐 대신 상단 면 100% + 하단 TPU 무소음 방수막 확인',
      '크기: 내 매트리스·토퍼 두께(예: 10cm vs 25cm)에 맞는 옆면 높이(밴드/지퍼) 고르기'
    ],
    tones: ['white-minimal', 'butter-pastel', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['zinus-mattress', 'high-density-topper'],
    goodLine: '매트리스 오염·진드기 완벽 차단하면서 바스락 소리 없는 순면 방수커버',
    checkLine: '반드시 매트리스 두께 맞는 옆단 높이 + 무소음 TPU 코팅 확인',
    altName: '순면 100% 무소음 TPU 지퍼형 방수 매트리스 커버',
    altSearchKeyword: '순면 무소음 TPU 방수 매트리스 커버'
  },
  {
    id: 'high-density-topper',
    brand: 'SLOU / MONGE / LIVING',
    name: '고밀도 폼 · 3단 접이식 토퍼 매트리스 (8~10cm)',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '8~22만 원대',
    chips: ['접어서 바닥 넓힘', '허리 안 배김', '바닥 습기 환기'],
    oneLiner: '침대 프레임 없이 바닥 생활하면서도 허리 통증 없이 푹 자고, 낮엔 접어 세워 방을 넓게 쓰는 원룸 인기 대안.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '두께 8~10cm 이상 고밀도 폼(50kg/m³ 이상)은 얇은 요와 달리 옆으로 누워도 골반·어깨가 바닥에 안 배김',
      '이사 갈 때 말거나 접어서 차량에 쏙 들어가 대형 폐기물 걱정 없음'
    ],
    pairTips: [
      '바닥 직결 사용 시 일주일에 한 번은 벽에 세워 밑면 습기를 날려주거나 얇은 PE 저상형 깔판을 아래 두면 완벽함'
    ],
    checks: [
      '두께·밀도: 성인 기준 최소 7~8cm 이상 & 분리 세탁 가능한 겉커버 모델 선택',
      '관리: 방수 속커버 + 주 1회 세워 환기'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['silent-waterproof-cover', 'low-slatted-pallet'],
    goodLine: '침대 프레임 없이도 허리 편하고 이사·청소 때 접어 치우는 토퍼',
    checkLine: '두께 8cm+ 고밀도 폼 + 겉커버 세탁 가능 여부 & 주 1회 환기',
    altName: '8~10cm 고밀도 메모리폼 3단 접이식 토퍼 (커버분리)',
    altSearchKeyword: '고밀도 3단 접이식 토퍼 10cm'
  },
  {
    id: 'ikea-utaker-stack-bed',
    brand: 'IKEA',
    name: '이케아 우토케르(UTÅKER) 스태킹 침대 2단',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '22~30만 원대',
    chips: ['겹쳐서 소파 활용', '손님 올 때 2인 침대', '소나무 원목 프레임'],
    oneLiner: '평소엔 두 개를 겹쳐 싱글 침대/데이베드 소파로 쓰다가 친구 놀러 오면 바로 분리해 2개의 침대가 되는 똑똑한 침대.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '원룸에 손님이 자주 오거나 퀸 침대가 부담스러울 때 2개로 분리해 넓게 쓰거나 코너 소파로 배치 가능',
      '가벼운 소나무 원목 프레임이라 여성 혼자서도 떼었다 겹쳤다 하기 쉬움'
    ],
    pairTips: [
      '매트리스 2장 두께가 합쳐서 너무 두꺼우면 스태킹 높이가 높아지므로 12~14cm 폼 매트리스 2개 조합이 권장됨'
    ],
    checks: [
      '매트리스 두께: 스태킹 전용 권장 두께(최대 13~15cm) 초과하지 않도록 맞춰 구매',
      '참고: 무도장 원목 느낌이라 젖은 걸레보다 마른 천 관리 추천'
    ],
    tones: ['oak-natural', 'white-minimal', 'sage-terracotta'],
    styles: ['포근 내추럴', '깔끔 미니멀'],
    pairIds: ['silent-waterproof-cover', 'waffle-linen-throw'],
    goodLine: '평소엔 싱글/데이베드, 손님 올 땐 2인 침대로 변신하는 스태킹 침대',
    checkLine: '매트리스 두께 13~15cm 이하 2장을 맞춰야 깔끔하게 포개짐',
    altName: '이케아 우토케르 스태킹 침대 + 얇은 폼매트리스',
    altSearchKeyword: '이케아 우토케르 스태킹 침대'
  },
  {
    id: 'aloe-microfiber-bedding',
    brand: 'DECO',
    name: '알러지케어 고밀도 마이크로화이버 차렵이불',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '4~9만 원대',
    chips: ['먼지 날림 최소화', '원룸 세탁기 통세탁', '반려동물 털 안 붙음'],
    oneLiner: '자취방 먼지·머리카락 뭉침의 50%를 차지하는 면 이불 대신 가볍고 통세탁·빠른 건조되는 알러지케어 원단.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '원사 틈새가 촘촘해 먼지·진드기·반려동물 털이 천에 박히지 않고 손으로 털면 바로 떨어짐',
      '9~12kg 원룸 드럼세탁기에도 쏙 들어가고 탈수 후 반나절이면 마르는 빠른 건조력'
    ],
    pairTips: [
      '60% 바탕 색감을 정할 때 이불 컬러 하나만 크림·버터·세이지 단색으로 맞춰도 방 인테리어의 절반이 완성됨'
    ],
    checks: [
      '색상 팁: 무늬 있는 이불 대신 무지 크림·아이보리·파스텔 단색 고르면 방이 넓고 정돈돼 보임',
      '세탁: 고온 건조기 돌리면 원단이 뻣뻣해질 수 있어 저온 건조 또는 자연 건조 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta', 'walnut-vintage'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['hotel-micro-pillow', 'waffle-linen-throw'],
    goodLine: '자취방 먼지·털 안 붙고 원룸 세탁기에서 통세탁·빠른 건조되는 이불',
    checkLine: '방이 넓어 보이려면 무늬 없는 무지 크림·버터·세이지 단색 추천',
    altName: '세미마이크로 알러지케어 무지 차렵이불 (SS/Q)',
    altSearchKeyword: '알러지케어 무지 차렵이불'
  },
  {
    id: 'hotel-micro-pillow',
    brand: 'LIVING',
    name: '지퍼형 높이조절 호텔식 마이크로화이버 베개',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '1~3만 원대',
    chips: ['솜 빼서 높이 맞춤', '통세탁 가능', '저가 솜 뭉침 주의'],
    oneLiner: '빵빵한 호텔 베개가 멋져 보여 샀다가 너무 높아 목 디스크 올 수 있으므로 반드시 지퍼로 솜 양 조절 가능한 모델 선택.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '지퍼를 열어 내 목 C커브에 맞게 충전재를 덜어내면 거북목·어깨 결림을 크게 줄일 수 있음',
      '세탁망에 넣어 통째로 물세탁 가능해 침구 위생 유지가 쉬움'
    ],
    cautions: [
      '지퍼 없는 봉제 일체형 초빵빵 베개는 높은 베개가 안 맞는 체형에게 최악이며 저가 솜은 3개월 만에 납작하게 꺼짐'
    ],
    checks: [
      '필수 조건: 겉커버+속통 지퍼가 있어 솜 빼기/보충 가능한 제품 고르기',
      '높이 기준: 똑바로 누웠을 때 목이 꺾이지 않는 6~8cm 눌림 높이가 이상적'
    ],
    tones: ['white-minimal', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['aloe-microfiber-bedding', 'silent-waterproof-cover'],
    goodLine: '통세탁 위생과 부드러운 호텔 촉감 (지퍼 높이 조절형 기준)',
    checkLine: '지퍼 없는 빵빵 베개 피하고, 내 목에 맞게 솜 덜어내는 조절형 고르기',
    altName: '높이조절 지퍼형 알러지케어 호텔 베개솜',
    altSearchKeyword: '높이조절 지퍼 호텔 베개'
  },
  {
    id: 'folding-steel-cot',
    brand: 'GENERIC',
    name: '저가 철망·바퀴 일체형 접이식 간이침대',
    category: '소파·침대·매트',
    verdict: 'NOPE',
    priceTier: '6~12만 원대',
    chips: ['철망 삐걱 소음', '허리·등 배김', '접어도 부피 큼'],
    oneLiner: '접으면 편할 것 같지만 막상 접으면 무겁고 한쪽 벽을 다 차지하며, 뒤척일 때마다 철제 스프링·관절 소음이 심함.',
    specs: { dust: 2, deposit: 2, trouble: 5 },
    checks: [
      '착와감: 얇은 폼+하단 철제 와이어가 그대로 느껴져 1주일만 자도 허리 통증 호소 다수',
      '소음·부피: 바퀴 잠금장치 풀림 및 관절 삐걱임 + 접었을 때도 30cm+ 두께 차지',
      '대안: 차라리 고밀도 3단 접이식 토퍼 + PE 깔판이 수면 질·보관성 모두 압승'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['high-density-topper', 'ikea-utaker-stack-bed'],
    goodLine: '임시 손님용 프레임 포함 가격',
    checkLine: '철망 배김+관절 소음+접었을 때 무겁고 부피가 커서 주 침대로 비추',
    altName: '고밀도 3단 접이식 토퍼 매트리스 (10cm)',
    altSearchKeyword: '고밀도 3단 접이식 토퍼 10cm'
  },
  {
    id: 'round-boucle-ottoman',
    brand: 'DECO',
    name: '수납형 원형 부클레 · 패브릭 스툴 (오토만)',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '3~7만 원대',
    chips: ['내부 이불·잡동사니 수납', '보조의자+발받침', '둥근 실루엣 포인트'],
    oneLiner: '화장대 의자·소파 발받침·손님용 보조의자로 쓰면서 뚜껑을 열면 계절 옷·가방까지 숨길 수 있는 1석3조 원룸 스툴.',
    specs: { dust: 3, deposit: 1, trouble: 1 },
    pros: [
      '모서리가 없는 둥근 형태라 좁은 동선에 놔도 답답하지 않고 포근한 오브제 포인트가 됨',
      '내부 깊은 수납공간에 드라이기·여분 수건·잡동사니를 감쪽같이 숨김'
    ],
    pairTips: [
      '부클레 원단 먼지 끼임이 신경 쓰인다면 매끈한 생활방수 패브릭이나 코듀로이 뚜껑 모델을 고르세요'
    ],
    checks: [
      '하중: 사람이 앉아야 하므로 MDF 상판 지지 하중 80~100kg 이상인지 확인',
      '크기: 지름 35~40cm가 책상·화장대 아래 넣기 딱 좋음'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta', 'walnut-vintage'],
    styles: ['포근 내추럴', '컬러 포인트', '깔끔 미니멀'],
    pairIds: ['ikea-klippan', 'ikea-micke-desk'],
    goodLine: '보조의자·발받침·비밀 수납함 역할을 한 번에 하는 둥근 포인트 스툴',
    checkLine: '내하중 90kg+ 튼튼한 몸체 및 생활방수 패브릭 여부 확인',
    altName: '생활방수 패브릭 원형 수납 스툴 오토만',
    altSearchKeyword: '원형 수납 스툴 오토만 패브릭'
  },
  {
    id: 'washable-short-carpet',
    brand: 'DECO / RUG',
    name: '워셔블 먼지없는 단모 카페트 러그 150×200',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '3~6만 원대',
    chips: ['세탁기 통세탁', '장판 황변 적은 논슬립', '부드러운 맨발 촉감'],
    oneLiner: '샤기 러그의 먼지·세탁 불가 단점과 사이잘룩의 까슬함을 동시에 해결해 사계절 침대 옆·책상 아래 깔기 가장 무난한 러그.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '파일(털) 길이 4~6mm 초단모라 먼지가 박히지 않고 돌돌이·청소기 한 번으로 깔끔히 관리됨',
      '가벼워서 원룸 세탁기 울코스로 빨아 널기 편하고 보일러 바닥에도 잘 어울림'
    ],
    pairTips: [
      '바닥 변색을 완전히 막으려면 검정 고무 도트 대신 원단 일체형 TPU/논슬립 도트 뒷면인지 보고 두 달에 한 번씩 들춰 바닥을 닦아주세요'
    ],
    checks: [
      '치수 가이드: 싱글 침대 발치·소파 앞엔 150×200cm(또는 140×200cm)가 방 비율에 딱 맞음',
      '관리: 세탁기 가능 & 건조기 사용 금지'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta', 'walnut-vintage'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['low-slatted-pallet', 'walnut-round-cafe-table'],
    goodLine: '세탁기 들어가고 까슬거리지 않아 사계절 침실 베이스로 가장 무난한 러그',
    checkLine: '150×200mm 이상 크기로 침대·테이블 다리를 살짝 걸쳐야 밀리지 않음',
    altName: '국내생산 워셔블 먼지없는 단모 러그 150×200',
    altSearchKeyword: '워셔블 먼지없는 단모 러그 150 200'
  },
  {
    id: 'heated-electric-mat',
    brand: 'KYUNGDONG / LIVING',
    name: '워셔블 탄소매트 · 카본 전기매트 싱글 (전자파 안심)',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '7~15만 원대',
    chips: ['난방비 30% 절약', '라텍스·폼 위 온도 주의', '물세탁 가능'],
    oneLiner: '겨울철 원룸 도시가스 폭탄을 막는 구원템이지만 라텍스/메모리폼 매트리스 위 고온 사용 시 폼 손상·화재 위험 체크 필수.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '탄소 열선·DC 저전압 매트는 무거운 물통 보충 없이 통째로 접어 세탁기 세탁이 가능하고 전기료가 매우 저렴함',
      '온수매트 특유의 호스 물소리·모터 소음·물 빼기 번거로움이 없음'
    ],
    cautions: [
      '천연 라텍스나 저가 메모리폼 위에 전기장판을 고온(45°C+)으로 오래 켜두면 열 축적으로 폼이 변색·경화될 수 있음'
    ],
    checks: [
      '안전 스펙: EMF 전자파 안심 인증 + 15시간 자동 타이머 + KC 안전 인증 확인',
      '호환: 메모리폼 위엔 얇은 면 패드 1장 덧대고 취침 온도(35~38°C)로 사용'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['aloe-microfiber-bedding', 'window-draft-seal'],
    goodLine: '물통 없이 물세탁 가능하고 원룸 겨울 난방비를 확 줄이는 탄소매트',
    checkLine: '메모리폼·토퍼 위에선 38°C 이하 중저온 + 얇은 이불 패드 덧대 사용',
    altName: '워셔블 DC 탄소매트 싱글 EMF 인증',
    altSearchKeyword: '워셔블 탄소매트 싱글 EMF 인증'
  },
  {
    id: 'waffle-linen-throw',
    brand: 'DECO',
    name: '와플 직조 면·린넨 소파 커버 · 베드 러너',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '2~4만 원대',
    chips: ['낡은 옵션 가구 가리기', '5분 톤 맞추기', '통세탁 간편'],
    oneLiner: '풀옵션 원룸의 낡고 색 안 맞는 가구·침대 발치 위에 툭 덮어두면 단 2만 원대에 방 무드가 잡히는 스타일링 치트키.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '바꾸기 힘든 집주인 옵션 소파·의자·칙칙한 이불 색을 버터·테라코타·세이지·크림 톤으로 즉시 덮어 통일감 부여',
      '음식물을 흘려도 소파가 아닌 커버만 벗겨 세탁기에 돌리면 끝'
    ],
    pairTips: [
      '10% 포인트 컬러(머스타드·벽돌색·세이지 그린)를 방에 처음 시도할 때 가장 실패 부담이 적은 방법'
    ],
    checks: [
      '사이즈: 1~2인 소파 덮기엔 최소 150×200cm 이상 대형 블랭킷으로 사야 안 벗겨짐',
      '소재: 와플 직조는 올 풀림이 있을 수 있어 날카로운 반려동물 발톱·지퍼 고리 주의'
    ],
    tones: ['sage-terracotta', 'butter-pastel', 'oak-natural', 'walnut-vintage', 'white-minimal'],
    styles: ['포근 내추럴', '컬러 포인트', '감성 빈티지'],
    pairIds: ['ikea-klippan', 'pin-sheer-curtain'],
    goodLine: '안 예쁜 풀옵션 가구·침대에 툭 걸쳐 5분 만에 색감 맞추는 데코 천',
    checkLine: '소파 전체 덮으려면 150×200cm 이상 넉넉한 사이즈 선택하기',
    altName: '워싱 코튼 와플 소파 커버 멀티 블랭킷 대형',
    altSearchKeyword: '와플 코튼 소파 멀티커버 대형'
  },
  {
    id: 'underbed-sealed-box',
    brand: 'LIVING',
    name: '실리콘 밀폐 바퀴형 침대 밑 수납박스',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '2~5만 원대',
    chips: ['침대 아래 데드스페이스', '먼지 차단 밀폐 뚜껑', '높이 16~20cm 확인'],
    oneLiner: '옷장 부족한 원룸에서 계절 옷·여분 이불을 침대 아래 숨기되, 뚜껑 밀폐가 안 되면 먼지 구덩이가 되므로 패킹 필수.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '침대 바닥 틈새 높이(보통 18~24cm)에 맞춰 계절 옷 2박스 분량을 시야 밖으로 깔끔히 정리',
      '바퀴가 달려 한 번씩 밀어 내고 바닥 물걸레질하기 편함'
    ],
    pairTips: [
      '박스를 전부 꺼내지 않고 앞쪽 절반만 열 수 있는 양개형(반접힘) 뚜껑 모델을 고르면 침대 옆 좁은 통로에서도 물건 꺼내기 쉬움'
    ],
    checks: [
      '필수 측정: 내 침대 프레임 하단~바닥 실제 높이(cm) 재고 최소 2cm 여유 두기',
      '위생: 부직포 오픈 지퍼 백 말고 먼지 안 들어가는 단단한 PP 밀폐 뚜껑형 권장'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['hanssem-imbig', 'vacuum-storage-bags'],
    goodLine: '옷장 없는 원룸에서 침대 아래 공간을 먼지 없이 100% 활용',
    checkLine: '침대 밑 실제 높이(cm) 실측 후 양쪽 반열림 PP 밀폐형 고르기',
    altName: '반접힘 뚜껑 바퀴형 침대밑 밀폐 수납함',
    altSearchKeyword: '침대밑 수납박스 바퀴 밀폐'
  },
  {
    id: 'slim-15cm-gap-drawer',
    brand: 'LIVING',
    name: '15~20cm 초슬림 틈새 플라스틱 서랍장 4단',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '2~5만 원대',
    chips: ['세탁기·냉장고 옆 틈새', '무게중심 앞으로 쏠림 주의', '바퀴 방향 확인'],
    oneLiner: '냉장고·세탁기 옆 18cm 자투리 틈에 생필품을 엄청 채울 수 있지만 위 칸에 무거운 걸 넣으면 앞으로 쏠려 쓰러짐.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '다른 가구가 절대 못 들어가는 14~20cm 폭 공간에 화장지·세제·라면·스킨케어를 수직 적재 가능',
      '불투명 화이트 바디는 옆면이 뚫려있지 않아 먼지와 시각적 지저분함을 가려줌'
    ],
    cautions: [
      '폭이 극도로 좁은 4~5단 구조라 맨 위 칸에 무거운 세제·음료를 넣고 서랍을 당기면 가구 자체가 앞으로 넘어질 수 있음'
    ],
    checks: [
      '수납 법칙: 무거운 액체 세제·생수는 반드시 맨 아래 1단에, 가벼운 롤휴지·수건은 위 칸에 적재',
      '실측: 폭 15/18/22cm 중 문턱·배관 걸리지 않는 실제 너비 재기'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['foldable-laundry-basket', 'opaque-living-box-set'],
    goodLine: '세탁기·냉장고 옆 18cm 죽은 틈새를 알차게 쓰는 4단 수직 서랍장',
    checkLine: '앞으로 넘어짐 막기 위해 무거운 세제는 꼭 맨 아래 칸에 넣기',
    altName: '불투명 화이트 폭 18cm 슬림 틈새 4단 서랍장',
    altSearchKeyword: '불투명 18cm 슬림 틈새 서랍장 4단'
  },
  {
    id: 'tower-drying-rack-sts',
    brand: 'LIVING',
    name: '접이식 3단 타워형 빨래건조대 (스텐 파이프)',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '3~6만 원대',
    chips: ['X자 대비 공간 1/2', '스텐 녹 방지', '한쪽만 펴기 가능'],
    oneLiner: '일반 X자 건조대가 5평 원룸 가운데를 다 막아버리는 문제를 수직 3단+날개 반접힘 구조로 해결한 원룸 정석 건조대.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '한쪽 날개만 펴서 벽에 바짝 붙여 쓸 수 있고, 3단 수직 구조라 티셔츠·수건 20장 이상 한 번에 널 수 있음',
      '바퀴 달린 모델은 햇빛 잘 드는 창가로 통째로 밀고 이동하기 편함'
    ],
    pairTips: [
      '크롬 도금 저가 철제 파이프는 1년 만에 녹이 쓸어 흰 티셔츠에 녹물이 묻으므로 꼭 스테인리스(STS) 파이프 모델을 사세요'
    ],
    checks: [
      '소재 체크: 파이프 녹 방지용 스테인리스(STS201/304) 및 두꺼운 플라스틱 관절 잠금',
      '균형: 한쪽 날개에만 두꺼운 청바지를 몰아 널면 기울 수 있으니 양쪽 분산'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['foldable-laundry-basket', 'laundry-drying-rack'],
    goodLine: '원룸 바닥을 절반만 쓰고 벽에 붙여서 말리는 수직 3단 건조대',
    checkLine: '녹물 방지 위해 꼭 스텐 파이프 모델 + 하단 바퀴 브레이크 확인',
    altName: '올스텐 바퀴형 접이식 3단 타워 빨래건조대',
    altSearchKeyword: '올스텐 3단 타워형 빨래건조대'
  },
  {
    id: 'velvet-nonslip-hanger',
    brand: 'LIVING',
    name: '벨벳 슬림 논슬립 옷걸이 30~50개 세트',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['행거 수납량 1.5배', '실크·니트 흘러내림 방지', '첫 사용 전 털기'],
    oneLiner: '세탁소 철사·두꺼운 플라스틱 옷걸이를 두께 0.5cm 벨벳 옷걸이로 통일하는 순간 작은 행거에 옷 15벌이 더 걸림.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '옷걸이 두께가 얇고 높이가 동일해 행거가 훨씬 정돈돼 보이고 걸 수 있는 옷 수량이 확 늘어남',
      '니트·가디건·나시 원피스가 바닥으로 툭툭 떨어지지 않음'
    ],
    pairTips: [
      '저가 블랙 벨벳 옷걸이는 처음 개봉 시 검은 보풀이나 물 빠짐이 있을 수 있으므로 젖은 흰 수건으로 한 번 닦아내고 밝은 아이보리/베이지 컬러 추천'
    ],
    checks: [
      '색상 추천: 밝은 흰 셔츠·니트 물듦 막으려면 블랙보다 아이보리/베이지/그레이 벨벳 선택',
      '용도: 젖은 빨래 바로 거는 용도론 비추 (마른 옷 보관 전용)'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['curtain-dress-hanger', 'ikea-mulig'],
    goodLine: '두꺼운 옷걸이 교체만으로 행거 수납량과 통일감을 1.5배 올림',
    checkLine: '이염 막으려면 밝은 베이지/아이보리 벨벳 고르고 마른 옷 전용으로 쓰기',
    altName: '아이보리·베이지 논슬립 슬림 벨벳 옷걸이 30P',
    altSearchKeyword: '아이보리 논슬립 벨벳 옷걸이 30'
  },
  {
    id: 'divided-underwear-box',
    brand: 'LIVING',
    name: '워셔블 칸막이 속옷 · 양말 · 티셔츠 서랍 정리함',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '1만 원대',
    chips: ['서랍 속 뒤섞임 끝', '물세탁 가능 메쉬/PP', '1초 꺼내기'],
    oneLiner: '말름·무인양품 서랍장 안에 속옷·양말·반팔티가 뒤엉켜 아침마다 찾는 스트레스를 칸막이 세트로 완전히 없앰.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '세워서 꽂는 방식이라 아래 깔린 티셔츠를 꺼낼 때 위 옷들이 무너지지 않음',
      '종이 보드가 아닌 플라스틱/나일론 메쉬 재질은 통째로 물세탁이 가능해 위생적'
    ],
    pairTips: [
      '부직포+종이판 정리함은 몇 달 지나면 흐물흐물 꺾이고 빨지 못하므로 PP 하드판이나 워셔블 메쉬 제품을 고르세요'
    ],
    checks: [
      '소재: 부직포 종이판 말고 물세탁 되는 PP 플라스틱 또는 나일론 메쉬(지지대 포함)',
      '크기: 내 서랍 내경 높이(보통 12~16cm)보다 낮은지 체크'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['muji-pp-drawer', 'ikea-malm'],
    goodLine: '서랍 속 양말·속옷·반팔티가 절대 뒤섞이지 않게 고정하는 칸막이',
    checkLine: '종이 부직포 말고 물세탁 되는 워셔블 메쉬·PP 칸막이 + 서랍 높이 확인',
    altName: '워셔블 PP지지대 칸막이 속옷·티셔츠 정리함 세트',
    altSearchKeyword: '워셔블 메쉬 속옷 티셔츠 정리함'
  },
  {
    id: 'opaque-living-box-set',
    brand: 'LOCKNLOCK / LIVING',
    name: '불투명 아이보리 앞열림 폴딩 리빙박스 55L',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '2~4만 원대',
    chips: ['내용물 가림(미니멀)', '위로 쌓고 앞문 열림', '이사 시 그대로 운반'],
    oneLiner: '투명 박스와 달리 속의 알록달록한 짐이 안 비쳐서 쌓아두기만 해도 깔끔하고, 위 박스를 안 내리고 앞문으로 꺼냄.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '서랍장 살 돈·공간이 아까운 자취생이 모서리에 2~3단 쌓아두면 즉시 깔끔한 도어형 수납장으로 변신',
      '이사 갈 때 안 접어도 그대로 싣거나 안 쓸 땐 8cm 두께로 납작하게 접어 보관 가능'
    ],
    pairTips: [
      '뚜껑 위 홈과 바퀴가 서로 맞물리는 잠금 구조인지 확인해야 3단 적재 시 미끄러지지 않음'
    ],
    checks: [
      '색상: 투명이 아닌 완전 불투명 아이보리/크림/화이트 선택이 방 정돈감 2배',
      '하중: 상판 20kg 이상 지지하는 두꺼운 리빙박스 고르기'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['stackable-acrylic-box', 'underbed-sealed-box'],
    goodLine: '짐을 다 가려 방을 깨끗하게 만들고 이사 땐 통째로 옮기는 앞열림 박스',
    checkLine: '속이 비치는 투명 말고 불투명 크림·화이트 + 상단 바퀴 고정홈 체크',
    altName: '불투명 아이보리 5면개방 폴딩 리빙박스 55L',
    altSearchKeyword: '불투명 앞열림 폴딩 리빙박스 55L'
  },
  {
    id: 'steel-bookshelf-4tier',
    brand: 'MARKETB / ROOMNHOME',
    name: '분체도장 올스틸 4단 책장 · 멀티 선반 800',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '6~12만 원대',
    chips: ['선반 U자 처짐 0%', '매트 분체도장', '자석 소품 부착'],
    oneLiner: '파티클보드 책장처럼 무거운 전공책 올려도 가운데가 휘지 않고, 철제 옆면에 자석 고리·포스터까지 붙일 수 있는 튼튼한 선반.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '단당 하중 25~40kg 이상 버티므로 전공서적·LP·전자제품·무거운 리빙박스를 마음껏 적재 가능',
      '무광 파우더코팅(분체도장)이라 습한 방에서도 곰팡이나 시트지 들뜸이 전혀 없음'
    ],
    pairTips: [
      '오픈형이므로 맨 아래 1~2칸은 같은 톤의 불투명 리빙박스 2개를 딱 맞춰 넣어야 먼지 스트레스 없이 깔끔함'
    ],
    checks: [
      '안정성: 흔들림 막는 X자 뒷면 보강대 또는 코너 브라켓 유무 확인',
      '치수: 아래 칸에 넣을 리빙박스 가로·깊이 미리 맞추기'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['opaque-living-box-set', 'ikea-billy'],
    goodLine: '습기에 곰팡이 피거나 휘지 않고 무거운 책·가전 다 버티는 올스틸 선반',
    checkLine: '아래 1~2칸에 불투명 리빙박스를 넣어 오픈 선반 지저분함 보완하기',
    altName: '올스틸 분체도장 4단 선반 800 (무광 화이트/버터)',
    altSearchKeyword: '올스틸 분체도장 4단 선반 800'
  },
  {
    id: 'vacuum-storage-bags',
    brand: 'LIVING',
    name: '이중 지퍼 겨울 이불 · 패딩 진공 압축팩 + 전동펌프',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['부피 1/3 압축', '곰팡이·습기 차단', '전동펌프 필수'],
    oneLiner: '5평 자취방 옷장을 꽉 막는 겨울 솜이불·패딩 3벌을 1/3 두께로 납작하게 줄여 침대 밑·장롱 꼭대기에 쏙 넣는 아이템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '장마철 습기·옷좀·먼지를 완전히 밀봉 차단하면서 계절 옷 보관 공간을 70% 아낌',
      '미니 전동 무선 펌프 포함 세트를 쓰면 청소기 노즐 없는 자취생도 10초 만에 공기 흡입 완료'
    ],
    pairTips: [
      '천연 구스다운 이불이나 비싼 울 코트는 너무 납작하게 완전 진공하면 복원력이 떨어질 수 있으니 60~70%만 적당히 압축하세요'
    ],
    checks: [
      '구성 체크: 손펌프는 팔이 빠지므로 미니 USB/유선 전동펌프 포함 세트 선택',
      '주의: 비싼 구스패딩·오리털 이불은 완전 압착 피하기'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['underbed-sealed-box', 'opaque-living-box-set'],
    goodLine: '겨울 솜이불·외투 부피를 1/3로 줄여 침대 밑에 쏙 넣는 밀봉 압축팩',
    checkLine: '무조건 전동펌프 포함 세트 고르고 구스다운은 살짝만 압축하기',
    altName: '역류방지 이중지퍼 이불 진공압축팩 + 미니 전동펌프',
    altSearchKeyword: '이불 진공압축팩 미니 전동펌프'
  },
  {
    id: 'fabric-hanging-organizer',
    brand: 'DAISO / LIVING',
    name: '행거 걸이식 4~5단 패브릭 선반 정리함',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '5천~1.5만 원대',
    chips: ['옷봉에 걸어 서랍 대용', '무거운 옷 넣으면 처짐', 'PP 보드 내장 확인'],
    oneLiner: '서랍장 살 돈·자리 없이 행거 봉에 걸어 티셔츠·모자 칸을 만들기 좋지만 저가 부직포형은 몇 주 만에 U자로 처짐.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '행거 한쪽에 걸어두면 접어 보관해야 하는 니트·수건·에코백을 세로 공간에 차곡차곡 쌓을 수 있음',
      '찍찍이 벨크로만 떼면 이사 시 납작하게 접어 가져감'
    ],
    cautions: [
      '종이 골판지 심지가 들어간 저가 부직포형은 청바지·후드티 2벌만 올려도 선반 바닥이 U자로 휘고 부직포가 찢어짐'
    ],
    checks: [
      '소재 체크: 반드시 내부 지지대가 종이가 아닌 PP 플라스틱 보드+옥스포드/린넨 캔버스 원단인지 확인',
      '하중: 니트·속옷·모자 등 가벼운 물건 전용으로 사용'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['curtain-dress-hanger', 'ikea-mulig'],
    goodLine: '행거 봉에 걸어 좁은 원룸에 니트·모자 선반을 5초 만에 추가',
    checkLine: '종이판 부직포 말고 PP보드 내장 캔버스형 + 가벼운 니트만 넣기',
    altName: 'PP보드 내장 워셔블 5단 행거 걸이 수납함',
    altSearchKeyword: 'PP보드 행거 걸이 수납정리함'
  },
  {
    id: 'low-plastic-3tier-chest',
    brand: 'GENERIC',
    name: '초저가 얇은 투명 플라스틱 조립 서랍장 3~4단',
    category: '수납·행거',
    verdict: 'NOPE',
    priceTier: '1~3만 원대',
    chips: ['상판 처짐·서랍 탈선', '내용물 비쳐 어수선', '황변·깨짐'],
    oneLiner: '가볍고 저렴해서 샀다가 옷 몇 벌 넣으면 기둥이 휘면서 서랍이 툭 빠지고 방이 창고처럼 너저분해 보이는 제품.',
    specs: { dust: 2, deposit: 1, trouble: 5 },
    checks: [
      '구조 결함: 얇은 1mm대 플라스틱 프레임이라 위 칸에 물건 올리면 아래 서랍이 눌려 안 열림',
      '시각·내구: 투명·반투명 재질로 알록달록한 짐이 비치고 자외선에 금방 누렇게 변색·파손',
      '대안: 무인양품 PP(두꺼운 폴리프로필렌) + 불투명 앞면 또는 스틸+LPM 서랍장'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['muji-pp-drawer', 'opaque-living-box-set'],
    goodLine: '1~2만 원대 임시 보관 비용',
    checkLine: '기둥 휘어 서랍 빠짐+내용물 다 비쳐 방이 지저분해 보이는 주범',
    altName: '무인양품 PP 수납케이스 화이트 또는 불투명 폴딩 리빙박스',
    altSearchKeyword: '무인양품 PP 서랍 화이트'
  },

  // ==================== 12. Batch D: 데스크테리어·소형가전·조명·소품 (21종 → 총 200종) ====================
  {
    id: 'clamp-desk-pegboard',
    brand: 'LIVING',
    name: '책상 클램프형 무타공 스틸 타공판 파티션',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '2~5만 원대',
    chips: ['벽 타공 0개', '책상 바닥 면적 절약', '자석 메모 부착'],
    oneLiner: '벽에 못 박을 수 없는 전월세 원룸에서 책상 상판에 나사로 조여 펜꽂이·헤드셋·메모를 공중 수납하는 데스크테리어 꿀템.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '스틸 소재라 후크·선반뿐 아니라 마그네틱 자석으로 엽서·고지서도 깔끔하게 붙일 수 있음',
      '책상 위 잡동사니를 공중으로 올려 작업 면적을 넓게 확보'
    ],
    pairTips: [
      '클램프 조임 부분에 실리콘/EVA 패드가 있는지 봐야 책상 상판 시트지가 눌리지 않음'
    ],
    checks: [
      '설치 두께: 내 책상 상판 두께(18~30mm) 및 뒷면 프레임 간섭 유무 체크',
      '하중: 무거운 물건 한쪽 쏠림 주의 (가벼운 소품·헤드셋·문구 위주)'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel', 'oak-natural'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ikea-skadis-pegboard', 'dodot-quattro-air'],
    goodLine: '벽 훼손 없이 책상에 끼워 펜·헤드셋·메모를 띄워 정리하는 타공판',
    checkLine: '책상 상판 두께(보통 18~25T)와 뒤쪽 철제 프레임 돌출 간섭 확인',
    altName: '무타공 클램프 스틸 책상 타공판 + 전용 후크세트',
    altSearchKeyword: '책상 클램프 무타공 스틸 타공판'
  },
  {
    id: 'cable-organizer-box',
    brand: 'LIVING',
    name: '난연 ABS 통풍 슬롯 멀티탭 · 전선 정리함',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['멀티탭 먼지 화재 예방', '시각 정돈 2배 상승', '고열 가전 주의'],
    oneLiner: '바닥·책상 위에 얽힌 검은 전선과 멀티탭을 덮어 인테리어 완성도와 먼지 스파크 화재 예방을 동시에 챙기는 필수품.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '어지러운 멀티탭·어댑터를 상자 안에 숨겨 원룸 시각적 노이즈를 절반 이상 줄여줌',
      '플러그 구멍에 먼지가 쌓여 생기는 트래킹 화재 위험을 막아줌'
    ],
    pairTips: [
      '드라이기·전기포트·온풍기 등 고전력 가전은 열 방출이 중요하므로 정리함 밖 벽면 단독 콘센트에 꽂으세요'
    ],
    checks: [
      '소재·통풍: 열 방출 구멍(슬롯) + 난연 ABS 또는 나무 뚜껑(고열 방지)',
      '크기: 내 4구/6구 멀티탭 길이+전원 어댑터 높이를 재고 라지 사이즈 고르기'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['desk-under-tray', 'desker-desk'],
    goodLine: '얽힌 멀티탭·전선을 가려 방이 깔끔해지고 화재 먼지까지 막아줌',
    checkLine: '내 4~6구 멀티탭 길이 실측 + 통풍 구멍 있는 난연 ABS 제품 선택',
    altName: '난연 ABS 우드뚜껑 멀티탭 전선 정리함 대형',
    altSearchKeyword: '난연 ABS 멀티탭 전선 정리함 대형'
  },
  {
    id: 'desk-under-tray',
    brand: 'LIVING',
    name: '책상 하부 무타공 클램프 전선 트레이',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '1~3만 원대',
    chips: ['발에 전선 안 걸림', '바닥 청소 초간편', '상판 나사 타공 불필요'],
    oneLiner: '멀티탭을 바닥이 아닌 책상 아랫면에 공중 거치해 로봇청소기·밀대질할 때 선을 들 필요가 없게 해주는 정리템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '바닥에 닿는 전선이 전원선 딱 1줄만 남게 되어 방이 훨씬 넓고 깨끗해 보임',
      '클램프 조임 방식은 책상 상판에 나사 구멍을 뚫지 않고 1분 만에 장착 가능'
    ],
    pairTips: [
      '스틸 바스켓형은 통풍이 잘 되어 어댑터 발열 걱정이 적고 옆으로 선을 빼기 편함'
    ],
    checks: [
      '체크: 내 책상 뒷면 철제 프레임(에이프런) 폭 때문에 클램프가 안 들어갈 수 있으니 여백 4cm+ 확인',
      '크기: 4~6구 멀티탭 무게를 버티는 스틸 프레임 제품 권장'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['cable-organizer-box', 'desker-motion-desk'],
    goodLine: '멀티탭을 책상 아래 공중에 매달아 바닥 전선 1줄만 남기는 스틸 트레이',
    checkLine: '상판 뒤쪽 클램프 물릴 평면 여백(약 4cm) 있는지 확인하고 구매',
    altName: '무타공 클램프 책상 밑 스틸 전선 정리 트레이',
    altSearchKeyword: '무타공 클램프 책상 하부 전선트레이'
  },
  {
    id: 'ergonomic-monitor-arm',
    brand: 'NB / LUNA / LIVING',
    name: '싱글 가스스프링 모니터암 (+ 상판 보강판)',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '3~7만 원대',
    chips: ['책상 공간 +30% 확보', '거북목 교정', '얇은 상판 보강플레이트 필수'],
    oneLiner: '투박한 모니터 받침 다리를 치우고 모니터를 공중에 띄워 좁은 책상에서 공부·식사 공간을 넓히는 데스크 필수품.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '모니터 아래 공간이 완전히 비어 키보드·노트·아이패드를 자유롭게 펼칠 수 있음',
      '눈높이·거리·피벗(세로 회전)을 손가락 하나로 조절해 거북목 예방'
    ],
    pairTips: [
      '이케아 린몬·라그캅텐 등 얇거나 약한 상판엔 반드시 5천 원대 스틸 모니터암 보강 플레이트를 같이 끼워야 함몰을 막음'
    ],
    checks: [
      '호환 체크: 모니터 뒷면 VESA 홀(75×75 / 100×100mm) 유무 및 내 모니터 무게(보통 2~9kg) 범위 확인',
      '상판 주의: 허니콤 종이심재 책상엔 비추 (E0 풀판+스틸 보강판 권장)'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['desker-desk', 'dodot-quattro-air'],
    goodLine: '모니터 받침을 없애 좁은 책상 사용 면적을 30% 이상 넓히는 필수 암',
    checkLine: '모니터 베사홀 유무 확인 + 약한 상판은 스틸 보강 플레이트 필수 추가',
    altName: '가스스프링 싱글 모니터암 + 상판 보호 스틸 보강판',
    altSearchKeyword: '싱글 모니터암 스틸 보강 플레이트'
  },
  {
    id: 'top-fill-humidifier',
    brand: 'LIVING',
    name: '상부 급수 통세척 가습기 4L (원룸용)',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '4~9만 원대',
    chips: ['겨울 건조·비염 필수', '물통 설거지 귀찮음', '바닥 젖음 위치 주의'],
    oneLiner: '겨울 자취방 목 마름 해결사지만 주 2~3회 통세척을 귀찮아하면 핑크 물때가 끼며 낮은 바닥에 두면 장판이 젖음.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '물통을 거꾸로 들지 않고 위에서 바로 부어 보충하며 진동자 부위까지 손이 닿는 완전 분리형은 세척이 훨씬 쉬움',
      '4L 대용량이면 밤새 틀어도 물 부족 멈춤 없이 8~10시간 가동'
    ],
    cautions: [
      '초음파 가습기는 바닥에 직접 두면 주변 바닥·이불이 축축해져 곰팡이가 생길 수 있으므로 최소 허리 높이(협탁·선반 위)에 올려둬야 함'
    ],
    checks: [
      '구조: 부품 수가 적고 손이 수조 구석까지 들어가는 완전 분리 통세척형 선택',
      '위생: 매일 물 갈아주기 + 주 2회 구연산/세척 (가열식/자연기화식 대안 검토)'
    ],
    tones: ['white-minimal', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['air-purifier-compact', 'ikea-knarrevik'],
    goodLine: '위에서 물 붓고 수조 통째로 씻는 겨울철 원룸 목 건조 해결사',
    checkLine: '바닥 말고 협탁 위에 올려두고 주 2~3회 수조 설거지 필수',
    altName: '완전분리 상부급수 대용량 통세척 가습기 4L',
    altSearchKeyword: '완전분리 상부급수 통세척 가습기'
  },
  {
    id: 'dc-air-circulator',
    brand: 'SHINIL / LIVING',
    name: '저소음 BLDC 공기순환 서큘레이터',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '5~11만 원대',
    chips: ['실내 빨래 2배 빠른 건조', '에어컨·난방 효율 상승', 'BLDC 조용함'],
    oneLiner: '여름 냉방·겨울 난방 순환뿐 아니라 장마철 원룸 실내 빨래 쉰내를 없애주는 사계절 원룸 필수 가전.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '직진성 바람을 천장이나 빨래건조대 쪽으로 쏘아 주면 좁은 방 환기·냄새 제거·빨래 건조 속도가 2배 빨라짐',
      'BLDC 모터 제품은 1~2단 미풍 시 20dB대로 조용해 취침 시 틀어두기 좋음'
    ],
    pairTips: [
      '안전망(그릴)과 날개가 나사 없이 원터치 분리 물세척되는지 체크해야 먼지 청소가 편함'
    ],
    checks: [
      '스펙 체크: BLDC 모터 여부 + 앞/뒤 안전망·날개 분리 물세척 가능 여부',
      '활용: 몸에 직접 쏘이지 말고 창문·빨래·천장 방향으로 대류시키기'
    ],
    tones: ['white-minimal', 'butter-pastel', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['tower-drying-rack-sts', 'air-purifier-compact'],
    goodLine: '사계절 냉난방 순환부터 장마철 실내 빨래 쉰내 제거까지 다 하는 가전',
    checkLine: '저소음 BLDC 모터 + 안전망 날개 분리 물세척 가능한 모델 고르기',
    altName: '분리세척 저소음 BLDC 에어 서큘레이터',
    altSearchKeyword: 'BLDC 분리세척 서큘레이터'
  },
  {
    id: 'object-ceramic-diffuser',
    brand: 'DECO / LIVING',
    name: '세라믹·유리 오브제 스틱 디퓨저',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '1~4만 원대',
    chips: ['원룸 첫인상 향기', '반려동물 독성 성분 확인', '리필액 유지비'],
    oneLiner: '현관·욕실 냄새를 가리고 인테리어 소품 역할까지 하지만, 고양이·강아지 키우는 집엔 에센셜 오일 독성 주의 필수.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '투박한 플라스틱 병 대신 세라믹/컬러 유리병 디퓨저를 현관이나 선반에 두면 공간 무드가 확 살아남',
      '섬유 스틱 개수로 5평 원룸 발향 세기를 미세 조절 가능'
    ],
    cautions: [
      '저가 알코올 강한 제품은 좁은 원룸에서 두통을 유발하며, 일부 아로마 오일은 반려동물(특히 고양이)에게 치명적이므로 펫 프렌들리 여부 확인 필수'
    ],
    checks: [
      '주의: 고양이/강아지 반려 가정은 사용 자제 또는 수의학 검증 펫세이프 확인',
      '관리: 원룸엔 스틱 1~2개만 꽂아도 충분 (많이 꽂으면 금방 증발+머리 아픔)'
    ],
    tones: ['sage-terracotta', 'white-minimal', 'walnut-vintage', 'oak-natural'],
    styles: ['감성 빈티지', '포근 내추럴', '컬러 포인트'],
    pairIds: ['entry-magnetic-keytray', 'door-hook-foodbin'],
    goodLine: '좁은 자취방 현관·욕실 잡내를 가려주는 감성 오브제 소품',
    checkLine: '원룸엔 스틱 1~2개만 꽂기 + 반려동물 가정은 에센셜 오일 주의',
    altName: '세라믹 화병 오브제 디퓨저 (소프트 코튼·우디향)',
    altSearchKeyword: '세라믹 오브제 실내 디퓨저'
  },
  {
    id: 'dehumidifier-mini-closet',
    brand: 'LIVING',
    name: '반영구 실리카겔 · 미니 옷장 제습기',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '1~3만 원대',
    chips: ['일회용 물먹는하마 대체', '물 새는 사고 0%', '드라이/전자동 재생'],
    oneLiner: '일회용 제습제가 넘어져 옷에 염화칼슘 물이 쏟아지는 대참사를 막고 콘센트에 꽂아 말려 몇 년씩 재사용하는 제습템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '옷장·신발장·서랍 속에 걸거나 세워둬도 액체 물통이 터져 가죽가방·옷을 버릴 위험이 없음',
      '알갱이 색이 변하면 2~3시간 전원 코드 꽂아 건조시킨 뒤 다시 넣으면 반영구 재사용 가능'
    ],
    pairTips: [
      '장마철 방 전체 습도 낮추는 용도는 10L 이상 컴프레서 제습기가 필요하며, 이 제품은 옷장·서랍·신발장 내부 곰팡이 방어용으로 최적'
    ],
    checks: [
      '용도 구분: 방 전체 제습 X, 옷장·수납함·신발장·욕실 하부장 내부 습기 제거 O',
      '안전: 재생 건조 시 주변에 타월이나 옷을 덮지 말고 열린 공간에서 말리기'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['vacuum-storage-bags', 'curtain-dress-hanger'],
    goodLine: '염화칼슘 물 터질 걱정 없이 콘센트 꽂아 말려 다시 쓰는 옷장 제습기',
    checkLine: '건조 재생할 땐 옷장 밖 통풍되는 책상 위에서 말린 뒤 다시 넣기',
    altName: '반영구 실리카겔 무선 코드식 미니 옷장 제습기',
    altSearchKeyword: '반영구 실리카겔 옷장 미니 제습기'
  },
  {
    id: 'cordless-stick-vacuum',
    brand: 'XIAOMI / LIVING',
    name: '원룸용 초경량 1kg대 무선 스틱 청소기',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '5~13만 원대',
    chips: ['무게 1.2~1.6kg 초경량', '틈새 노즐 활용', '먼지통 물세척'],
    oneLiner: '3kg 넘는 무거운 프리미엄 청소기 대신 한 손으로 매일 1분씩 침대 밑·창틀 머리카락을 빨아들이기 좋은 원룸 최적 스펙.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '가볍고 C타입·벽걸이 거치 없이 자립되거나 구석에 세워둘 수 있어 보증금 타공 불필요',
      '침구 브러시·틈새 노즐 교체로 창틀 먼지와 매트리스 위 부스러기까지 1분 청소 가능'
    ],
    pairTips: [
      '헤파필터와 먼지통이 물세척 가능한 모델인지, 1만원대 여분 필터를 쉽게 구할 수 있는지 먼저 보세요'
    ],
    checks: [
      '거치 방식: 벽에 못 박는 거치대 대신 스탠드 거치대 포함 또는 자립형 확인',
      '소모품: HEPA 리필 필터 저렴하게 추가 구매 가능한 인기 모델 추천'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['washable-short-carpet', 'sisal-look-rug'],
    goodLine: '타공 거치대 없이 세워두고 1분 만에 머리카락 미는 초경량 무선청소기',
    checkLine: '못 안 박는 스탠드 거치 포함 여부 + 물세척 HEPA 필터 호환 확인',
    altName: '자립형·스탠드 거치 초경량 무선 스틱 청소기',
    altSearchKeyword: '초경량 무선 청소기 원룸 스탠드거치'
  },
  {
    id: 'air-purifier-compact',
    brand: 'WINIX / CUCKOO / XIAOMI',
    name: '10평 미만 원룸형 360° 원통 공기청정기',
    category: '식탁·주방·생활',
    verdict: 'PASS',
    priceTier: '8~16만 원대',
    chips: ['미세먼지·요리냄새 케어', 'A4 용지 1장 면적', '호환 필터 가성비'],
    oneLiner: '창문 자주 열기 힘든 도로변·반지하·요리 미분리 원룸에서 패브릭 냄새 배임과 미세먼지를 낮춰주는 콤팩트 가전.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '360° 원통형 모델은 지름 22~25cm로 바닥 면적을 거의 안 차지하고 벽 모서리에 둬도 흡입 효율이 좋음',
      '탈취(활성탄) 일체형 필터가 들어가 간단한 요리 후 공기 정화 속도를 높여줌'
    ],
    pairTips: [
      '프리필터(겉망)를 2주에 1번 물티슈·청소기로 훑어주면 원룸 머리카락·이불 먼지가 메인 필터를 막는 걸 크게 지연시킴'
    ],
    checks: [
      '유지비: 정품·호환 헤파+탈취 필터 가격(연 1~2회 교체 비용) 미리 확인',
      '소음: 10평 미만 원룸은 취침모드 25dB 이하 저소음 중요'
    ],
    tones: ['white-minimal', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['dc-air-circulator', 'top-fill-humidifier'],
    goodLine: 'A4 1장 자리만 차지하며 원룸 먼지·요리 잔여 냄새를 잡는 청정기',
    checkLine: '탈취(활성탄) 기능 포함 필터 + 호환 필터 수급 쉬운 모델 고르기',
    altName: '360도 원통형 10평형 원룸 공기청정기 (탈취필터 포함)',
    altSearchKeyword: '원룸 소형 원통형 공기청정기 10평'
  },
  {
    id: 'fabric-poster-tapestry',
    brand: 'DECO',
    name: '꼭꼬핀 설치 대형 린넨 · 면 패브릭 포스터',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['두꺼비집·낡은 벽 가리기', '무게 200g 초경량', '꼭꼬핀 2개로 완료'],
    oneLiner: '원룸 벽 한가운데 튀어나온 두꺼비집(분전함)·오래된 벽지 얼룩을 못질 없이 꼭꼬핀 2개로 감성 카페처럼 가려주는 치트키.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '무거운 액자와 달리 천이라서 실크벽지 전용 꼭꼬핀 2개만으로 떨어질 위험 없이 완벽 고정',
      '방 톤에 맞는 크림·우드·보태니컬 그림을 거는 순간 인테리어 초보도 갤러리 무드 연출 가능'
    ],
    pairTips: [
      '구겨진 채 걸면 볼품없으니 걸기 전 분무기로 물 살짝 뿌려 다리미질 한 번 해두면 10만 원짜리 액자처럼 빳빳해짐'
    ],
    checks: [
      '용도: 두꺼비집·인터폰 옆 칙칙한 벽 가리기 (단, 두꺼비집 위를 아예 덮어 막진 말고 위쪽 걸이만 살짝 걸쳐 쉽게 들추게 설치)',
      '크기: 가구 폭(예: 침대 헤드/책상 가로)의 60~70% 너비가 가장 비율이 예쁨'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'sage-terracotta', 'butter-pastel', 'white-minimal'],
    styles: ['감성 빈티지', '포근 내추럴', '컬러 포인트'],
    pairIds: ['daiso-kkokkopin', 'pin-sheer-curtain'],
    goodLine: '못 박기 불가 원룸에서 두꺼비집·못생긴 벽을 2만 원 이하로 가리는 1순위',
    checkLine: '걸기 전 꼭 스팀/다림질 1번 해서 주름 펴고 꼭꼬핀 2개로 고정하기',
    altName: '도톰 린넨 캔버스 대형 패브릭 포스터 + 꼭꼬핀',
    altSearchKeyword: '대형 린넨 패브릭 포스터 두꺼비집 가림'
  },
  {
    id: 'ikea-skadis-pegboard',
    brand: 'IKEA',
    name: '이케아 스코디스(SKÅDIS) 타공판 + 책상 클램프',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '2~5만 원대',
    chips: ['클램프 무타공 거치', '후크·수납통 호환 풍부', '화이트/원목 무늬'],
    oneLiner: '전용 수납통·고무줄·선반 파츠가 가장 다양해 책상 위 소품부터 현관 열쇠·마스크까지 내 맘대로 짜 맞추는 국민 타공판.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '벽에 못을 못 박는 자취생도 이케아 전용 "책상 커넥터(클램프)"를 추가하면 무타공 파티션처럼 세워 쓸 수 있음',
      '규격화된 전용 용기·집게·후크 가격이 2~5천 원대로 저렴해 확장이 쉬움'
    ],
    pairTips: [
      '자석을 붙이고 싶다면 스틸 타공판을, 따뜻한 크림/우드 느낌과 풍부한 악세사리를 원한다면 스코디스(도장 섬유판)가 유리함'
    ],
    checks: [
      '부속 필수: 벽타공 불가 시 별매 "SKÅDIS 책상연결부속(2개입)" 함께 장바구니 담기',
      '참고: 일반 철제 타공판용 원형 자석은 안 붙음 (전용 후크 파츠 사용)'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['clamp-desk-pegboard', 'desker-desk'],
    goodLine: '별매 책상 클램프 끼우면 못질 없이 쓰는 모듈 확장성 최고 타공판',
    checkLine: '벽타공 안 되면 꼭 스코디스 책상연결부속(클램프) 옵션 추가 구매',
    altName: '이케아 스코디스 타공판 76×56 + 책상 클램프 세트',
    altSearchKeyword: '이케아 스코디스 타공판 책상연결부속'
  },
  {
    id: 'entry-magnetic-keytray',
    brand: 'LIVING',
    name: '현관문 자석 마스크 · 차키 · 택배칼 거치 정리함',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['현관문 1초 자석 부착', '외출 소지품 0초 찾기', '하단 고리 우산·에코백'],
    oneLiner: '바쁜 아침 차키·무선이어폰·우산·택배 커터칼 찾느라 방을 헤매는 시간을 없애고 현관문 안쪽에 깔끔히 모으는 꿀템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '철제 현관문에 자석으로 딱 붙어 퇴실 시 흔적 0개로 떼어 가기만 하면 됨',
      '상단 선반엔 향수/지갑, 내부엔 마스크, 아래 고리엔 에코백·장우산까지 수납'
    ],
    pairTips: [
      '긴 장우산을 현관 바닥에 세우면 자꾸 쓰러지므로 하단 마그네틱 우산꽂이 세트와 함께 두면 좁은 현관이 완전히 비워짐'
    ],
    checks: [
      '주의: 현관문이 나무·알루미늄 시트로 덮여 자석이 안 붙는 건물도 간혹 있으니 냉장고 자석으로 먼저 테스트',
      '자석 강도: 고무 통자석 판이 넓게 붙은 스틸 제품 선택'
    ],
    tones: ['white-minimal', 'steel-modern', 'walnut-vintage'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['no-drill-door-stopper', 'magnetic-fridge-rack'],
    goodLine: '현관문에 붙여 차키·향수·마스크·우산까지 외출 준비 10초 컷',
    checkLine: '우리 집 현관문 안쪽에 자석 붙는지 먼저 대보고 통자석 모델 구매',
    altName: '강력 자석 현관문 마스크·차키 선반 + 우산걸이',
    altSearchKeyword: '현관문 자석 수납 선반 우산꽂이'
  },
  {
    id: 'bathroom-squeegee',
    brand: 'LIVING',
    name: '실리콘 욕실 물기제거 스퀴지 + 후크',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '5천~1.5만 원대',
    chips: ['욕실 물곰팡이 80% 감소', '샤워 후 30초 컷', '실리콘 날 유리 기스 없음'],
    oneLiner: '샤워 직후 유리 파티션·바닥 물기만 30초 쓱 밀어내도 욕실 분홍 물때와 실리콘 검은 곰팡이 청소 주기가 3배 길어짐.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '퇴실 시 보증금 감액 단골인 욕실 줄눈·실리콘 곰팡이 예방에 락스보다 훨씬 근본적인 해결책',
      '전용 걸이 고리로 샤워기 줄이나 수건걸이에 걸어둘 수 있음'
    ],
    pairTips: [
      '날 폭 22~26cm 정도가 한 손으로 거울과 바닥을 동시에 훑기 가장 편하고 손목이 안 아픔'
    ],
    checks: [
      '소재: 전체 실리콘 몰딩 타입을 고르면 떨어뜨려도 타일·유리가 깨지지 않음',
      '거치: 타일 접착 고리 말고 샤워 호스·수건걸이에 거는 후크형 추천'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀'],
    pairIds: ['silicone-toilet-brush', 'soft-diatomite-mat'],
    goodLine: '샤워 후 30초 물기 훑기로 욕실 물때·실리콘 곰팡이 예방하는 1등템',
    checkLine: '떨어져도 타일 안 깨지는 올실리콘 일체형 + 고리 걸이식 추천',
    altName: '올실리콘 욕실 유리 물기제거 스퀴지 (걸이형)',
    altSearchKeyword: '올실리콘 욕실 물기제거 스퀴지'
  },
  {
    id: 'sunset-projection-lamp',
    brand: 'GENERIC / DECO',
    name: '선셋 · 오로라 렌즈 무드 프로젝션 램프',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '1~3만 원대',
    chips: ['사진·유튜브 감성 최고', '직사 눈부심·발열 주의', '저가 USB 단자 약함'],
    oneLiner: '흰 벽에 노을빛 원을 쏘아 사진 찍기엔 예쁘지만, 방 안을 밝히는 조명보단 장식용이며 렌즈 직시하면 눈이 꽤 부심.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '밋밋한 원룸 흰 벽에 주황·붉은빛 그라데이션을 비춰 순식간에 스튜디오 포토존 연출',
      '손바닥 크기라 자리 차지 없이 선반 한쪽에 두기 편함'
    ],
    cautions: [
      '고출력 볼록 렌즈가 빛을 집중해 쏘므로 눈 높이에 두면 눈이 아프고, 장시간 켜두면 헤드 방열판이 뜨거워짐'
    ],
    checks: [
      '안전: 알루미늄 방열 바디 및 밝기 조절(디밍)·시간 제한 사용 권장',
      '용도: 장시간 독서/생활 조명이 아닌 저녁 감성 포인트·촬영 보조등'
    ],
    tones: ['sage-terracotta', 'walnut-vintage', 'butter-pastel'],
    styles: ['컬러 포인트', '감성 빈티지'],
    pairIds: ['lexon-mina-portable', 'fabric-poster-tapestry'],
    goodLine: '흰 벽을 노을빛 스튜디오로 만드는 1~2만 원대 감성 무드 포인트등',
    checkLine: '생활 주조명으론 눈부시니 낮은 높이에서 벽면 전용으로 짧게 켜두기',
    altName: '알루미늄 방열 리모컨 선셋 램프 (밝기조절)',
    altSearchKeyword: '알루미늄 선셋 램프 밝기조절'
  },
  {
    id: 'bedside-clamp-lamp',
    brand: 'IKEA / LIVING',
    name: '침대 헤드 · 선반 자바라 집게형 독서 스탠드',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '1~3만 원대',
    chips: ['협탁 없어도 설치 가능', '각도 360도 조절', '집게 4cm 폭 확인'],
    oneLiner: '침대 옆 협탁 놓을 30cm 공간조차 없는 4~5평 원룸에서 침대 프레임·책장 끝에 집게로 딱 물려 쓰는 초슬림 조명.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '바닥이나 테이블 공간을 전혀 쓰지 않으면서 침대 위에서 책 보거나 잠들기 전 은은한 불빛 확보',
      '집게 내부에 고무/스펀지 패드가 있어 가구에 흠집 없이 고정'
    ],
    pairTips: [
      '전구색(2700~3000K) 3단계 밝기 조절 스위치 있는 유선 USB/어댑터형을 고르면 밤에 눈 안 부시고 고장도 적음'
    ],
    checks: [
      '치수 체크: 집게 최대 벌림 폭(보통 3.5~5cm)이 내 침대 헤드/선반 두께를 무는지 확인',
      '보호: 집게 무는 힘 강할 땐 얇은 펠트/천 덧대 시트지 자국 예방'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['mattress-side-pocket', 'ikea-forsa-clamp'],
    goodLine: '협탁 놓을 자리 없는 좁은 침대 옆 프레임에 바로 집어 쓰는 독서 무드등',
    checkLine: '집게 최대 벌림 두께(4~5cm) 확인 + 시트지 보호용 패드 유무 체크',
    altName: 'USB 어댑터 3색 10단 밝기 집게형 LED 독서등',
    altSearchKeyword: '집게형 침대 독서등 스탠드 3색'
  },
  {
    id: 'arch-table-mirror',
    brand: 'DECO',
    name: '원목 받침 무프레임 탁상 아치 거울 30cm',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '1~3만 원대',
    chips: ['책상 위 작은 화장대 완성', '유리 왜곡 없음', '비산방지 확인'],
    oneLiner: '화장대를 따로 둘 수 없는 원룸에서 책상·협탁 한쪽에 꽂아두면 화장 거울이자 감성 오브제가 되는 아치 유리 거울.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '거추장스러운 플라스틱 뒷판 없이 원목 베이스 홈에 3~5mm 두꺼운 유리 거울만 꽂는 깔끔한 디자인',
      '아치 곡선이 각진 책상 위 모니터·노트북의 차가운 인상을 부드럽게 중화시켜 줌'
    ],
    pairTips: [
      '유리가 얇으면 깨질 위험이 있으니 모서리 라운드 연마 처리 + 뒷면 비산방지 필름이 붙어있는지 확인하세요'
    ],
    checks: [
      '규격 체크: 높이 28~35cm 정도면 상반신·얼굴 전체 보기 적당',
      '안전: 원목 홈이 깊고 거울이 흔들리지 않게 실리콘 고정패드 동봉된 제품 선택'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지', '깔끔 미니멀'],
    pairIds: ['led-touch-vanity-mirror', 'ikea-micke-desk'],
    goodLine: '책상 한쪽을 화장대 겸 감성 포토존으로 만드는 원목 받침 아치 거울',
    checkLine: '유리 두께 3~5mm 이상 + 모서리 연마·비산방지 필름 부착 확인',
    altName: '원목 받침 비산방지 탁상 아치 거울 30cm',
    altSearchKeyword: '원목 받침 탁상 아치 거울'
  },
  {
    id: 'battery-motion-sensor-light',
    brand: 'LIVING',
    name: '현관 · 옷장 자석 USB 충전 모션센서 LED 등',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '5천~1.5만 원대',
    chips: ['어두운 현관·옷장 자동점등', '자석 1초 탈부착 충전', '전구색 추천'],
    oneLiner: '밤에 귀가해 어두운 현관에서 스위치 더듬을 필요 없이 문 열자마자 부드러운 불이 켜지는 자취 생활 질 상승 아이템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '철제 현관문·철제 행거 선반에 자석으로 바로 붙거나 얇은 철판 스티커로 옷장 천장에 무타공 부착',
      '자석으로 톡 떼어 USB-C 충전만 하면 되므로 건전지 교체 비용 없음'
    ],
    pairTips: [
      '현관이나 침대 발치(야간 화장실 동선)에 둘 때는 눈 안 부신 3000K 전구색이 백색(6000K)보다 훨씬 고급스럽고 눈이 편함'
    ],
    checks: [
      '배터리: 1회용 건전지 말고 USB-C 충전형 + 인체감지 자동소등(20초) 센서 확인',
      '주의: 벽지 직접 부착 금지 (현관 철문·가구 안쪽 천장·침대 프레임 하단 활용)'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['entry-magnetic-keytray', 't5-indirect-ledbar'],
    goodLine: '밤에 귀가하거나 옷장 열 때 자동 켜지는 USB 충전 자석 센서등',
    checkLine: '건전지형 말고 C타입 충전식 + 눈 안 부신 3000K 전구색 고르기',
    altName: 'USB C타입 자석 부착형 인체감지 모션센서등 3000K',
    altSearchKeyword: 'USB C타입 자석 모션센서등 3000K'
  },
  {
    id: 'linen-cushion-cover-45',
    brand: 'DECO',
    name: '워싱 코튼·린넨 체크 쿠션커버 45×45 + 방울솜',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['1만 원대 무드 체인지', '지퍼 분리 물세탁', '무지 1 + 체크 1 조합'],
    oneLiner: '이불이나 가구를 새로 사지 않고도 소파·침대 위 쿠션 2개만 바꿔 계절감과 10% 포인트 컬러를 가장 쉽게 넣는 방법.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '커버만 여러 장 모아두면 여름엔 시원한 블루/그린, 가을·겨울엔 코듀로이/테라코타로 1분 만에 방 분위기 전환',
      '침대 벽면에 기대어 핸드폰 볼 때 등받이 쿠션 역할도 톡톡히 함'
    ],
    pairTips: [
      '45×45cm 커버 안에 50×50cm 빵빵한 마이크로화이버/방울솜을 넣어야 모서리가 죽지 않고 백화점 소파처럼 각이 살아남'
    ],
    checks: [
      '볼륨 팁: 커버 45cm 기준 솜은 한 치수 큰 50×50cm 빵빵솜 권장',
      '관리: 세탁기 세탁 가능한 숨김 지퍼형(콘솔 지퍼) 커버 선택'
    ],
    tones: ['butter-pastel', 'sage-terracotta', 'oak-natural', 'walnut-vintage', 'white-minimal'],
    styles: ['컬러 포인트', '포근 내추럴', '감성 빈티지'],
    pairIds: ['waffle-linen-throw', 'ikea-klippan'],
    goodLine: '1만 원대 투자로 침대·소파에 10% 포인트 컬러를 얹는 가장 쉬운 방법',
    checkLine: '45cm 커버에 50cm 솜을 넣어야 모서리 각이 예쁘게 살아남',
    altName: '워싱 면 린넨 45×45 쿠션커버 + 50×50 방울솜',
    altSearchKeyword: '워싱 코튼 체크 쿠션커버 45 45'
  },
  {
    id: 'floor-backrest-pillow',
    brand: 'DECO / LIVING',
    name: '삼각 등받이 헤드 쿠션 (침대·바닥 겸용)',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '3~6만 원대',
    chips: ['헤드 없는 침대 등받이', '커버 분리 세탁 필수', '저가 솜 쏠림 주의'],
    oneLiner: '침대 헤드나 소파 없이 벽에 기대 쉴 때 허리·목을 받쳐주지만 커버 분리가 안 되거나 솜 밀도가 낮으면 금방 찌그러짐.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '헤드리스 침대 프레임이나 바닥 토퍼 위에서 벽 찬기 막아주고 소파처럼 편하게 기대어 영상 시청 가능',
      '사이드 포켓이 있는 제품은 리모컨·안경 넣기 편함'
    ],
    cautions: [
      '지퍼가 없어 겉커버만 빨 수 없는 통봉제 제품은 땀·머리 기름으로 누렇게 변해도 세탁이 어려움'
    ],
    checks: [
      '필수 조건: 겉커버 지퍼 분리 물세탁 가능 + 내부 고탄력 솜(또는 메모리폼 혼합)',
      '크기: 1인 침대(슈퍼싱글 110cm)엔 가로 80~100cm, 보조등받이용은 60cm 추천'
    ],
    tones: ['butter-pastel', 'oak-natural', 'sage-terracotta', 'white-minimal'],
    styles: ['포근 내추럴', '컬러 포인트'],
    pairIds: ['low-slatted-pallet', 'high-density-topper'],
    goodLine: '침대 헤드 없는 매트리스·바닥에서 소파처럼 기대어 쉬는 삼각 쿠션',
    checkLine: '반드시 겉커버 분리 물세탁 가능 + 솜 눌림 덜한 고밀도 제품 고르기',
    altName: '겉커버 분리형 코듀로이·면 삼각 등받이 쿠션',
    altSearchKeyword: '커버분리 삼각 등받이 쿠션'
  },
  {
    id: 'mattress-side-pocket',
    brand: 'LIVING',
    name: '매트리스 끼움형 펠트 베드사이드 수납 포켓',
    category: '소파·침대·매트',
    verdict: 'PASS',
    priceTier: '5천~1.5만 원대',
    chips: ['협탁 놓을 틈 0cm 해결', '매트리스 밑 쏙 끼움', '리모컨·폰·책 수납'],
    oneLiner: '침대 옆이 벽이나 옷장으로 꽉 막혀 미니 협탁조차 둘 수 없는 좁은 방에서 매트리스 아래 끼워 쓰는 천재 수납 포켓.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '두꺼운 펠트·캔버스 날개를 매트리스와 프레임 사이에 끼우기만 하면 침대 옆에 4~5칸 주머니가 생김',
      '스마트폰·충전선·리모컨·안경·태블릿을 침대 밖으로 떨어뜨리지 않고 정리 가능'
    ],
    pairTips: [
      '얇은 부직포 말고 5mm 이상 두꺼운 하드 펠트 + 미끄럼 방지 고무패드가 날개에 붙은 모델을 골라야 아이패드 넣어도 안 빠짐'
    ],
    checks: [
      '호환: 20cm 이상 매트리스 아래 끼울 때 가장 단단히 고정 (얇은 요 위엔 비추)',
      '포켓 구성: 충전 케이블 통과 홀이 있는 모델이 침대 옆 충전할 때 편함'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['bedside-clamp-lamp', 'high-density-topper'],
    goodLine: '협탁 둘 틈조차 없는 원룸 침대 옆에 폰·태블릿·책을 꽂아두는 포켓',
    checkLine: '아이패드 무게에도 안 빠지게 두꺼운 펠트+미끄럼방지 날개 확인',
    altName: '두꺼운 하드 펠트 침대 매트리스 사이드 수납포켓',
    altSearchKeyword: '침대 매트리스 사이드 포켓 펠트'
  },
  {
    id: 'speedrack-steel-shelf',
    brand: 'SPEEDRACK',
    name: '스피드랙 무볼트 철제 앵글 선반 (3~5단)',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '3~7만 원대',
    chips: ['고무망치 타격 소음', '기본 합판 습기 취약', '단당 80kg 고하중'],
    oneLiner: '나사 없이 단당 80kg을 버티는 수납 최강자지만 기본 무코팅·일반 합판은 습기·냄새에 약하고 망치 조립 소음이 큼.',
    specs: { dust: 3, deposit: 2, trouble: 3 },
    pros: [
      '볼트·너트 없이 기둥 홈에 가로대를 끼우는 방식이라 5cm 단위로 선반 높낮이를 자유롭게 조절 가능',
      '포스코 스틸 프레임 기준 단당 약 80kg 이상의 고하중을 견뎌 생수통·소형가전·이불 수납에 탁월'
    ],
    cautions: [
      '무코팅·일반 합판은 다용도실 습기에 부풀거나 곰팡이가 필 수 있고 초기 자재 냄새 환기가 필요하며, 고무망치 타격 시 층간소음 및 손베임 주의'
    ],
    checks: [
      '리뷰 검증: 베란다·세탁실 등 습한 공간이라면 일반 합판 대신 방수 PET 마감 선반 또는 올스틸 선반 선택 필수',
      '조립 공구: 1인 조립 시 프레임 흔들려 수평 잡기 번거로우며 고무망치·목장갑 준비 후 낮 시간대 조립 권장',
      '전도 주의: 180cm 이상 높은 슬림형은 하단에 무거운 짐을 두고 벽 밀착 또는 전도방지 브래킷 사용 권장'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural'],
    styles: ['깔끔 미니멀', '모던·스틸', '포근 내추럴'],
    pairIds: ['opaque-living-box-set', 'dehumidifier-mini-closet'],
    goodLine: '볼트 없이 높이 자유 조절과 단당 80kg 고하중 수납',
    checkLine: '습한 곳엔 일반 합판 대신 PET 코팅 선택 및 망치 조립 소음 주의',
    altName: '스피드랙 PET 코팅 선반 화이트 + 하부 55L 리빙박스',
    altSearchKeyword: '스피드랙 PET 코팅 철제선반 화이트'
  },
  {
    id: 'ikea-markus-chair',
    brand: 'IKEA',
    name: '이케아 마르쿠스(MARKUS) 하이백 메쉬 의자',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '19~23만 원대',
    chips: ['고정 팔걸이 책상 간섭', '175cm+ 장신 추천', '10년 보증·메쉬 통풍'],
    oneLiner: '10년 품질보증과 탄탄한 메쉬 등판이 장점이지만, 팔걸이·목받침 높이가 완전 고정이라 책상 밑에 안 들어가거나 작은 체형엔 목이 앞으로 밀림.',
    specs: { dust: 2, deposit: 2, trouble: 3 },
    pros: [
      '19만 원대 가격에 묵직한 강철 프레임과 10년 품질 보증이 적용되어 장기간 사용 내구성이 우수함',
      '등판 전체가 통기성 좋은 메쉬 소재이고 하이백 높이가 넉넉해 키 175cm 이상 장신 사용자에게 지지가 좋음'
    ],
    cautions: [
      '팔걸이(바닥 기준 69~81cm)·목받침·좌판 깊이(약 47~49cm) 조절이 전혀 안 돼 책상 하부 간섭과 체형 호불호가 큼'
    ],
    checks: [
      '리뷰 검증: 고정형 팔걸이 높이가 높아 일반 72~74cm 책상 하단에 의자가 완전히 들어가지 않는 간섭 사례 다수',
      '체형 기준: 키 165cm 이하 또는 마른 체형은 좌판 깊이가 길고 고정 목받침이 뒷머리를 앞으로 밀어 불편할 수 있음',
      '원룸 배송비: 이케아 온라인 주문 시 대형 택배 배송비(3~6만 원대)가 추가되므로 실구매가 비교 필요'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['desker-desk', 'dodot-quattro'],
    goodLine: '10년 보증과 시원한 메쉬 등판의 장신용 탄탄한 하이백 의자',
    checkLine: '팔걸이 높이 조절 불가로 책상 하부 여유 높이와 체형 확인 필수',
    altName: '시디즈 T20 탭플러스 (팔걸이·헤드 조절형 메쉬 의자)',
    altSearchKeyword: '시디즈 T20 탭플러스 의자'
  },
  {
    id: 'ikea-varmblixt-lamp',
    brand: 'IKEA',
    name: '이케아 바름블릭스트(VARMBLIXT) LED 도넛 조명',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '7~8만 원대',
    chips: ['무타공 벽부착 추락 위험', '내장 LED 교체 불가', '85lm 무드등 조도'],
    oneLiner: '오렌지 블로운 유리 오브제 존재감은 독보적이지만 2kg대 무게라 꼭꼬핀·접착 테이프로 벽에 걸면 추락·파손 위험이 큼.',
    specs: { dust: 2, deposit: 3, trouble: 2 },
    pros: [
      '지름 30cm·높이 11cm의 입으로 불어 만든 유리 갓과 따뜻한 오렌지빛 간접광이 꺼져 있을 때도 오브제 역할을 함',
      '탁상 스탠드와 벽등 겸용 설계로 협탁·선반 위에 세워두기만 해도 묵직해 쉽게 밀리지 않음'
    ],
    cautions: [
      '포장 포함 약 2.06kg의 두꺼운 유리 본체라 3M 코맨드·꼭꼬핀 등 무타공 부착 시 낙하 파손 사례가 잦으며, 85루멘 내장 일체형 LED라 독서용 주조명 대체나 전구 교체는 불가함'
    ],
    checks: [
      '리뷰 검증: 전월세 무타공 방이라면 벽걸이 대신 테이블·선반 위 탁상 거치를 권장하며, 벽 설치 시에는 콘크리트 앵커·나사 타공 고정 필수',
      '전원·밝기: 전원 코드 길이가 2.0m로 벽 높은 위치 설치 시 연장선이나 선 가림 정리가 필요하고 디밍·색온도 조절 없는 단순 온오프 방식(오리지널 유광 기준)',
      '유지관리: 매끈한 유광 유리 표면이라 지문·먼지가 눈에 잘 띄므로 마른 극세사 천으로 주기적 닦기 권장'
    ],
    tones: ['walnut-vintage', 'sage-terracotta', 'butter-pastel', 'oak-natural'],
    styles: ['감성 빈티지', '컬러 포인트', '포근 내추럴'],
    pairIds: ['walnut-round-cafe-table', 'midcentury-module-shelf'],
    goodLine: '탁상 거치 시 낮에는 유리 오브제, 밤에는 은은한 오렌지 무드등 완성',
    checkLine: '무거운 유리라 꼭꼬핀·테이프 벽 부착 금지 및 85lm 약한 조도 확인',
    altName: '이케아 바름블릭스트 탁상 거치 또는 일광전구 스노우맨8 포터블',
    altSearchKeyword: '이케아 바름블릭스트 LED 조명'
  },
  {
    id: 'ikea-vesken-shelf',
    brand: 'IKEA',
    name: '이케아 베스켄(VESKEN) 욕실 틈새 선반 · 카트',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '1~2만 원대',
    chips: ['18~23cm 틈새 맞춤', '올플라스틱 방수·물빠짐', '단독 배치 흔들림'],
    oneLiner: '녹 안 슬고 타공 없이 세탁기·변기 옆 18~23cm 틈에 쏙 들어가지만, 가벼운 끼움식 플라스틱이라 사방이 트인 곳에 혼자 세우면 흔들림.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '폴리프로필렌(PP) 100% 방수 소재와 선반 바닥 물빠짐 타공 구조로 습한 샤워실·세탁실에서도 녹·곰팡이 부담 없이 사용 가능',
      '나사·전동드릴 없이 기둥 홈에 끼워 맞추는 방식이고 카트형(폭 54×깊이 18×높이 71cm)·선반형(폭 36.7×깊이 23.3cm) 중 틈새 규격에 맞춰 선택 가능'
    ],
    cautions: [
      '선반당 최대 하중이 약 4kg(카트형 전체 6kg)으로 낮아 대용량 세제 여러 통을 올리면 판이 휘고, 한번 꽉 끼우면 이사 시 파손 없이 재분해하기가 뻑뻑함'
    ],
    checks: [
      '리뷰 검증: 단독 배치 시 유격으로 흔들리므로 세탁기·벽·세면대 사이 틈새에 끼워 쓰거나 높은 4단 선반형은 동봉 안전장치로 벽 밀착 권장',
      '조립 팁: 맨손으로 끝까지 안 들어가면 수건 대고 고무망치로 톡톡 치면 밀착되며, 조립 방향 반대로 끼우면 빼기 어려워 단수·방향 먼저 확인 필수',
      '실측 기준: 카트형(깊이 18cm) vs 3~4단 선반형(깊이 23cm) 중 변기·문 열림·배수관 걸림 없는 치수 실측 후 선택'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['soft-diatomite-mat', 'foldable-laundry-basket'],
    goodLine: '타공·녹 걱정 없이 욕실·세탁실 18~23cm 죽은 틈새를 살리는 방수 선반',
    checkLine: '선반당 4kg 이하 가벼운 욕실용품 위주 수납 및 벽·가구 사이 틈새 고정 권장',
    altName: '이케아 베스켄 18cm 카트 또는 스테인리스 304 압축봉 선반',
    altSearchKeyword: '이케아 베스켄 틈새 선반 카트'
  },
  {
    id: 'zinus-smartbase-frame',
    brand: 'ZINUS',
    name: '지누스 스마트베이스 철제 침대 프레임 (엘리트 · 디럭스)',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '7~12만 원대',
    chips: ['공구 없는 10분 설치', '하부 33~36cm 수납', '장판 다리 찍힘 주의'],
    oneLiner: '공구 없이 펼쳐 10분 만에 설치되고 침대 밑 33~36cm 수납이 가능하지만, 좁은 철제 다리에 하중이 집중돼 장판·마루 바닥 찍힘이 잦음.',
    specs: { dust: 1, deposit: 3, trouble: 2 },
    pros: [
      '전동드릴 없이 접힌 프레임을 펼쳐 고정 장치만 잠그면 10~15분 만에 설치되며 이사 시에도 접어서 이동 가능',
      '하부 높이가 약 33~36cm로 넉넉해 리빙박스·캐리어·계절 이불 대량 수납 및 로봇청소기 청소가 수월함'
    ],
    cautions: [
      '좁은 철제 다리에 체중·매트리스 하중이 집중돼 전월세 장판·강마루 찍힘이 잘 생기며, 얇은 토퍼만 깔면 철제 격자 배김이나 볼트 풀림 소음이 생길 수 있음'
    ],
    checks: [
      '리뷰 검증: 설치 전 모든 다리 하단에 두꺼운 고무 가구 받침대나 조각 매트를 받쳐 장판 눌림·원상복구 리스크 예방 필수',
      '매트리스 호환: 스틸 와이어 격자 구조라 얇은 요·토퍼 단독 사용 시 배김이 느껴지므로 도톰한 매트리스 또는 하단 패드·논슬립 패드 병용 권장',
      '소음·높이 체크: 사용 중 접합부 볼트가 느슨해지면 삐그덕 마찰음이 나므로 정기 재조임이 필요하며, 프레임(약 35cm)+매트리스(25~30cm) 합산 높이 확인 필요'
    ],
    tones: ['steel-modern', 'white-minimal', 'oak-natural'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['underbed-sealed-box', 'zinus-mattress'],
    goodLine: '공구 없이 10분 설치 후 침대 밑 33cm를 창고처럼 쓰는 접이식 철제 프레임',
    checkLine: '장판 찍힘 막는 다리 받침 패드 필수 및 얇은 토퍼 단독 배김 주의',
    altName: '지누스 스마트베이스 + 두꺼운 실리콘 가구 발받침 패드',
    altSearchKeyword: '지누스 스마트베이스 철제 침대 프레임'
  },
  {
    id: 'clear-folding-chair',
    brand: 'OHOUSE / LIVING',
    name: '투명 폴리카보네이트 접이식 의자 (고스트 · 플리아 스타일)',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '3~6만 원대',
    chips: ['시야 안 가리는 투명감', '접이식 틈새 보관', '스크래치·삐걱거림 주의'],
    oneLiner: '투명 소재라 좁은 원룸이 넓어 보이고 접어 세워둘 수 있지만, 잔기스·정전기 먼지가 잘 보이고 2시간 이상 장시간 작업용으론 허리·엉덩이가 배김.',
    specs: { dust: 3, deposit: 2, trouble: 2 },
    pros: [
      '시선을 막지 않는 투명 좌판·등판과 4~6kg대 접이식 구조 덕분에 4~6평 원룸 식탁·화장대·손님용 서브 의자로 공간 차지 없이 활용 가능',
      '스틸 파이프 프레임과 폴리카보네이트(PC) 조합 기준 약 100~120kg 하중을 버텨 일반 아크릴 대비 충격 내구성이 우수함'
    ],
    cautions: [
      '저가 아크릴 혼용 제품은 크랙·황변에 취약하고, 투명 표면 특성상 미세 스크래치·지문이 눈에 잘 띄며 여름철 맨살 달라붙음·겨울철 냉기 체감이 큼'
    ],
    checks: [
      '소재 검증: 1~2만 원대 저가 아크릴 대신 내충격성이 높은 폴리카보네이트(PC) 소재 여부와 초기 스크래치 교환 규정 확인 필수',
      '소음·바닥 보호: 접이식 경첩 볼트가 풀리면 앉을 때 삐걱거림이 생기므로 볼트 재조임·윤활 관리와 다리 끝 실리콘·펠트 패드 부착 권장',
      '착석 한계: 쿠션과 요추 지지대가 없는 직각 등판이라 식사·화장·단기 착석용으로 적합하며 3시간 이상 재택근무용으론 방석 추가 또는 메쉬 의자 분리 권장'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['ikea-docksta', 'foldable-round-dining'],
    goodLine: '좁은 방에서도 시야를 트이게 하고 접어 틈새에 숨기는 투명 폴딩 체어',
    checkLine: '저가 아크릴 아닌 폴리카보네이트(PC) 확인 및 다리 패드·방석 병용 권장',
    altName: '폴리카보네이트(PC) 스틸 프레임 투명 접이식 의자 + 원형 방석',
    altSearchKeyword: '폴리카보네이트 투명 접이식 의자'
  },
  {
    id: 'ikea-trones',
    brand: 'IKEA',
    name: '이케아 트로네스(TRONES) 벽걸이 슬림 신발장 · 수납함',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '3~4만 원대 (2개 세트)',
    chips: ['18cm 초슬림 현관', '벽 타공 고정 필수', '280mm+ 신발 제한'],
    oneLiner: '두께 18cm라 좁은 현관·복도에 딱 맞지만, 앞으로 열리는 구조라 벽 타공 없이 세워두거나 꼭꼬핀으로 걸면 추락 위험이 큼.',
    specs: { dust: 1, deposit: 4, trouble: 3 },
    pros: [
      '모듈 1개 기준 폭 52×깊이 18×높이 39cm의 얇은 두께로 좁은 원룸 현관이나 복도 통행을 가리지 않고 수납 가능',
      '폴리프로필렌(PP) 소재라 물티슈·물세척 관리가 쉽고, 도어 분리 청소 및 상단 홈에 차키·지갑 올려두기 편함'
    ],
    cautions: [
      '자립형이 아닌 벽 고정 필수 제품이라 바닥에 그냥 두거나 꼭꼬핀·양면테이프로 붙이면 문 열 때 앞으로 쏠려 추락·벽지 찢어짐 위험이 있음'
    ],
    checks: [
      '리뷰 검증: 전월세라 벽 타공이 불가하다면 벽걸이 설치 대신 현관 스탠드형 선반을 고르거나, 꼭꼬핀·테이프 편법 부착은 절대 피할 것',
      '수납 치수: 모듈당 최대 약 4켤레 들어가지만 280mm 이상 큰 운동화·발볼 넓은 신발·목 긴 부츠는 문이 안 닫혀 2켤레 이하로 줄어듦',
      '하중 한계: 가벼운 플라스틱 성형이라 무거운 공구·세제 대량 적재 시 변형이 올 수 있어 슬리퍼·단화·마스크 등 가벼운 물품 위주 권장'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['entry-magnetic-keytray', 'no-drill-door-stopper'],
    goodLine: '깊이 18cm 초슬림 규격으로 좁은 현관·복도를 살리는 모듈형 수납함',
    checkLine: '벽 나사 고정 필수(꼭꼬핀 추락 위험) 및 280mm+ 큰 신발 수납 한계',
    altName: '무타공 자립식 슬림 스틸 신발장 또는 현관문 자석 수납함',
    altSearchKeyword: '자립식 슬림 현관 신발장 좁은'
  },
  {
    id: 'no-drill-partition',
    brand: 'OHOUSE / LIVING',
    name: '원룸 무타공 천장고정 압축 가벽 파티션 (우드 · 메쉬형)',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '6~15만 원대',
    chips: ['석고보드 천장 함몰', '우물천장 설치 불가', '2인 수직 설치 권장'],
    oneLiner: '못질 없이 현관·침실 시선을 깔끔하게 가려주지만, 약한 석고보드 천장에 강하게 조이면 함몰·파손되고 우물천장 단차엔 고정이 어려움.',
    specs: { dust: 2, deposit: 3, trouble: 4 },
    pros: [
      '천장과 바닥을 스프링·나사 압착봉으로 고정해 벽지나 바닥에 못 자국 없이 원룸 침대·책상 공간을 분리 가능',
      '우드 간살·패널형은 침실 시선 차단에 좋고, 철제 메쉬형은 S자 고리·가벼운 소품 거치로 개방감 있게 활용 가능'
    ],
    cautions: [
      '합판·석고보드 천장을 무리하게 조이면 천장 마감재가 움푹 들어가거나 파손될 수 있고, 우물천장 단차 구간에는 수평 고정이 불안정함'
    ],
    checks: [
      '리뷰 검증: 설치 전 천장이 단단한 콘크리트인지 석고보드인지 두드려 확인하고, 석고보드라면 천장 뼈대(목상) 위치 파악 및 넓은 보호 패드 필수',
      '실측·설치: 바닥~천장 층고와 제품 조절 범위를 1cm 단위로 실측해야 하며, 혼자 수직 맞추기 까다로워 2인 동시 지지·조임 권장',
      '유지관리: 시간 경과·진동으로 압축력이 느슨해질 수 있어 주기적 재조임이 필요하며, 무거운 가방·선반을 매달면 앞으로 기울 수 있음'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage', 'steel-modern'],
    styles: ['포근 내추럴', '깔끔 미니멀', '감성 빈티지', '모던·스틸'],
    pairIds: ['wangja-hanger', 'pin-sheer-curtain'],
    goodLine: '못질 없이 원룸 현관·침실 공간을 시각적으로 분리하는 압축형 가벽',
    checkLine: '석고보드 천장 함몰·우물천장 단차 확인 및 2인 수직 설치 필수',
    altName: '32mm 무타공 압축 커튼봉 + 린넨 쉬폰 가림막 커튼',
    altSearchKeyword: '원룸 무타공 압축 가벽 파티션'
  },
  {
    id: 'ikea-dyvlinge-chair',
    brand: 'IKEA',
    name: '이케아 뒤블링에(DYVLINGE) 1인 회전 암체어',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '24~25만 원대',
    chips: ['커버 분리세탁 불가', '골덴 먼지·털 끼임', '목받침 없는 저상형'],
    oneLiner: '원룸 포인트로 놓기 좋은 콤팩트 1인 회전 체어지만, 골덴 결에 먼지·털이 잘 붙고 커버 분리 세탁이 불가해 오염 관리와 목받침 부재(높이 68cm)를 감안해야 함.',
    specs: { dust: 4, deposit: 2, trouble: 2 },
    pros: [
      '폭 63×깊이 75cm 콤팩트한 풋프린트와 5개 크롬 다리 회전 구조로 5~7평 원룸 구석에서도 뒤로 넘어짐 없이 안정적으로 배치 가능',
      '하부 베이스와 시트 볼트 체결 중심의 단순한 구조라 이케아 제품 중에서도 조립 난이도가 낮아 15~30분 내 혼자 완성 가능'
    ],
    cautions: [
      '셸링에 골덴 질감 패브릭이라 옷 먼지·반려동물 털이 결 사이에 잘 박히고, 커버 분리 세탁이 불가능해 음료 오염 시 부분 클리닝만 가능함'
    ],
    checks: [
      '리뷰 검증: 등받이 높이 68cm(좌석 높이 43cm) 저상형에 헤드레스트가 없어 목까지 기대며 자거나 장시간 바른 자세 노트북 작업용으론 부적합',
      '유지관리: 돌돌이·패브릭 브러시 상시 관리가 필요하며, 오염 방지를 위해 블랭킷이나 별도 커버를 덧대어 쓰는 사용자가 많음',
      '바닥 보호: 약 15kg 하중이 5개 다리 끝에 실려 회전·이동 시 마루·장판 미세 긁힘이 생기므로 다리 밑 펠트 패드나 러그 병용 권장'
    ],
    tones: ['walnut-vintage', 'sage-terracotta', 'steel-modern', 'butter-pastel'],
    styles: ['감성 빈티지', '컬러 포인트', '포근 내추럴'],
    pairIds: ['washable-short-carpet', 'ikea-gladom'],
    goodLine: '폭 63cm 콤팩트 풋프린트와 5발 회전 베이스로 좁은 방에서도 안정적인 1인 라운지 체어',
    checkLine: '커버 분리 세탁 불가·골덴 먼지 끼임·목받침 없는 68cm 저상형 등받이 확인 필요',
    altName: '이케아 쇠데르함 1인용(커버 분리 세탁 가능) 또는 뒤블링에 + 워셔블 단모 러그',
    altSearchKeyword: '이케아 뒤블링에 회전 암체어'
  },
  {
    id: 'liftup-sofa-table',
    brand: 'OHOUSE / LIVING',
    name: '원룸 수납형 리프트업 소파 테이블 (거실 좌탁 겸용)',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '7~16만 원대',
    chips: ['수납+식탁 겸용', '힌지 삐걱·수평', '내릴 때 손끼임 주의'],
    oneLiner: '상판 아래 수납과 소파 위 식사·노트북 작업을 한 번에 해결하지만, 저가 스프링 힌지는 쾅 닫히며 손끼임 위험이 있고 오래 쓰면 좌우 수평 틀어짐·삐걱거림이 생김.',
    specs: { dust: 2, deposit: 2, trouble: 4 },
    pros: [
      '상판을 몸 쪽으로 당겨 올릴 수 있어 좁은 원룸에서 별도 식탁·책상 없이도 소파나 매트리스 위에서 허리 굽힘 없이 식사·노트북 작업 가능',
      '상판 하부 통수납 공간에 멀티탭·리모컨·충전기·노트북을 가려 보관할 수 있어 거실·원룸 시야 정리에 유리'
    ],
    cautions: [
      '하부 수납함과 철제 리프트 하드웨어가 들어가 자체 무게가 무거워 바닥 청소 시 혼자 밀기 어렵고, 상판을 올린 채 끝단에 하중이 쏠리면 앞으로 기울 위험이 있음'
    ],
    checks: [
      '리뷰 검증: 7~10만 원대 저가 스프링 힌지는 닫힐 때 쾅 내려앉아 손가락 끼임 사고가 잦으므로 천천히 닫히는 유압 댐퍼 적용 여부 필수 확인',
      '유지관리: 조립 공차나 사용 중 볼트 풀림으로 상판 좌우 단차·삐걱거림이 생기기 쉬워 3~6개월마다 볼트 재조임 및 관절 부위 윤활 관리 권장',
      '치수·바닥 체크: 소파·침대 좌석 높이 대비 상판 상승 높이를 실측해야 허리·팔이 편하며, 무거운 본체 이동 시 장판·마루 긁힘 방지 펠트 패드 필수'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['cable-organizer-box', 'ikea-klippan'],
    goodLine: '상판 하부 숨은 수납과 소파 앞 식사·작업 높이를 동시에 채우는 원룸 다기능 테이블',
    checkLine: '유압 댐퍼(손끼임 방지)·힌지 수평 볼트 주기적 점검 및 상판 상승 높이 실측 필수',
    altName: '유압 댐퍼 탑재 리프트업 테이블 (기사 설치 옵션) 또는 접이식 원형 식탁',
    altSearchKeyword: '유압 댐퍼 리프트업 소파 테이블'
  },
  {
    id: 'ikea-bjorkasen-stand',
    brand: 'IKEA',
    name: '이케아 비에르크오센(BJÖRKÅSEN) 노트북 스탠드',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '3~4만 원대',
    chips: ['높이·각도 조절', '외발 기둥 흔들림', '상판 폭 46cm 협소'],
    oneLiner: '소파·침대 밑으로 ㄷ자 다리를 밀어 넣고 90도로 접어 보관하기 좋지만, 외발 기둥 구조라 강한 타이핑 시 흔들림이 있고 폭 46cm라 마우스 공간이 좁음.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '폭 46×깊이 35cm, 높이 60~70cm 조절과 상판 최대 90도 접이식 구조 덕분에 소파·침대 옆에서 쓰고 틈새에 세워 보관하기 좋음',
      '에폭시 파우더코팅 스틸 상판(최대 하중 12kg)이라 자석 부착이 가능하고, 측면 기둥에 폴리프로필렌 컵홀더가 기본 포함됨'
    ],
    cautions: [
      '바닥에서 한쪽 기둥으로만 지지하는 외발 구조와 다단 경첩 유격 탓에 키보드를 세게 치거나 필기할 때 상판 미세 흔들림이 체감됨'
    ],
    checks: [
      '리뷰 검증: 상판 폭 46×깊이 35cm로 태블릿·소형 노트북 단독 사용엔 적당하나 15인치 이상 노트북과 마우스를 함께 두기엔 폭이 좁음',
      '치수 체크: ㄷ자 하단 프레임을 소파·침대 아래로 밀어 넣으려면 가구 하단 바닥 여유 높이를 먼저 실측해야 몸에 바짝 당겨 쓸 수 있음',
      '조작·컵홀더: 높이·각도 조절 시 양쪽 버튼을 동시에 눌러야 해 잦은 조절은 번거로우며, 기본 컵홀더는 굵은 대용량 텀블러 수납이 좁음'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['ikea-klippan', 'corduroy-beanbag-1p'],
    goodLine: '높이 60~70cm 조절과 90도 접이식 틈새 보관이 가능한 3만 원대 스틸 노트북 스탠드',
    checkLine: '외발 기둥 흔들림과 46cm 좁은 상판 폭 및 소파 하단 틈 높이 확인 필수',
    altName: '이케아 글라돔(GLADOM) 또는 4발 이동식 사이드 테이블',
    altSearchKeyword: '이케아 비에르크오센 노트북 스탠드'
  },
  {
    id: 'ikea-sortera-bin',
    brand: 'IKEA',
    name: '이케아 소르테라(SORTERA) 적층 분리수거함 (37L · 60L)',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '2~3만 원대 (개당)',
    chips: ['앞접이 적층 수납', '깊이 55cm 돌출', '완전 밀폐 아님'],
    oneLiner: '앞쪽 접이식 뚜껑 덕에 2단으로 쌓은 채 버리기 편하지만, 앞뒤 깊이가 55cm로 길어 좁은 복도에선 튀어나오고 반밀폐라 세척 안 한 용기 냄새가 새어 나옴.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '폴리프로필렌(PP) 소재에 앞쪽 절반이 꺾여 열리는 뚜껑 구조라 2단으로 쌓아둔 상태에서도 플라스틱·캔·종이를 간편하게 투입 가능',
      '폭 39~41×깊이 55cm 바닥 면적이 동일하고 높이만 28cm(37L)·45cm(60L)로 나뉘어 주방·다용도실 규격에 맞춰 조합하기 쉬움'
    ],
    cautions: [
      '앞뒤 깊이 55cm가 좁은 원룸 복도·싱크대 옆에선 꽤 깊게 돌출되며, 고무 패킹 없는 반밀폐 뚜껑이라 잔여 음료·음식물이 남으면 냄새가 새어 나옴'
    ],
    checks: [
      '리뷰 검증: 제조사·실사용 기준 안전 적층은 최대 2개까지이며, 아래칸에 유리병 등 무거운 품목을 과적하면 뚜껑 결합부가 뻑뻑해지거나 변형됨',
      '비닐·청소 관리: 전용 내부 비닐 고정 링이 없어 일반 봉투가 안으로 미끄러지기 쉬워 대형 키친백·고무밴드 고정과 캔·페트병 세척 후 투입 필수',
      '사용 동선: 아래칸 통을 통째로 비우거나 속비닐을 교체할 때는 위칸 통을 들어 내려야 하므로 상단 여유 공간과 55cm 깊이 실측 필요'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['door-hook-foodbin', 'pedal-stainless-bin'],
    goodLine: '쌓아둔 채 앞뚜껑만 열어 버리는 폭 39~41cm 적층형 PP 분리수거함',
    checkLine: '깊이 55cm 돌출 치수·최대 2단 적층·반밀폐 냄새 방지용 세척 투입 확인 필요',
    altName: '슬림 2단 스윙 도어형 분리수거함 (폭 28~30cm) 또는 창신리빙 프랑코',
    altSearchKeyword: '이케아 소르테라 분리수거함 37L 60L'
  },
  {
    id: 'ikea-snidad-basket',
    brand: 'IKEA',
    name: '이케아 스니다드(SNIDAD) 라탄 수납 바구니',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '4~5만 원대',
    chips: ['내추럴 포인트', '라탄 가시·부스러기', '습기 곰팡이 주의'],
    oneLiner: '바닥에 두기만 해도 따뜻한 원목·내추럴 분위기를 살려주는 넉넉한 바구니지만, 천연 등나무 특성상 잔가시·부스러기와 습기 많은 방 곰팡이에 주의해야 함.',
    specs: { dust: 4, deposit: 1, trouble: 2 },
    pros: [
      '직경 약 54×높이 39cm의 넉넉한 용량과 양쪽 손잡이 덕분에 어지러진 담요·쿠션·세탁물을 한 번에 담아 방 시야를 깔끔하게 정리 가능',
      '수작업 엮임 천연 라탄 소재라 원룸 화이트·오크 톤 인테리어에 따뜻한 소재감 포인트 소품으로 활용도가 높음'
    ],
    cautions: [
      '천연 등나무 표면에 날카로운 잔가시나 마른 줄기 부스러기가 나올 수 있어 니트·스타킹이나 얇은 패브릭 보관 시 올 뜯김 주의가 필요함'
    ],
    checks: [
      '리뷰 검증: 구입 직후 천연 라탄 특유의 훈증·풀 냄새가 수일간 남을 수 있어 1~2일 통풍 환기 후 실내 배치를 권장',
      '습기·먼지 관리: 물세탁이 불가하며 욕실 앞·결로 벽면 등 습한 바닥에 바로 두면 곰팡이가 피기 쉬우므로 마른 수건 닦기 및 건조 관리 필수',
      '사용 팁: 옷·이불 보관용으로 쓸 때는 내부에 면 파우치나 린넨 천을 한 겹 깔아야 라탄 가시에 옷감이 상하지 않음'
    ],
    tones: ['oak-natural', 'white-minimal', 'sage-terracotta', 'butter-pastel'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['washable-short-carpet', 'foldable-laundry-basket'],
    goodLine: '담요·쿠션을 한 번에 가리고 따뜻한 질감을 더하는 대형 천연 라탄 바구니',
    checkLine: '라탄 잔가시 올 뜯김 방지용 내피 패브릭과 습기·곰팡이 통풍 관리 필수',
    altName: '면 로프 워셔블 바스켓 또는 폴딩 패브릭 빨래바구니 (올 뜯김 없음)',
    altSearchKeyword: '면 로프 대형 수납 바구니'
  },
  {
    id: 'ikea-tolkning-bench',
    brand: 'IKEA',
    name: '이케아 톨크닝(TOLKNING) 라탄 수납 벤치 / 스툴',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '7~12만 원대',
    chips: ['의자+내부 수납', '상판 들기 번거로움', '장시간 착석 비추'],
    oneLiner: '현관이나 침대 발치에서 앉는 용도와 이불·잡동사니 수납을 동시에 해결하지만, 상판 위에 소품이 올라가면 안쪽 물건 꺼내기가 번거롭고 딱딱해 오래 앉긴 불편함.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '벤치·스툴 좌석과 내부 수납함을 하나로 합쳐 좁은 원룸이나 현관에서 신발 착화용 겸 계절 패브릭 보관함으로 공간 절약에 유리',
      '스틸 프레임과 천연 라탄 엮임 조합이라 좁은 방에서도 묵직하게 답답하지 않고 카페 같은 포근한 포인트를 만듦'
    ],
    cautions: [
      '등받이와 쿠션이 없는 딱딱한 상판 구조라 책상·식탁의 주 의자로 장시간 앉기엔 허리·엉덩이 피로가 큼'
    ],
    checks: [
      '리뷰 검증: 뚜껑을 위로 들어 열어 쓰는 방식이므로 상판 위에 화분·트레이·옷을 올려두면 매번 치우고 열어야 해 수납 접근성이 떨어짐',
      '소재·바닥 체크: 라탄 표면 틈새 먼지 청소 시 브러시 청소기 사용 권장 및 현관·마루 긁힘 방지를 위해 다리 밑 펠트 패드 부착 필수',
      '조립 체크: 스틸 프레임과 라탄 패널 체결 시 나사 구멍 유격을 먼저 가조립으로 맞춘 뒤 최종 조여야 흔들림이 줄어듦'
    ],
    tones: ['oak-natural', 'white-minimal', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['ikea-nesna', 'walnut-bedside-nightstand'],
    goodLine: '현관·침대 발치에서 간이 의자와 숨은 수납을 한 번에 해결하는 2-in-1 벤치',
    checkLine: '상판 적재 시 내부 수납 접근성 저하 및 딱딱한 좌판 착석감 확인 필요',
    altName: '앞열림 서랍형 수납 스툴 또는 푹신한 부클레 원형 스툴',
    altSearchKeyword: '앞열림 수납 벤치 스툴'
  },
  {
    id: 'ikea-skubb-box',
    brand: 'IKEA',
    name: '이케아 스쿠브(SKUBB) 침대밑·옷장 패브릭 수납케이스',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '1~2만 원대',
    chips: ['19cm 슬림 보관', '물세탁 불가', '속 비면 각 무너짐'],
    oneLiner: '침대 밑이나 옷장 상단에 쏙 들어가는 19cm 낮은 높이와 가벼운 무게가 장점이지만, 물세탁이 안 되고 내용물이 비면 흐물거리며 장기 밀폐 방습에는 약함.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '대표 대형 기준 폭 69×깊이 55×높이 19cm로 좁은 원룸 침대 밑이나 행거 상단 틈새에 계절 이불·니트를 납작하게 숨기기 좋음',
      '지퍼 3면 개방 구조와 전면 손잡이가 있어 꺼내지 않고도 내용물 확인·인출이 쉽고, 안 쓸 때는 접어 1~2cm 두께로 보관 가능'
    ],
    cautions: [
      '내부 지지판(PP)과 폴리에스테르 코팅 구조 탓에 세탁기 물세탁이 불가능하며, 젖은 걸레로 닦은 뒤 완전히 말리지 않으면 꿉꿉함이 남음'
    ],
    checks: [
      '리뷰 검증: 하드 플라스틱 리빙박스와 달리 측면 보강판 힘이 약해 내용물을 70% 이상 채우지 않으면 형태가 구겨지거나 쌓기 어려움',
      '내구성·습기 관리: 무거운 책·가전을 넣고 침대 밑에서 자주 끌어당기면 앞면 손잡이 박음질이 해어질 수 있고, 완전 밀폐가 아니므로 제습제 동봉 필수',
      '치수 체크: 내 침대 프레임 하단 지상고(예: 18cm 이하 저상형 여부)를 먼저 재고 19cm 높이가 통과하는지 확인 필요'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['underbed-sealed-box', 'dehumidifier-mini-closet'],
    goodLine: '침대 밑·옷장 위 죽은 틈새에 계절 이불을 가볍게 숨기는 가성비 패브릭 보관함',
    checkLine: '물세탁 불가·속 비면 각 무너짐·습기 취약(밀폐형 필요 시 PP 리빙박스 권장)',
    altName: '투명/반투명 PP 바퀴형 침대밑 밀폐박스 (물세척·적층 가능)',
    altSearchKeyword: '침대밑 밀폐 바퀴 리빙박스 19cm'
  },
  {
    id: 'ikea-bekvam-stepstool',
    brand: 'IKEA',
    name: '이케아 베크벰(BEKVÄM) 너도밤나무·자작나무 스텝스툴',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '3~4만 원대',
    chips: ['최대하중 100kg', '협탁·사다리 겸용', '논슬립 패드 권장'],
    oneLiner: '상단 손잡이 구멍과 100kg 튼튼한 하중으로 높은 수납장 오르기·침대 협탁·화분 스탠드로 두루 쓰이지만, 원목이라 묵직하고 매끈한 바닥엔 미끄럼 주의가 필요.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '폭 43×깊이 39×높이 50cm 규격과 최대 하중 100kg 견고한 원목 프레임 덕분에 1인 가구 높은 수납장 정리용 발판과 침대 옆 협탁을 겸함',
      '무도장 원목 마감이라 그대로 쓰면 내추럴 인테리어에 어울리고, 취향에 맞게 스테인·바니시 커스텀 도색도 가능'
    ],
    cautions: [
      '무거운 자작·너도밤나무 원목 덩어리라 가벼운 플라스틱 스툴처럼 한 손으로 휙 들고 옮기기엔 다소 묵직함'
    ],
    checks: [
      '리뷰 검증: 강마루나 장판·타일 바닥 위에서 발판으로 올라설 때 원목 다리 바닥이 미끄러질 수 있으므로 다리 밑 논슬립 실리콘 패드 부착 권장',
      '유지관리: 조립 후 수개월간 체중이 실리다 보면 목재 수축·진동으로 나사가 살짝 풀려 삐걱거릴 수 있어 주기적인 육각렌치 재조임 필요',
      '오염 관리: 무도장 원목 버전을 협탁이나 주방용으로 쓸 경우 커피·물 얼룩이 바로 스며들 수 있어 코스터 사용이나 투명 바니시 마감 추천'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage'],
    styles: ['포근 내추럴', '깔끔 미니멀'],
    pairIds: ['ikea-nesna', 'walnut-bedside-nightstand'],
    goodLine: '사다리 발판·침대 협탁·간이 스툴 1석3조로 오래 쓰는 100kg 내구성 원목 스툴',
    checkLine: '원목 자체 무게감과 매끈한 바닥 미끄럼 방지용 논슬립 패드 부착 확인 필요',
    altName: '슬림 2단 알루미늄 접이식 사다리 스툴 (초경량 보관용)',
    altSearchKeyword: '초경량 접이식 2단 스텝스툴'
  },
  {
    id: 'ikea-runnen-deck',
    brand: 'IKEA',
    name: '이케아 룬넨(RUNNEN) 베란다 조립마루 (9개입)',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '3~5만 원대 (0.81㎡)',
    chips: ['무타공 베란다 변신', '하부 먼지 청소 난이도', '아카시아 오일 관리'],
    oneLiner: '접착제 없이 딸깍 끼워 칙칙한 베란다 타일을 30분 만에 카페 바닥으로 바꾸지만, 틈새 아래 쌓인 머리카락·먼지 청소 시 마루를 다 뜯어야 하고 원목은 관리 필요.',
    specs: { dust: 4, deposit: 2, trouble: 4 },
    pros: [
      '30×30×두께 2cm 모듈을 클릭식으로 연결하는 무타공 방식이라 전월세 퇴실 시 100% 원상복구 후 다음 집으로 그대로 가져갈 수 있음',
      '차가운 베란다 시멘트·타일 냉기를 차단해 맨발 출입과 세탁기·건조대 앞 보행감을 크게 높여줌'
    ],
    cautions: [
      '하단 배수용 플라스틱 격자가 바닥에서 떠 있어 머리카락·모래·벌레·습기 찌꺼기가 타일 밑에 쌓이며, 완벽 청소 시 연결을 통째로 분해해야 함'
    ],
    checks: [
      '리뷰 검증: 아카시아 원목형은 직사광선·빗물 노출 시 회색 변색과 갈라짐이 빨리 와 연 1~2회 목재 오일스테인 관리가 필요(귀찮으면 WPC/플라스틱형 권장)',
      '시공 체크: 베란다 배수구·모서리 기둥에 딱 맞추려면 끝부분 플라스틱 베이스와 나무를 톱·전지가위로 직접 재단해야 해 작업 시간·분진이 발생',
      '실측 필수: 베란다 방문·샷시 문틀 하단 개폐 간섭이 없는지 2cm 두께 여유 높이를 먼저 확인 후 면적(가로×세로÷0.81) 계산 필수'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'steel-modern'],
    styles: ['포근 내추럴', '모던·스틸'],
    pairIds: ['hard-diatomite', 'drain-hair-catcher'],
    goodLine: '본드 없이 깔고 이사 갈 때 떼어가는 30×30cm 무타공 베란다 조립 데크타일',
    checkLine: '하부 이물질 대청소 시 전체 해체 번거로움 및 원목형 오일 관리·문턱 2cm 실측 필수',
    altName: '이케아 룬넨 플라스틱(WPC)형 또는 물청소 쉬운 30×30 코일 베란다 매트',
    altSearchKeyword: '물빠짐 코일 베란다 매트'
  },
  {
    id: 'desker-3tier-drawer',
    brand: 'DESKER',
    name: '데스커(DESKER) 3단 슬림 이동서랍 (잠금장치 포함)',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '12~16만 원대',
    chips: ['폭 30cm 슬림', '완제품 배송·잠금', '대형 파일 내경 협소'],
    oneLiner: '1200폭 책상 아래에 쏙 들어가 다리 공간을 안 뺏고 완제품 배송·잠금까지 되지만, 폭 30cm 슬림 규격이라 두꺼운 노트북 파우치나 큰 서류함 수납엔 좁음.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '가로 약 30cm 슬림폭으로 1200mm 원룸 책상 하부에 넣어도 의자·무릎 공간을 넉넉히 남기며, 완제품(바퀴·손잡이만 결합) 배송이라 조립 스트레스가 없음',
      '일괄 잠금장치와 하단 전도 방지용 보조 바퀴가 달려 있어 서랍을 꽉 열어 젖혀도 앞으로 쏠리거나 뒤집힐 위험이 낮음'
    ],
    cautions: [
      '슬림형 특성상 서랍 내부 실제 폭이 약 23cm대라 부피 큰 멀티탭·A4 바인더 파일·대형 노트북은 가로 방향 수납이 제한될 수 있음'
    ],
    checks: [
      '리뷰 검증: 3~4만 원대 저가 철제 서랍 대비 철판 두께와 레일 주행감이 안정적이나, 수년 사용 시 레일 윤활 점검 및 가격대 체감 고려 필요',
      '치수·책상 호환: 내 책상 하단 가로빔·프레임 안쪽 높이를 재어 이동서랍 전체 높이가 간섭 없이 들어가는지 먼저 체크',
      '바닥 보호: 무거운 내용물을 채운 상태로 바퀴 잠금을 푼 채 장판 위를 자주 굴리면 바퀴 자국이 눌릴 수 있으므로 위치 확정 후 앞바퀴 스토퍼 고정 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['desker-desk', 'cable-organizer-box'],
    goodLine: '1200 책상 다리 공간을 살려주고 전도 방지 바퀴까지 갖춘 완제품 3단 슬림 서랍',
    checkLine: '내부 유효 폭(슬림형 약 23cm) 확인 및 책상 하단 프레임 높이 간섭 실측 필요',
    altName: '이케아 헬메르 6단 철제 서랍 (저예산) 또는 폭 40cm 일반형 3단 이동서랍',
    altSearchKeyword: '데스커 3단 슬림 이동서랍'
  },
  {
    id: 'muji-soft-box',
    brand: 'MUJI',
    name: '무인양품(MUJI) 폴리에스테르 면마 혼방 소프트박스 (각·원형)',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '1~2만 원대',
    chips: ['접이식 선반 맞춤', '속 비면 흐물거림', '세탁 불가·먼지'],
    oneLiner: '무인양품 선반이나 행거 칸 규격에 딱 맞고 안 쓸 땐 납작하게 접을 수 있지만, 내부가 비면 각이 무너지고 물세탁이 안 되며 오픈형은 위쪽 먼지가 쌓임.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '가벼운 폴리에스테르 면마 혼방 소재에 손잡이가 있어 옷장·선반 위에서 바스켓처럼 꺼내기 편하고, 미사용 시 납작하게 접어 보관이 쉬움',
      '차분한 베이지·아이보리 패브릭 질감 덕분에 플라스틱 박스 특유의 생활감 없이 방 톤을 부드럽게 통일해 줌'
    ],
    cautions: [
      '안쪽 코팅과 부드러운 직물 구조 때문에 통째로 물세탁·건조기 사용이 불가능하며, 겉면 직조 틈새에 잔먼지·반려동물 털이 잘 붙음'
    ],
    checks: [
      '리뷰 검증: 단단한 지지 프레임이 없는 소프트 구조이므로 내용물을 꽉 채워 넣지 않으면 옆면이 안으로 주저앉아 각이 살지 않음',
      '먼지 차단 체크: 상단 오픈형 모델은 위에 먼지가 그대로 유입되므로 장기 옷·이불 보관 시에는 뚜껑 일체형 모델 선택 또는 선반 내부 배치 권장',
      '적재 주의: 직물 박스 위에 무거운 상자를 2단 이상 직접 쌓으면 형태가 찌그러지므로 반드시 선반 칸별 단독 수납용으로만 활용 필요'
    ],
    tones: ['oak-natural', 'white-minimal', 'butter-pastel'],
    styles: ['포근 내추럴', '깔끔 미니멀'],
    pairIds: ['muji-pp-drawer', 'vacuum-storage-bags'],
    goodLine: '선반 칸에 부드럽게 맞춰 넣고 안 쓸 땐 납작하게 접는 베이지 패브릭 수납함',
    checkLine: '물세탁 불가·내용물 적으면 각 무너짐·상부 오픈형 먼지 유입 확인 필요',
    altName: '무인양품 부드러운 폴리에틸렌 케이스 (물세척 가능 · 형태 유지)',
    altSearchKeyword: '무인양품 폴리에틸렌 케이스 뚜껑'
  },
  {
    id: 'ikea-satsumas-stand',
    brand: 'IKEA',
    name: '이케아 사츠마스(SATSUMAS) 대나무·스틸 화분스탠드',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '4~6만 원대',
    chips: ['플랜테리어 포인트', '단당 5kg 하중 제한', '대나무 물기 변색'],
    oneLiner: '계단식 높낮이로 햇빛이 잘 들게 화분을 층별로 배치하기 좋지만, 선반당 5kg 하중 제한이 있어 무거운 대형 토분엔 약하고 대나무 다리는 물 튐 방치 시 변색됨.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '분체도장 스틸 화분 받침과 대나무 다리 조합으로 좁은 창가·베란다 앞에서도 수직으로 화분을 여러 개 올려 플랜테리어 포인트를 내기 좋음',
      '깊이가 깊지 않고 다리가 가늘어 4~6평 원룸 바닥 시야를 크게 가리지 않으며, 식물 외 가벼운 오브제·무드등 진열대로도 활용 가능'
    ],
    cautions: [
      '선반 1칸당 최대 하중이 약 5kg으로 제한되고 바닥 지지 폭이 좁은 편이라 무거운 흙·도자기 대형 화분을 올리거나 반려동물이 치면 전도 위험이 있음'
    ],
    checks: [
      '리뷰 검증: 물주기 후 젖은 대나무 다리 이음새를 방치하면 얼룩·곰팡이가 생기므로 반드시 방수 물받침 사용 및 물 튐 즉시 닦기 필수',
      '안전 체크: 고양이나 반려견이 있는 방에선 하단 무거운 화분을 낮게 두고, 가능한 벽면에 밀착 배치해 흔들림·넘어짐을 막아야 함',
      '치수·수량: 지름 큰 사각·대형 화분보다 직경 14~20cm 중·소형 화분 위주 배치에 적합함'
    ],
    tones: ['oak-natural', 'white-minimal', 'sage-terracotta'],
    styles: ['포근 내추럴', '깔끔 미니멀'],
    pairIds: ['terracotta-planter-set', 'plant-grow-led-stand'],
    goodLine: '좁은 창가에서도 화분을 층별로 올려 햇빛과 시야를 살리는 대나무 스탠드',
    checkLine: '선반당 5kg 하중 한계·대나무 다리 물기 변색 방지 물받침 및 전도 주의',
    altName: '올스틸 방수 3단 화분선반 (녹·변형 없음) 또는 사츠마스 + 규조토 물받침',
    altSearchKeyword: '이케아 사츠마스 화분스탠드'
  },
  {
    id: 'plant-grow-led-stand',
    brand: 'LIVING',
    name: '원룸 식물 생장등 LED 스탠드 (풀스펙트럼 · 타이머형)',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '2~6만 원대',
    chips: ['저채광 플랜테리어', '강한 눈부심·발열', '자동 타이머 필수'],
    oneLiner: '해가 덜 드는 북향·저층 원룸에서도 식물을 죽이지 않게 돕지만, 직광 수준으로 눈이 부셔 침실에선 시각적 피로가 크고 저가 헤드는 장시간 발열이 심함.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '해가 짧은 원룸 북향·복도형 창가에서도 몬스테라·올리브나무·허브류 광합성을 보충해 잎 처짐·웃자람을 줄여줌',
      '보라색 핑크광 대신 자연광에 가까운 3500K~4000K 풀스펙트럼 주백색 제품을 고르면 일반 간접 스탠드처럼 방 톤을 덜 해침'
    ],
    cautions: [
      '식물 성장용 높은 광량(PPFD) 때문에 시선 높이에 노출되면 매우 눈부시고, 방 한가운데 두면 원룸 전체가 식물공장처럼 차가워 보일 수 있음'
    ],
    checks: [
      '리뷰 검증: 내장 4h/8h/12h 자동 반복 타이머가 없는 저가 모델은 출퇴근마다 켜고 끄기 번거로워 방치하기 쉬움(리모컨·타이머 탑재 여부 필수)',
      '발열·전선 체크: 1~2만 원대 얇은 클립형은 LED 헤드 발열과 집게 고정력 약화가 잦으니 알루미늄 방열판 + 바닥 삼각대보다 책상·선반 레일형 고려',
      '눈부심 방지: 갓(전등갓) 깊이감이 있어 빛이 아래 화분으로만 모이는 디자인을 골라 침대 쪽 눈부심을 막아야 함'
    ],
    tones: ['white-minimal', 'sage-terracotta', 'oak-natural'],
    styles: ['포근 내추럴', '깔끔 미니멀'],
    pairIds: ['ikea-satsumas-stand', 'terracotta-planter-set'],
    goodLine: '북향·저층 원룸의 해 부족을 보완해 실내 식물을 살려주는 타이머 생장등',
    checkLine: '보라색 광원 회피(3500~4000K 권장)·직접 눈부심 차단 갓 및 발열 체크 필수',
    altName: '4000K 갓형 스포트 식물등 (눈부심 차단) + 스마트 콘센트 타이머',
    altSearchKeyword: '갓형 식물 생장등 풀스펙트럼 4000K'
  },
  {
    id: 'terracotta-planter-set',
    brand: 'DECO',
    name: '테라코타 토분 + 방수 세라믹 물받침 세트',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '1~3만 원대',
    chips: ['과습 방지 통기성', '백화 현상(하얀 얼룩)', '물받침 없으면 장판 오염'],
    oneLiner: '흙이 숨을 쉬어 식물 뿌리 과습을 잘 막아주고 따뜻한 테라코타 색감을 더하지만, 겉면에 하얀 물때(백화)가 피고 물빠짐 구멍 아래 받침이 부실하면 장판·원목이 썩음.',
    specs: { dust: 2, deposit: 2, trouble: 2 },
    pros: [
      '토분 벽면의 미세 기공으로 수분과 공기가 순환해 실내 통풍이 부족한 원룸 초보 식집사도 뿌리 물러짐(과습) 실패를 크게 줄일 수 있음',
      '세이지·오크·화이트 방에서 흙빛 테라코타 질감 1점만 더해도 방 생기와 색 균형이 자연스럽게 살아남'
    ],
    cautions: [
      '통기성이 좋은 만큼 흙이 빨리 말라 여름철 급수 주기가 짧아지며, 충격에 약해 이동·청소 시 살짝만 부딪혀도 테두리가 깨지기 쉬움'
    ],
    checks: [
      '리뷰 검증: 물과 흙 미네랄이 벽면으로 스며 나오며 하얗게 얼룩(백화현상)이 생기는 것은 자연 현상이므로 깔끔함을 원하면 유약 도자기 커버를 겹쳐 사용(이중 화분)',
      '바닥·장판 보호: 토분 자체 밑바닥이 축축하게 젖어 PVC 장판 황변이나 원목 협탁 물얼룩을 만드므로 반드시 유약 코팅 물받침 + 규조토 코스터를 함께 까세요',
      '무게 체크: 물을 흠뻑 준 직후 토분은 체감 무게가 크게 늘어나므로 약한 유리·벽선반 위에는 소형 사이즈만 배치 권장'
    ],
    tones: ['sage-terracotta', 'oak-natural', 'white-minimal'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['ikea-satsumas-stand', 'hard-diatomite'],
    goodLine: '초보 식집사의 과습 실패를 줄이고 따뜻한 색 포인트를 주는 통기성 토분',
    checkLine: '장판·가구 물얼룩 막는 유약 물받침 필수 및 표면 하얀 백화 얼룩 관리 확인',
    altName: '저면관수 플라스틱 내화분 + 유약 도자기/라탄 커버팟 (백화·물얼룩 없음)',
    altSearchKeyword: '유약 세라믹 화분 물받침 세트'
  },
  {
    id: 'desk-mat-felt-vs-pu',
    brand: 'DESKER / LIVING',
    name: '데스크테리어 대형 데스크매트 (울 펠트 vs PU 가죽)',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '1~4만 원대',
    chips: ['데스크테리어 핵심', '펠트 커피 얼룩·보풀', 'PU 여름 끈적임·까짐'],
    oneLiner: '책상 위 키보드·마우스 구역을 정돈해 데스크테리어 완성도를 단숨에 올리지만, 울 펠트는 커피 얼룩과 보풀에 약하고 저가 PU 가죽은 여름 팔뚝 달라붙음·가장자리 까짐이 잦음.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '폭 800~900mm 대형 매트 한 장으로 책상 시트지 까짐·손목 시림·마우스 소음을 동시에 줄이고 키보드·모니터 구역을 시각적으로 정리해 줌',
      '화이트·오크 책상 위에 차콜 펠트나 모카 브라운 매트를 얹으면 케이블·소품이 흩어져 보이지 않는 데스크셋업 효과를 줌'
    ],
    cautions: [
      '펠트형은 음료·라면 국물을 한 번 흘리면 세탁·제거가 어렵고 팔꿈치 마찰 부위 보풀이 생기며, 저가 PU형은 여름철 땀이 차 팔뚝이 달라붙고 1년 내 테두리 갈라짐이 옴'
    ],
    checks: [
      '리뷰 검증: 방에서 식사+작업을 같은 책상에서 겸한다면 펠트 단독 대신 방수 물티슈로 바로 닦이는 천연 코르크·리놀륨 또는 양면 데스크매트가 관리상 압도적으로 편함',
      '게이밍·마우스 체크: 울 펠트 위에서는 마우스 브레이킹감이 커서 FPS·빠른 작업용 마우스는 별도 소형 게이밍 패드를 겹치거나 매끈한 원단형 선택 필요',
      '치수 실측: 내 책상 깊이(600mm vs 700mm) 대비 400mm 깊이 매트가 모니터 받침대 발과 겹치지 않는지 먼저 재보세요'
    ],
    tones: ['steel-modern', 'oak-natural', 'walnut-vintage', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀', '포근 내추럴'],
    pairIds: ['desker-desk', 'desk-under-tray'],
    goodLine: '키보드 타건 소음을 줄이고 책상 시트지 보호·시야 정돈을 한 번에 잡는 데스크셋업 매트',
    checkLine: '식사 겸용 시 펠트 얼룩·보풀 주의, 저가 PU 여름 끈적임(코르크/방수형 고려)',
    altName: '방수 양면 매트(식사+작업 겸용) 또는 논슬립 뒷면 모직 펠트 매트',
    altSearchKeyword: '방수 데스크매트 양면 800x400'
  },
  {
    id: 'ikea-lack-table',
    brand: 'IKEA',
    name: '이케아 라크(LACK) 보조테이블 55×55',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '1~2만 원대',
    chips: ['1만 원대 초경량', '종이 벌집 심재(10kg 한계)', '물기 부풀음·나사 헛돔'],
    oneLiner: '1만 원대 가격과 초경량 무게로 자취방 협탁·소품대로 쓰기 좋지만, 속이 종이 벌집(허니콤) 심재라 10kg 이상 하중이나 젖은 컵 물기를 방치하면 쉽게 부풀고 꺼짐.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '가로·세로 55×55cm(높이 45cm) 컴팩트 규격에 1만 원대 초가성비로 침대 옆 협탁이나 소품·조명 거치대로 부담 없이 배치할 수 있음',
      '무게가 매우 가볍고 다리 4개를 돌려서 결합하는 단순 구조라 혼자서도 10분 이내에 조립하고 방 배치를 바꾸기 쉬움'
    ],
    cautions: [
      '상판 내부가 재생 종이 벌집 구조이고 표면이 페이퍼 포일(시트지) 마감이라 최대 하중 10kg을 넘기거나 물기가 스며들면 복구 불가 수준으로 부풀어 오름'
    ],
    checks: [
      '리뷰 검증: 다리 나사를 전동드릴로 강하게 조이면 내부 종이·파티클보드 나사산이 망가져 헛돌기 쉬우므로 손드라이버로 적정 힘까지만 체결 필요',
      '유지관리: 시트지 모서리 틈으로 음료·얼음물 결로가 스며들면 상판이 들뜨므로 차가운 컵이나 화분 아래 반드시 방수 코스터·트레이 받침 사용',
      '안전·하중: 밟고 올라서거나 전자레인지·무거운 가전을 올리면 상판 함몰 위험이 크며, 사용 중 다리 풀림 시 주기적 재조임 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['ikea-fado', 'ikea-lersta'],
    goodLine: '1만 원대 초경량 55×55 협탁으로 혼자 10분 만에 조립해 가볍게 쓰는 보조테이블',
    checkLine: '속이 빈 종이 벌집 심재(10kg 한계)·전동드릴 나사 헛돔·시트지 물기 부풀음 주의',
    altName: '이케아 글라돔(GLADOM) 철제 트레이테이블 (물기 변형 없음)',
    altSearchKeyword: '이케아 글라돔 트레이테이블'
  },
  {
    id: 'ikea-neiden-bed',
    brand: 'IKEA',
    name: '이케아 네이덴(NEIDEN) 원목 침대프레임',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '7~11만 원대 (갈빗살 별매)',
    chips: ['가성비 생소나무 원목', '갈빗살 별매·규격 차이', '마찰 삐걱거림 소음'],
    oneLiner: '10만 원 안팎으로 소나무 원목 침대를 들일 수 있지만, 루뢰위 갈빗살이 별도 판매라 추가 비용이 붙고 한국 슈퍼싱글 매트리스 규격 불일치와 목재 마찰 삐걱거림이 잦음.',
    specs: { dust: 2, deposit: 1, trouble: 4 },
    pros: [
      '이케아 원목 침대 중 가장 진입 장벽이 낮은 가격대로, 낮은 헤드보드와 간결한 프레임 덕분에 좁은 자취방에서도 시야가 답답하지 않음',
      '무도장 소나무 원목 특유의 내추럴한 결을 그대로 살리거나 취향에 맞게 오일·스테인으로 셀프 마감하기 좋음'
    ],
    cautions: [
      '프레임 단품 가격에 갈빗살(LURÖY 등)과 매트리스가 포함되지 않으며, 한국 표준 슈퍼싱글(110×200cm)과 이케아 규격(90×200·140×200cm 등)이 달라 호환 실측이 필수'
    ],
    checks: [
      '리뷰 검증: 기본 루뢰위(LURÖY) 갈빗살이 프레임 지지대와 맞닿아 뒤척일 때마다 삐걱거리는 소음이 잦으므로 실리콘·부직포 테이프 보강 또는 뢴세트(LÖNSET) 권장',
      '치수·수납: 사제 매트리스 사용 시 프레임 내경과 매트리스 가로·세로 실측 비교가 필수이며, 하단 높이가 낮아 대형 수납박스 적재 공간은 좁은 편',
      '마감·안전: 무도장 생소나무라 조립 시 잔가시·손베임 주의 및 물기·음료 얼룩 스며듦 방지를 위한 표면 보호 마감 권장'
    ],
    tones: ['oak-natural', 'white-minimal', 'sage-terracotta'],
    styles: ['포근 내추럴', '깔끔 미니멀'],
    pairIds: ['zinus-mattress', 'ikea-skubb-box'],
    goodLine: '10만 원 안팎으로 소나무 원목 감성과 가벼운 저상형 구조를 맞추는 가성비 프레임',
    checkLine: '루뢰위 갈빗살 별매 비용·한국 SS 매트리스 규격 불일치·마찰 삐걱거림 소음 주의',
    altName: '지누스 스마트베이스 철제 프레임 (한국 규격 호환·무소음) 또는 이케아 뢴세트 조합',
    altSearchKeyword: '이케아 네이덴 침대프레임 뢴세트'
  },
  {
    id: 'moving-tv-stand',
    brand: 'LIVING',
    name: '이동식 TV 스탠드 · 삼탠바이미 거치대 (바퀴형)',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '5~10만 원대 (거치대 단독)',
    chips: ['벽 타공 없는 이동 시청', 'VESA·하중 규격 확인', '무거운 하판 장판 눌림'],
    oneLiner: '벽에 못을 박지 않고 43인치 이하 스마트 모니터나 TV를 침대·책상 앞으로 옮겨 보기 좋지만, 전도 방지용 무거운 철제 하판 때문에 약한 원룸 장판에 바퀴 눌림 자국이 남기 쉬움.',
    specs: { dust: 2, deposit: 2, trouble: 3 },
    pros: [
      '전세·월세 원룸에서 벽 타공 없이 침대·소파·식탁 동선에 맞춰 피벗(세로/가로)·틸트·높이 조절로 대형 화면을 유연하게 활용할 수 있음',
      'TV 장식장을 따로 두지 않아도 되어 바닥 차지 면적이 줄어들고 방이 넓어 보이는 효과가 큼'
    ],
    cautions: [
      '무선 배터리 제품이 아니므로 전원 콘센트선과 멀티탭 동선이 항상 따라다니며, 하단 무게추 베이스(8~15kg+)가 무거워 문턱 이동이 버겁고 장판 찢김 위험이 있음'
    ],
    checks: [
      '리뷰 검증: 보유 모니터·TV 뒷면 VESA 홀 규격(75×75·100×100·200×200mm)과 최대 적재 하중(12~15kg) 미달 시 추가 연장 브라켓 구매 필요',
      '바퀴·장판 보호: 저가 플라스틱 바퀴는 끌림 소음과 장판 손상을 유발하므로 우레탄 무소음 바퀴 탑재 여부 확인 및 하부 매트·러그 병행 권장',
      '흔들림·배선: 외발 기둥 구조 특성상 화면 터치나 침대 접촉 시 상단 미세 흔들림이 있으므로 기둥 볼트 체결 강화 및 기둥 내 선 정리 홀 활용 필수'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['cable-organizer-box', 'washable-short-carpet'],
    goodLine: '벽 타공 없이 원룸 어디든 43인치 이하 모니터·TV를 옮겨 보는 이동식 거치대',
    checkLine: 'VESA 규격·하중(12~15kg) 확인, 우레탄 바퀴·장판 눌림 방지 매트 및 전원선 길이 체크',
    altName: '우레탄 무소음 바퀴 + 버튼식 높이조절 VESA 200×200 호환 스탠드',
    altSearchKeyword: '이동식 TV 스탠드 우레탄 바퀴 삼탠바이미'
  },
  {
    id: 'over-toilet-rack',
    brand: 'LIVING',
    name: '무타공 변기 위 · 세탁기 상단 스틸 수납선반',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '1~7만 원대 (용도별 상이)',
    chips: ['죽은 공간 수직 수납', '수전·물내림 버튼 간섭', '습기 부식·탈수 흔들림'],
    oneLiner: '좁은 원룸 욕실 변기 위나 세탁기 상단을 타공 없이 수납장으로 살려주지만, 뒤쪽 급수 밸브·수전 돌출부와 프레임이 걸려 조립 불가 반품이 많고 저가 철제는 녹이 잘 씀.',
    specs: { dust: 2, deposit: 1, trouble: 4 },
    pros: [
      '욕실 수납장이 부족한 자취방에서 타일 타공 없이 변기 탱크 위나 세탁기 상단에 2~3단 선반을 세워 휴지·수건·세제 보관 공간을 확보함',
      '바닥 면적을 거의 추가로 쓰지 않고 수직 공간을 활용해 좁은 욕실·다용도실 동선을 정리해 줌'
    ],
    cautions: [
      '변기 뒤 앵글밸브·급수 호스, 비데 콘센트, 세탁기 벽면 수도꼭지(수전) 위치와 다리 프레임이 부딪혀 설치 자체를 못 하는 사례가 매우 흔함'
    ],
    checks: [
      '리뷰 검증: 설치 전 변기 탱크 뒤 벽면 여유(최소 3~5cm), 상단 물내림 버튼 높이, 벽면 수전 돌출 위치를 줄자로 실측해 도면과 대조 필수',
      '녹 방지 체크: 습기가 많은 욕실에선 저가 분체도장 철제 파이프 나사·용접부가 몇 달 내 부식되므로 STS304 스테인리스나 방수 코팅 소재 선택 권장',
      '진동·전도: 세탁기 탈수 진동이나 문 여닫힘에 선반이 흔들려 세제가 낙하할 수 있으므로 벽면 압착·흡착 고정 패드와 하단 수평 조절발 필수'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ikea-vesken-shelf', 'foldable-laundry-basket'],
    goodLine: '벽을 뚫지 않고 변기·세탁기 위 빈 공간을 2~3단 수납공간으로 살리는 스탠드 선반',
    checkLine: '수전·급수호스·물내림 버튼 간섭 실측 필수, 습기 녹(STS304 권장) 및 탈수 진동 흔들림 주의',
    altName: '올 스테인리스(STS304) 무타공 틈새 선반 또는 세탁기 전용 보강 앵글랙',
    altSearchKeyword: '스테인리스 무타공 변기 위 선반 304'
  },
  {
    id: 'folding-floor-chair',
    brand: 'LIVING',
    name: '각도조절 1인용 접이식 좌식 등받이 의자',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '2~5만 원대',
    chips: ['다단 각도·틈새 보관', '스펀지 꺼짐 철제 배김', '통세탁 불가·기어 마모'],
    oneLiner: '좁은 좌식 원룸에서 다단 각도로 편히 기대다 접어 두기 좋지만, 몇 개월 쓰면 쿠션 숨이 죽어 내부 철제 파이프가 몸에 배기고 저가 톱니 기어는 뒤로 풀리는 고장이 잦음.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '소파를 둘 여유가 없는 4~5평 좌식 원룸에서 5단~42단 등받이 각도를 조절해 독서·영상 시청·휴식 자세를 편하게 받쳐줌',
      '사용하지 않을 때는 일자로 완전히 펴서 침대 밑이나 벽 틈새에 얇게 밀어 보관하기 수월함'
    ],
    cautions: [
      '내부 철제 프레임·기어 위에 스펀지를 감싸 꿰맨 일체형 제품이 많아 통째 물세탁이 불가능하며, 엉덩이 부위 스펀지가 꺼지면 철제 배김이 심해짐'
    ],
    checks: [
      '리뷰 검증: 저가형 다단 톱니 기어는 기대어 체중을 자주 실으면 맞물림이 마모되어 뒤로 푹 꺾일 수 있으므로 내구성 검증된 기어·목재 프레임 확인',
      '세탁·위생: 오염 시 곰팡이와 냄새를 막기 위해 반드시 커버 지퍼 분리가 가능한 모델이나 물티슈 관리가 되는 방수 패브릭·코듀로이형 권장',
      '바닥·공간: 하단 지퍼·파이프가 장판을 긁거나 밀릴 수 있어 러그·방석 병행이 좋으며, 등받이를 눕힐 뒤쪽 여유 공간(40cm+) 확보 필요'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '깔끔 미니멀', '컬러 포인트'],
    pairIds: ['folding-floor-desk', 'washable-short-carpet'],
    goodLine: '좌식 테이블에 맞춰 다단 각도로 편하게 기대고 좁은 공간에 접어 두는 1인 좌식의자',
    checkLine: '스펀지 꺼짐 시 내부 철제 배김·기어 마모 꺾임 주의, 분리 세탁 커버 여부 확인 필수',
    altName: '분리형 세탁 커버 고밀도 폼 좌식의자 + 별도 메모리폼 방석 조합',
    altSearchKeyword: '커버 분리 세탁 각도조절 좌식의자'
  },
  {
    id: 'ikea-jonaxel-system',
    brand: 'IKEA',
    name: '이케아 요낙셀(JONAXEL) 4단 메쉬 바구니 수납장',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '4~7만 원대',
    chips: ['습기·통풍 강한 메쉬', '망치 타격 조립 소음', '먼지 유입·철제 마찰음'],
    oneLiner: '통풍이 뛰어나 습한 드레스룸·다용도실 수납에 강하지만, 부품을 망치로 쳐서 끼우는 조립 소음이 크고 레일이 없는 철제 바구니 구조라 여닫을 때 쇳소리·먼지 유입이 생김.',
    specs: { dust: 4, deposit: 1, trouble: 4 },
    pros: [
      '스틸 철망(메쉬) 구조라 통풍이 잘되고 수납물이 한눈에 보여 다용도실·드레스룸·옷장 내부 속옷·수건·세제 정리에 효율적임',
      '폭 25cm·50cm 등 다양한 모듈과 바퀴 옵션을 조합해 좁은 틈새 공간에 딱 맞춰 넣기 좋음'
    ],
    cautions: [
      '나사 체결 대신 프레임을 강하게 두드려 끼우는 방식이라 분해·재조립이 어렵고, 슬라이딩 레일이 없어 철제 프레임끼리 긁히는 마찰음이 발생함'
    ],
    checks: [
      '리뷰 검증: 조립 시 고무망치(또는 수건 덧대기)로 강하게 타격해야 결합되므로 공동주택에선 반드시 낮 시간 조립 및 바닥 매트 깔기 필수',
      '먼지·의류 보호: 사방이 뚫린 철망 틈으로 미세먼지가 쉽게 쌓이고 거친 도장에 니트·스타킹 올이 걸릴 수 있어 속정리함·파우치 병행 권장',
      '안정성: 상단이 뚫려 있어 위에 물건을 올리려면 별도 상판을 얹어야 하며, 단독 배치 시 좌우 흔들림이 있어 3~4단 이상은 평탄한 바닥·벽 밀착 배치 권장'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['divided-underwear-box', 'opaque-living-box-set'],
    goodLine: '습한 드레스룸·다용도실에서도 통풍이 잘되고 수납물이 한눈에 보이는 스틸 메쉬 서랍',
    checkLine: '망치 타격 조립 소음·레일 없는 철제 마찰음, 메쉬 먼지 유입 및 흔들림 주의',
    altName: '무인양품 PP 서랍장 (먼지 차단·무소음 조립) 또는 룸앤홈 철제 수납장',
    altSearchKeyword: '무인양품 PP 서랍장'
  },
  {
    id: 'ikea-kyrre-stool',
    brand: 'IKEA',
    name: '이케아 퀴레 · 쉬레(KYRRE) 자작나무 스툴',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '1~2만 원대 (공식 19,900원)',
    chips: ['가성비 스태킹 스툴', '3발 수평 흔들림', '장시간 착석 비추천'],
    oneLiner: '가볍고 겹쳐 보관하기 좋은 화장대·손님용 보조 스툴이지만, 3발 구조라 장판·러그 위에서 균형이 흔들리기 쉽고 등받이 없는 딱딱한 상판이라 메인 작업 의자로 쓰기엔 불편함.',
    specs: { dust: 1, deposit: 2, trouble: 2 },
    pros: [
      '공식가 19,900원의 부담 없는 가격대로 화이트·블랙·자작·그린 등 컬러 포인트나 침대 옆 간이 협탁, 화분 받침대로 두루 쓰기 좋음',
      '최대 하중 110kg을 지지하는 자작나무 베니어 구조이며 사용하지 않을 때 위로 포개어(스태킹) 좁은 원룸 바닥 면적을 아낄 수 있음'
    ],
    cautions: [
      '상판 나사 구멍이 뻑뻑해 동봉 육각렌치만으로 손조립하면 피로하고 덜 조여질 수 있으며, 합판 체결부 특성상 사용 중 볼트 풀림과 다리 바닥 긁힘이 생기기 쉬움'
    ],
    checks: [
      '리뷰 검증: 3개의 다리를 대각선 순서로 번갈아 조여 수평을 맞추는 것이 중요하며, 푹신한 장판이나 도톰한 러그 위에선 4발 의자보다 덜컹거림이 잘 느껴짐',
      '원상복구·보호: 다리 끝단 바닥 보호 패드가 기본 부실하므로 마루·장판 긁힘과 끌림 소음을 막기 위해 실리콘 커버나 펠트 패드 별도 부착 권장',
      '표면·용도: 베니어 무늬목 표면이 물기와 찍힘에 약해 화분 받침용이면 물받침 필수이며, 쿠션 없는 딱딱한 좌판이라 식탁·책상 장시간 착석엔 부적합'
    ],
    tones: ['oak-natural', 'white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['포근 내추럴', '깔끔 미니멀', '컬러 포인트'],
    pairIds: ['ikea-bekvam-stepstool', 'washable-short-carpet'],
    goodLine: '1만 원대에 겹쳐 보관하며 협탁·화장대·여분 의자로 두루 쓰는 자작나무 3발 스툴',
    checkLine: '3발 구조 장판 흔들림, 볼트 주기적 재조임, 다리 바닥 패드 부착 및 장시간 착석 주의',
    altName: '이케아 베크벰 2단 스텝스툴 (안정적 4발 원목) 또는 쿠션 방석 추가 조합',
    altSearchKeyword: '이케아 쉬레 스툴 바닥 보호 패드'
  },
  {
    id: 'ikea-tarno-set',
    brand: 'IKEA',
    name: '이케아 테르뇌(TÄRNÖ) 접이식 베란다 테이블 · 의자 세트',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '6~8만 원대 (공식몰 기준)',
    chips: ['접이식 베란다 홈카페', '55cm 협소 상판', '결로 녹·원목 곰팡이'],
    oneLiner: '아카시아 원목과 스틸 프레임 조합으로 베란다 홈카페 분위기를 내기 좋지만, 상판(55×54cm)이 작고 야외용 마감이라 비·결로 습기에 방치하면 나사 녹과 원목 검은 곰팡이가 생김.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '테이블과 의자 2개 모두 납작하게 접을 수 있어 좁은 아파트 베란다나 원룸 발코니에서 필요할 때만 펼쳐 커피 테이블로 활용하기 좋음',
      '공식몰 기준 6~7만 원대(오픈마켓 대행 시 배송비 포함 가격 주의)로 가성비 있게 감성 야외 카페 무드를 완성할 수 있음'
    ],
    cautions: [
      '베란다 결로·빗물 유입 환경에서 습기를 말리지 않으면 파우더 코팅 틈새·나사 구멍의 적녹(붉은 녹)과 아카시아 원목의 곰팡이·백화 변색이 빠르게 진행됨'
    ],
    checks: [
      '리뷰 검증: 55×54cm 콤팩트 상판이라 커피·브런치 2인용으로는 적당하지만 노트북 작업이나 넓은 상차림 용도로는 비좁고 가벼워 수평 편차에 흔들릴 수 있음',
      '착좌감·보강: 등받이와 좌판이 얇은 원목 판자 구조라 오래 앉으면 엉덩이와 등이 배기므로 전용 야외 방석이나 린넨 쿠션 병행 필수',
      '유지관리: 물방울이 스며들기 시작하면 연 1~2회 아크릴 목재 스테인·오일 재도장 및 장마·겨울철엔 접어서 실내 보관 또는 방수 커버 사용 권장'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'sage-terracotta'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['ikea-runnen-deck', 'linen-cushion-cover-45'],
    goodLine: '좁은 베란다에 접어 두고 필요할 때만 펼치는 아카시아 원목 홈카페 2인 세트',
    checkLine: '베란다 습기·결로로 인한 나사 녹 및 원목 곰팡이 주의, 방석·정기 스테인 관리 필요',
    altName: '이케아 룬넨 조립마루 + 테르뇌 공식몰 직구 + 방수 야외 방석 조합',
    altSearchKeyword: '이케아 테르뇌 야외 테이블 방석'
  },
  {
    id: 'ikea-mosslanda-shelf',
    brand: 'IKEA',
    name: '이케아 모스란다(MOSSLANDA) 벽선반 · 액자선반 (55·115cm)',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '8천~1만 원대 (55·115cm)',
    chips: ['1만 원대 포스터 선반', '무타공 꼭꼬핀 추락', '콘크리트 피스 필수'],
    oneLiner: '홈이 파여 있어 액자·엽서·LP판을 세우기 좋은 국민 벽선반이지만, 본체 무게와 앞쏠림 회전력 때문에 꼭꼬핀·양면테이프로 무타공 설치하면 벽지를 찢고 추락하는 사고가 잦음.',
    specs: { dust: 2, deposit: 5, trouble: 4 },
    pros: [
      '앞쪽 홈 디자인 덕분에 얇은 액자·포스터·책 표지가 미끄러지지 않고 깔끔하게 기대어 세워지는 시각적 효과가 뛰어남',
      '55cm(약 7,900원대)·115cm(약 12,900원대) 두 가지 폭으로 좁은 벽면이나 책상 위 허전한 여백을 가성비 있게 채울 수 있음'
    ],
    cautions: [
      '전월세 원상복구를 위해 꼭꼬핀이나 강력 양면테이프로 매다는 시도가 많으나, 1kg 이상 본체 무게와 앞쪽 돌출 하중 때문에 시간이 지나면 앞으로 기울어 추락하고 벽지를 크게 찢음'
    ],
    checks: [
      '리뷰 검증: 공식 매뉴얼상 벽 재질에 맞는 칼블럭·나사 타공 고정이 필수이며, 나사머리를 가리는 커버가 별매 또는 구성 확인이 필요함',
      '하중·치수: 최대 하중 5kg(55cm 기준) 내외이며 선반 안쪽 유효 깊이가 약 9.5cm 수준으로 좁아 깊은 화분·무거운 서적 진열에는 부적합',
      '무타공 대안: 벽 타공이 불가한 전월세 방이라면 억지로 꼭꼬핀에 걸지 말고 꼭꼬핀 전용 초경량 선반이나 책상 위 이젤·패브릭 포스터로 우회 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '감성 빈티지'],
    pairIds: ['daiso-kkokkopin', 'fabric-poster-tapestry'],
    goodLine: '앞쪽 홈으로 액자·엽서·LP판을 깔끔하게 세워 전시하는 1만 원대 가성비 벽선반',
    checkLine: '무타공 꼭꼬핀·테이프 부착 시 벽지 찢김 및 추락 위험, 타공 불가 원룸은 사용 자제',
    altName: '다이소 꼭꼬핀 + 패브릭 포스터 또는 책상 위 스코디스 클램프 선반',
    altSearchKeyword: '무타공 꼭꼬핀 전용 초경량 아크릴 선반'
  },
  {
    id: 'minix-mini-dryer',
    brand: 'LIVING',
    name: '미닉스(MINIX) 미니 건조기 PRO+ (3~3.5kg 원룸용)',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '27~38만 원대',
    chips: ['배수관 없는 원룸 건조', '전면 배기 열기·습기', '필터 소모품·이불 불가'],
    oneLiner: '배수 호스 없이 전원만 꽂아 수건·속옷·데일리 옷을 뽀송하게 말리는 자취 필수 가전이지만, 온풍 배기가 방 안으로 바로 나와 창가 환기 없는 밀폐 원룸에선 덥고 습해짐.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '별도 배수관·타공 시공이 필요 없고 콤팩트한 크기라 세탁기 옆, 주방 선반, 다용도실에 올려 바로 사용할 수 있어 원상복구 부담이 없음',
      '수건·반려동물 털·옷감 먼지를 배기 필터가 확실하게 걸러주며 1회 가동 전기요금도 약 170원 안팎으로 부담이 적은 편'
    ],
    cautions: [
      '히터식 열풍 배기 구조라 작동 중 배기구로 따뜻하고 습한 공기가 직접 배출되므로 환기창이나 베란다 문 없이 닫힌 방 안에서 돌리면 실내가 금방 후텁지근해짐'
    ],
    checks: [
      '리뷰 검증: 정격 3~3.5kg이나 구김·건조 효율을 위해 실제론 수건 7~10장·일상복 소량 위주가 적합하며 두꺼운 겨울 이불은 건조 불가',
      '유지비용·소음: 흡기·배기 필터에 2~3회마다 보풀이 가득 차므로 주기적 필터 청소와 소모품 교체 비용이 들고, 히터·드럼 회전음 때문에 심야 원룸 가동은 주의',
      '배치 체크: 후면·전면 배기 방향 여유 공간 확보 및 진동 방지를 위한 수평·견고한 전용 거치대/선반(약 15kg+ 본체 하중 지지) 확인 필수'
    ],
    tones: ['white-minimal', 'butter-pastel', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['tower-drying-rack-sts', 'dehumidifier-mini-closet'],
    goodLine: '배수 공사 없이 전원만 꽂아 수건·속옷 보풀과 건조대 자리를 줄여주는 원룸 미니 건조기',
    checkLine: '실내 온풍·습기 배기 환기 필수, 두꺼운 이불 건조 불가 및 소모품 필터 교체 비용 체크',
    altName: '창가·베란다 배치 + 미니 건조기 전용 스틸 거치 선반 조합',
    altSearchKeyword: '미닉스 미니건조기 PRO+ 전용 앵글 선반'
  },
  {
    id: 'rotating-bookcase-tower',
    brand: 'LIVING',
    name: '360도 원형 회전 책장 북타워 (4~5단)',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '6~13만 원대 (보급형 MDF 기준)',
    chips: ['좁은 구석 150권+ 수납', '전동드릴 필수 조립', '무게중심 쏠림 흔들림'],
    oneLiner: '좁은 방 코너 한 뼘 면적에 책 100~200권을 사방으로 꽂는 압도적 수납력이 장점이지만, 반제품 보급형은 "조립 지옥" 수준으로 손이 많이 가고 한쪽 편중 수납 시 회전판이 흔들림.',
    specs: { dust: 3, deposit: 1, trouble: 4 },
    pros: [
      '가로·세로 약 45~50cm 좁은 바닥 면적만 차지하면서 4면이 모두 수납공간이라 원룸 코너나 침대 옆에 책·만화책·피규어를 대량 정리하기 좋음',
      '앉은 자리에서 360도 가볍게 돌려 원하는 책을 바로 꺼낼 수 있어 좁은 동선에서도 서가 활용 효율이 뛰어남'
    ],
    cautions: [
      '저가 MDF·PB 보급형은 수많은 나사를 직접 박아야 해 수동 드라이버로 조립하면 손목 무리와 조립 오차가 커지며, 하부 턴테이블 베어링 1개로 버텨 무게 편중 시 삐걱거림이 생김'
    ],
    checks: [
      '리뷰 검증: 전동드릴 미보유 시 조립 난이도가 매우 높다는 평이 압도적이므로 전동공구 준비 또는 완제품·원목(자작·편백) 상위 라인 검토 권장',
      '하중 배치: 4~5단 고층 모델일수록 무거운 전공서·대형 도서는 반드시 1~2단 아래칸에, 그리고 4면 사방에 무게를 고르게 분산해 꽂아야 전도·기울어짐 방지',
      '바닥·안전: 장판 위에서는 회전 시 하부 쏠림이나 눌림이 생길 수 있으므로 평탄한 바닥 수평 확인 및 어린아이·반려동물 매달림 주의'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage'],
    styles: ['깔끔 미니멀', '포근 내추럴', '감성 빈티지'],
    pairIds: ['hanssem-sam', 'steel-bookshelf-4tier'],
    goodLine: '코너 50cm 미만 자리에서 360도 돌려 150권 이상 꽂는 초고효율 수직 북타워',
    checkLine: '전동드릴 필수 조립 피로도 및 4면 무게 균형 맞춤·하단 중량 배치 체크 필수',
    altName: '한샘 샘책장 5단 (방문 시공·고정형) 또는 4단 스틸 북선반',
    altSearchKeyword: '완제품 원목 360도 회전 책장 4단'
  },
  {
    id: 'door-hook-hanger',
    brand: 'LIVING',
    name: '무타공 방문 걸이 도어후크 행거 (원목 · 스틸 5~6구)',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '1~2만 원대',
    chips: ['1초 설치 무타공 옷걸이', '문틀 틈새 1.5mm 안닫힘', '문 상단 시트지 긁힘'],
    oneLiner: '못을 박지 않고 방문 뒤에 외투·가방·모자를 주르륵 걸어 동선을 살리지만, 철판 두께(1~1.5mm+)만큼 문 윗틈이 좁아 문이 안 닫히거나 여닫을 때 문짝 시트지가 까져 보증금 훼손 위험이 있음.',
    specs: { dust: 2, deposit: 3, trouble: 2 },
    pros: [
      '행거를 세울 바닥 공간조차 없는 3~4평 초소형 원룸에서 죽은 공간인 방문 뒷면을 외투·가방·에코백 거치대로 즉시 활용 가능',
      '설치와 철거가 1초 만에 끝나 이사할 때 그대로 빼서 가져갈 수 있는 대표적인 무타공 수납 아이템'
    ],
    cautions: [
      '대부분의 아파트·원룸 방문 상단 유격이 좁아 후크를 걸면 문이 꽉 끼어 안 닫히거나 래치가 안 걸려 스르륵 열리며, 금속 마찰로 문 상단 페인트·필름 시트지가 벗겨지기 쉬움'
    ],
    checks: [
      '리뷰 검증: 구매 전 동전(100원·500원)을 방문 상단 틈에 끼워 문이 자연스럽게 닫히는지 1.5mm+ 여유 틈새 실측 및 방문 두께(표준 3.5~4cm) 확인 필수',
      '원상복구·보호: 걸이 안쪽에 두꺼운 EVA 스펀지나 실리콘 완충 패드가 없는 철제 그대로 걸면 문틀 마찰 소음과 도장 까짐으로 퇴실 시 수리비 분쟁 위험',
      '하중 주의: 겨울 롱패딩·무거운 백팩을 한 문에 과도하게 걸면 방문 경첩이 처져 닫힘 불량이 심해지므로 가벼운 데일리 겉옷 위주로 분산 거치 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['door-towel-bar', 'wangja-hanger'],
    goodLine: '바닥 공간 0평으로 방문 뒤에 데일리 외투·가방을 바로 거는 1초 무타공 도어후크',
    checkLine: '방문 상단 틈새(1.5mm+)·두께(3.5~4cm) 실측과 스크래치 방지 완충 패드 유무 필수',
    altName: '완충 실리콘 패드 슬림 도어후크 1.2mm + 문 두께 맞춤 스페이서',
    altSearchKeyword: '초슬림 문걸이 도어후크 기스방지 패드'
  },

  // ==================== 7. 데스크테리어 · 장비 (8종: 국내·해외 레퍼런스) ====================
  {
    id: 'benq-screenbar-halo',
    brand: 'BenQ',
    name: '벤큐 스크린바 헤일로(ScreenBar Halo) 모니터 조명',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '20~24만 원대',
    chips: ['비대칭 광학 화면 반사 0', 'CRI Ra>95', '무선 다이얼'],
    oneLiner: '일반 저렴한 라이트바와 달리 모니터 화면에 빛이 반사되지 않는 비대칭 광학 설계의 데스크테리어 종결 조명.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '비대칭 광학 설계로 모니터 패널에 눈부심·글레어를 남기지 않고 책상 작업면만 균일하게 비춰줌',
      '후면 무드 백라이트와 무선 로터리 다이얼 컨트롤러 덕분에 스탠드 밑공간 0cm로 감도와 실용성 모두 챙김'
    ],
    checks: [
      '모니터 상단에 웹캠을 올려 쓰는 경우 전용 거치/간섭 여부 확인 필요',
      '커브드(곡면) 모니터나 베젤이 두꺼운 구형 모니터는 클램프 호환 두께 범위 확인'
    ],
    tones: ['steel-modern', 'white-minimal', 'walnut-vintage'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['desker-desk', 'ergotron-lx-arm'],
    goodLine: '화면 반사 0% 비대칭 광학 + 무선 다이얼 데스크테리어 종결 라이트바',
    checkLine: '웹캠 간섭 및 무선 컨트롤러 AAA 배터리 소모 체크',
    altName: '벤큐 스크린바 헤일로 또는 Pro (유선 일체형)',
    altSearchKeyword: '벤큐 스크린바 헤일로',
    creatorPick: { source: '데스크셋업·IT 유튜버 5곳 이상 레퍼런스 추천', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '쿠팡 · 네이버 브랜드스토어',
      ratingSummary: '가격 허들에도 불구하고 재구매·만족도 최상위',
      praised: '화면 비침 없음·무선 다이얼 조작감·색온도 정밀 조절',
      repeatedComplaint: '무선 다이얼 배터리 교체 주기 및 웹캠 동시 장착 시 균형 주의',
      trapNote: '저가 유사품(3~5만 원대)은 광학 컷오프가 약해 화면에 빛이 비쳐 결국 끄게 되는 경우 다수'
    },
    deepSpecs: [
      { k: '연색지수 · 색온도', v: 'CRI Ra > 95 · 2700K~6500K 무단 조절' },
      { k: '조도 · 배광', v: '중앙 조도 800 Lux · 비대칭 컷오프 광학' },
      { k: '전원 · 무게추', v: 'USB 5V 1.5A+ · 카운터밸런스 클램프' }
    ],
    tierLadder: { budget: '샤오미 미지아 라이트바 (4~5만 대 입문)', reference: 'BenQ ScreenBar Halo / Pro (종결)' }
  },
  {
    id: 'baseus-lightbar-iwork',
    brand: 'Baseus',
    name: '베이스어스 i-wok 모니터 라이트바 (가성비 보급형)',
    category: '데스크테리어',
    verdict: 'WARN',
    priceTier: '3~5만 원대',
    chips: ['초기 입문 가성비', '모니터 반사 약간 있음', '곡면 호환 제한'],
    oneLiner: '가벼운 입문용으로는 괜찮지만 광학 차광 각도가 완벽하지 않아 글레어 패널이나 커브드 모니터엔 빛 비침이 거슬림.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '3만 원대 부담 없는 가격으로 책상 위 스탠드 자리를 아끼면서 기본 조명을 확보할 수 있음'
    ],
    cautions: [
      '구형 클램프 스프링 장력이 세거나 커브드·초슬림 OLED 베젤에 물릴 때 패널 압박·미끄러짐 보고 다수'
    ],
    checks: [
      '빛이 모니터 화면에 반사되는지 작업 각도 확인 필요',
      '저전력 USB 허브에 꽂으면 깜빡임·플리커가 생길 수 있으므로 5V 2A 단독 어댑터 권장'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['dodot-quattro', 'nb-f80-arm'],
    goodLine: '3~5만 원대 부담 없는 모니터 상단 거치 입문 라이트바',
    checkLine: '화면 빛 반사 및 초슬림·커브드 모니터 클램프 압박 체크',
    altName: '샤오미 미지아 라이트바 1S 또는 BenQ 스크린바',
    altSearchKeyword: '샤오미 미지아 모니터 라이트바',
    creatorPick: { source: '가성비 데스크템 비교 영상 다수 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 알리익스프레스',
      ratingSummary: '가성비 별점은 높으나 실사용 비교 후 업그레이드 비율 높음',
      praised: '싸고 가벼워서 첫 모니터 조명으로 들이기 쉬움',
      repeatedComplaint: '터치 버튼 오작동·화면 빛 번짐·클램프 고정 불안정 중복 지적',
      trapNote: '가격이 싼 대신 비대칭 광학 설계 정밀도가 떨어져 장시간 작업용으론 피로감 차이 큼'
    },
    deepSpecs: [
      { k: '연색지수 · 출력', v: 'Ra 80~95 표기(세대별 상이) · USB-C 5V' },
      { k: '클램프 구조', v: '스프링 집게형 (얇은 패널 압박 주의)' },
      { k: '추천 대안 구간', v: '무선 다이얼 필요 시 샤오미 미지아 1S 이상' }
    ],
    tierLadder: { budget: '베이스어스 · 샤오미 라이트바 (4~5만)', reference: 'BenQ ScreenBar Halo (20만 대)' }
  },
  {
    id: 'ergotron-lx-arm',
    brand: 'Ergotron',
    name: '어고트론 LX 싱글 모니터암',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '16~22만 원대',
    chips: ['10년 내구성 레퍼런스', '고개숙임 0%', '유격 없는 움직임'],
    oneLiner: '보급형 모니터암에서 흔한 틸트 고개 숙임·유격 없이 27~34인치를 손가락 하나로 움직이는 모니터암 끝판왕.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '컨스탄트 포스(Constant Force) 기계식 스프링 기술로 시간이 지나도 장력이 풀리거나 처지지 않음',
      '정밀 가공된 관절부 덕분에 모니터 위치 조정 후 정확히 그 자리에 멈춤'
    ],
    checks: [
      '반드시 18T 이상 풀판 목재/스틸 프레임 책상에 설치(이케아 라그캅텐 같은 허니콤 상판 설치 절대 금지)',
      '모니터 무게(3.2~11.3kg) 범위 내인지 VESA 규격(75x75/100x100) 확인'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['desker-desk', 'benq-screenbar-halo'],
    goodLine: '처짐·유격 없이 10년 이상 쓰는 기계식 스프링 모니터암 표준',
    checkLine: '설치 책상 상판 심재(허니콤 불가) 및 모니터 무게 범위 확인',
    altName: '어고트론 LX 또는 국내 정품 카멜·루나랩 헤비 듀티 라인',
    altSearchKeyword: '어고트론 LX 모니터암',
    creatorPick: { source: '국내외 데스크테리어·개발자 채널 종결템 언급', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '쿠팡 · 11번가 · 네이버',
      ratingSummary: '장기 사용자 만족도 최고점, 중고 방어율도 높음',
      praised: '조작 시 뻑뻑함이나 고개 숙임이 전혀 없고 한 번 세팅하면 잊고 삼',
      repeatedComplaint: '폴(기둥) 높이가 다소 짧고 무거운 가격대',
      trapNote: '저가 암 2번 교체할 비용 생각하면 처음부터 10년 쓰는 선택'
    },
    deepSpecs: [
      { k: '스프링 방식', v: 'CF 기계식 스프링 (가스 누출 없음)' },
      { k: '허용 하중 · VESA', v: '3.2 ~ 11.3kg · VESA 75/100mm' },
      { k: '보증 기간', v: '10년 공식 워런티 · 상판 두께 10~60mm' }
    ],
    tierLadder: { budget: '루나랩 · 카멜 가성비 라인 (5~8만)', reference: 'Ergotron LX / HX (종결)' }
  },
  {
    id: 'nb-f80-arm',
    brand: 'NB',
    name: 'NB F80 싱글 모니터암 (가성비 보급형)',
    category: '데스크테리어',
    verdict: 'WARN',
    priceTier: '2~3만 원대',
    chips: ['가성비 1위 입문', '무거운 모니터 고개숙임', '책상 상판 자국 주의'],
    oneLiner: '가벼운 24~27인치 모니터 고정용으론 최고 가성비지만 32인치 이상이나 잦은 이동 시 고개 숙임과 뻑뻑함이 중복 지적됨.',
    specs: { dust: 1, deposit: 2, trouble: 3 },
    pros: [
      '2~3만 원대 극강의 가격으로 책상 위 모니터 기본 스탠드 자리를 비워 넓은 작업 공간을 만들어줌'
    ],
    cautions: [
      '장시간 사용 후 상하 틸트 나사가 헐거워져 모니터가 고개를 숙이는 현상과 반발력 조절 뻑뻑함 보고 다수'
    ],
    checks: [
      '모니터가 7kg 이상이거나 32인치 커브드라면 상위 고중량 암 추천',
      '월세·렌탈 책상이나 약한 상판이면 반드시 보강 플레이트를 덧대어 상판 눌림 방지'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['dodot-quattro', 'baseus-lightbar-iwork'],
    goodLine: '2~3만 원대로 가벼운 24~27인치 모니터 거치하는 입문 가성비',
    checkLine: '32인치 이상 무거운 모니터 틸트 처짐 및 클램프 보강판 필요 체크',
    altName: '어고트론 LX 또는 카멜 PMA-2 고중량 모니터암',
    altSearchKeyword: '어고트론 LX 모니터암',
    creatorPick: { source: '가성비 PC 셋업 채널 입문용 언급 다수', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 네이버',
      ratingSummary: '수만 개 리뷰 보유한 국민 입문 암이지만 한계 명확',
      praised: '가격 대비 공간 확보 체감이 엄청남',
      repeatedComplaint: '틸트 관절 고개 숙임·장력 나사 헛돎·이동 시 뻑뻑함 중복 지적',
      trapNote: '자주 움직이지 않고 27인치 이하 고정용일 때만 만족도 높음'
    },
    deepSpecs: [
      { k: '스프링 방식', v: '가스 스프링 실린더' },
      { k: '표기 하중', v: '2.0 ~ 9.0kg (실사용 안정권 6kg 이하)' },
      { k: '추천 크기', v: '24 ~ 27인치 평면 모니터' }
    ],
    tierLadder: { budget: 'NB F80 (2~3만)', reference: 'Ergotron LX (16~22만)' }
  },
  {
    id: 'logitech-mx-master-3s',
    brand: 'Logitech',
    name: '로지텍 MX Master 3S 무선 마우스',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '12~14만 원대',
    chips: ['저소음 클릭', '매그스피드 휠', '멀티페어링 3대'],
    oneLiner: '개발자·영상편집·직장인 데스크테리어에서 압도적으로 많이 쓰이는 생산성 표준 무선 마우스.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '클릭 소음이 거의 없는 저소음 스위치와 고속 전자기 휠(매그스피드)로 밤·공유공간 작업 피로도가 낮음',
      '맥·윈도우·아이패드 최대 3대 기기를 버튼 하나로 전환하며 가로 휠로 엑셀·타임라인 편집이 쾌적함'
    ],
    checks: [
      '손 크기가 작거나(F1~F9 미만) 가벼운 게이밍 마우스를 선호하면 141g 무게·높이가 크게 느껴질 수 있음',
      '표면 러버(고무) 코팅이 1~2년 이상 사용 시 땀·유분에 닳을 수 있으므로 밝은 색상 변색 주의'
    ],
    tones: ['steel-modern', 'white-minimal', 'walnut-vintage'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['keychron-k2-pro', 'caldigit-ts4-dock'],
    goodLine: '저소음 클릭 + 3대 멀티페어링 + 고속 휠의 재택 생산성 표준 마우스',
    checkLine: '141g 묵직한 무게(손 작은 분 비추) 및 밝은 그레이 러버 변색 체크',
    altName: '로지텍 MX Master 3S 그래파이트 또는 Lift 버티컬(작은 손)',
    altSearchKeyword: '로지텍 MX Master 3S',
    creatorPick: { source: '개발자·데스크테리어 유튜버 다수 추천', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '쿠팡 · 네이버 브랜드스토어',
      ratingSummary: '생산성 마우스 부동의 1위, 실사용 장기 검증 완료',
      praised: '휠 감각·멀티OS 전환·배터리 수명·손목 얹는 그립감',
      repeatedComplaint: '오래 쓰면 러버 코팅 끈적임/변색 및 125Hz 폴링레이트(FPS 게임용 아님) 지적',
      trapNote: '게임용이 아니라 순수 작업·문서·편집용임을 확인하고 사야 후회 없음'
    },
    deepSpecs: [
      { k: '센서 · 폴링레이트', v: 'Darkfield 8000DPI(유리 위 작동) · 125Hz' },
      { k: '무게 · 연결', v: '141g · Logi Bolt + 블루투스 3채널' },
      { k: '충전 포트', v: 'USB-C 급속 충전 (완충 최대 70일)' }
    ],
    tierLadder: { budget: '로지텍 M650 / M720 (3~5만 대)', reference: 'MX Master 3S (13만) · 델타허브 팜레스트 조합' }
  },
  {
    id: 'keychron-k2-pro',
    brand: 'Keychron',
    name: '키크론 K2 Pro / Q1 맥·윈도우 기계식 키보드',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '12~22만 원대',
    chips: ['Mac·Win 완벽 전환', 'QMK/VIA 키매핑', '흡음 폼 타건감'],
    oneLiner: '맥북·윈도우 동시 전환과 웹 기반 키매핑(VIA)을 지원해 해외·국내 데스크 셋업에서 가장 무난한 커스텀 입문 키보드.',
    specs: { dust: 2, deposit: 1, trouble: 1 },
    pros: [
      '스위치 핫스왑과 실리콘 흡음 패드가 기본 적용되어 일반 보급형 기계식보다 통울림이 적고 타건감이 정갈함',
      '물리 OS 전환 스위치와 Mac 정품 배열 키캡을 기본 제공해 맥 사용자 입문 만족도가 높음'
    ],
    checks: [
      '하우징 앞쪽 높이(전고)가 꽤 높은 편이라 손목 보호용 팜레스트를 함께 두지 않으면 손목이 꺾일 수 있음',
      '방음이 약한 원룸·야간 작업엔 청축/갈축 대신 저소음 적축 계열 선택 권장'
    ],
    tones: ['steel-modern', 'white-minimal', 'walnut-vintage'],
    styles: ['모던·스틸', '감성 빈티지'],
    pairIds: ['logitech-mx-master-3s', 'benq-screenbar-halo'],
    goodLine: 'Mac·Win 물리 전환과 흡음·핫스왑 기본기를 갖춘 데스크 셋업 표준 키보드',
    checkLine: '높은 하우징 전고(팜레스트 권장) 및 원룸 소음용 저소음 스위치 선택 체크',
    altName: '키크론 K2 Pro 저소음/적축 + 우드 팜레스트',
    altSearchKeyword: '키크론 K2 Pro 기계식 키보드',
    creatorPick: { source: '국내외 테크·커스텀 키보드 유튜버 다수 추천', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '지티기어 · 쿠팡 · 네이버',
      ratingSummary: '맥북 데스크 유저 실사용 만족도 최상위',
      praised: 'Mac 호환성·무게감·VIA 키맵핑·모던한 디자인',
      repeatedComplaint: '앞쪽 높이가 높아 팜레스트 필수라는 점과 무선 폴링레이트 한계(게임 비추)',
      trapNote: '더 얇은 키보드를 원하면 로우프로파일(K3 Pro / Nuphy Air) 계열로 비교해야 함'
    },
    deepSpecs: [
      { k: '배열 · 펌웨어', v: '75% 미니 배열 · QMK/VIA 오픈소스 지원' },
      { k: '스위치 · 기판', v: '핫스왑 지원 · 흡음 폼·스틸/PC 보강판' },
      { k: '연결 · OS', v: '블루투스 5.1(3대) + USB-C 유선 · Mac/Win' }
    ],
    tierLadder: { budget: '독거미 F87 Pro / AULA (5~7만 · 윈도우 가성비)', reference: 'Keychron Q Pro 알루미늄 · HHKB (25만+)' }
  },
  {
    id: 'caldigit-ts4-dock',
    brand: 'CalDigit',
    name: '칼디짓 TS4 썬더볼트 4 독',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '45~55만 원대',
    chips: ['케이블 1줄 98W 충전', '포트 18개 풀스펙', '데스크 선정리 끝'],
    oneLiner: '노트북·모니터·외장SSD·오디오·충전을 썬더볼트 케이블 딱 1줄로 묶는 고인물 데스크테리어 최상위 독.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '최대 98W 호스트 충전, 2.5Gb 유선랜, 듀얼 4K/6K 출력, SD 4.0까지 18개 포트를 안정적으로 동시 구동함',
      '저가 C타입 허브에서 흔한 외장하드 끊김·모니터 깜빡임·속도 저하 문제가 현저히 적음'
    ],
    checks: [
      '책상 위 케이블은 줄어들지만 본체 뒤쪽 230W 대형 전원 어댑터가 매우 크고 묵직해 하부 트레이 공간 확보 필수',
      '고성능 알루미늄 방열판 본체 자체가 작동 중 따뜻해지는(미온~약열) 특성이 있음'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['desker-desk', 'ergotron-lx-arm'],
    goodLine: '노트북 케이블 1줄 연결로 모든 장비·충전을 안정 처리하는 레퍼런스 독',
    checkLine: '초대형 230W 전원 어댑터 수납 공간 및 단순 C타입 노트북 호환(썬더볼트/USB4 확인) 체크',
    altName: '칼디짓 TS4 또는 엔커(Anker) 577/프라임 썬더볼트 독',
    altSearchKeyword: '칼디짓 TS4 썬더볼트4 독',
    creatorPick: { source: '맥북·영상편집·테크 유튜버 데스크 종결템 언급', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '아마존 직구 · 국내 정식수입몰',
      ratingSummary: '비싸지만 저가 멀티허브 여러 개 거친 고관여 유저 정착템',
      praised: '연결 안정성·모니터/SD카드 동시 전송 속도·견고한 알루미늄 바디',
      repeatedComplaint: '본체 크기보다 큰 어댑터 벽돌 크기 및 본체 발열감 언급',
      trapNote: '일반 웹서핑·모니터 1대 유저에겐 과스펙이므로 C타입 PD 지원 모니터 하나로도 충분할 수 있음'
    },
    deepSpecs: [
      { k: '인터페이스 · 대역폭', v: 'Thunderbolt 4 · 40Gbps · 18포트' },
      { k: '충전 출력', v: '호스트 최대 98W PD + 전면 USB-C 20W' },
      { k: '네트워크 · 카드', v: '2.5GbE 이더넷 · UHS-II SD/microSD 4.0' }
    ],
    tierLadder: { budget: '앤커 555 / 벨킨 11-in-1 USB-C 허브 (7~12만)', reference: 'CalDigit TS4 (50만 전후)' }
  },
  {
    id: 'cheap-acrylic-monitor-stand',
    brand: '쿠팡·알리',
    name: '저가 3~4mm 투명 아크릴 모니터 받침대',
    category: '데스크테리어',
    verdict: 'NOPE',
    priceTier: '1~2만 원대',
    chips: ['가운데 휨·처짐', '먼지·지문 티남', '모서리 크랙'],
    oneLiner: '처음 사진은 투명하고 깔끔해 보이지만 3~4mm 얇은 아크릴은 모니터 하중에 가운데가 U자로 처지고 정전기 먼지가 눈에 바로 보임.',
    specs: { dust: 5, deposit: 1, trouble: 4 },
    checks: [
      '리뷰 검증: 몇 주 지나지 않아 중앙 휨 현상 및 다리 접합부 실금·크랙 불만 중복',
      '아크릴 특성상 정전기로 먼지가 붙고 키보드 넣었다 뺐다 할 때 생활 스크래치가 하얗게 남음'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀'],
    pairIds: ['ergotron-lx-arm', 'benq-screenbar-halo'],
    goodLine: '초기 개봉 시 답답해 보이지 않는 투명한 외관',
    checkLine: '얇은 3~4mm 아크릴 중앙 처짐 + 정전기 먼지·스크래치 누적',
    altName: '모니터암(공간 100% 확보) 또는 8~10mm 두께 스틸·원목 선반',
    altSearchKeyword: '스틸 모니터 받침대 서랍형',
    creatorPick: { source: '데스크테리어 채널 장기 사용 후 교체템 언급', sponsored: false, crossCount: 2 },
    reviewPulse: {
      market: '쿠팡 · 오늘의집',
      ratingSummary: '초기 인테리어 사진 만족 vs 장기 내구성 불만 극명',
      praised: '투명해서 책상이 덜 좁아 보임',
      repeatedComplaint: '모니터 무게로 가운데 휨, 닦아도 생기는 잔기스·물티슈 자국 중복 지적',
      trapNote: '아크릴 받침대를 꼭 쓸 거라면 최소 8mm 이상 두께 또는 중앙 지지 다리 있는 제품을 골라야 함'
    },
    deepSpecs: [
      { k: '소재 · 두께', v: 'PMMA 아크릴 3~4mm (휨 임계 낮음)' },
      { k: '내스크래치', v: '표면 경도 약함 (마찰 시 백화 스크래치)' },
      { k: '대체 권장', v: 'VESA 모니터암 또는 분체도장 스틸 선반' }
    ],
    tierLadder: { budget: '분체도장 스틸 모니터 선반 (2~3만)', reference: '모니터암 VESA 거치 (NB F80 ~ 어고트론 LX)' }
  },

  // ==================== 8. 집 청소 · 세탁 · 케어 (8종: 살림/청소 과학 스펙) ====================
  {
    id: 'oxyclean-sodium-percarbonate',
    brand: '살림백서·옥시크린',
    name: '과탄산소다 100% (산소계 표백 · 배수구/수건 케어)',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '5천~1만 원대',
    chips: ['찌든때·쉰내 제거', '물온도 50도+ 필수', '알루미늄·울 금지'],
    oneLiner: '자취방 수건 쉰내, 싱크대 배수구 기름때, 세탁조 청소까지 1통으로 해결하는 가성비 1티어 산소계 세정제.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '뜨거운 물(50~60도)에 녹으면 활성산소가 발생해 락스 냄새 없이 수건 찌든때·냄새·기름때를 분해함',
      '순수 과탄산소다 100% 대용량(3~5kg) 기준 회당 원가가 몇백 원 수준으로 유지비 압도적'
    ],
    checks: [
      '찬물에는 잘 녹지 않아 세탁조에 가루가 남으므로 반드시 50도 이상 온수에 완전히 녹여서 투입',
      '알루미늄(냄비/후드망)·양모·실크·가죽·색상 빠지는 의류에 사용하면 변색·부식되므로 절대 금지',
      '밀폐 용기 안에서 가스가 차오를 수 있으니 환기 구멍·습기 주의 및 고무장갑 착용 필수'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀'],
    pairIds: ['citric-acid-cleaner', 'bodum-towel-40s-hotel'],
    goodLine: '50도 온수로 수건 쉰내·배수구 물때를 락스 냄새 없이 해결하는 만능 산소계 세제',
    checkLine: '찬물 불용해(미온수 용해 필수) 및 알루미늄·울·실크 변색/부식 주의',
    altName: '식품첨가물/순도 100% 과탄산소다 (지퍼백 소분 보관)',
    altSearchKeyword: '과탄산소다 100% 대용량',
    creatorPick: { source: '청소·살림 전문가 유튜브 채널 필수 기본템 언급', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '쿠팡 · 컬리 · 네이버',
      ratingSummary: '재구매율 최상위 생활 화학 기본템',
      praised: '수건 쉰내 박멸, 커피포트·스텐 탄 자국 1분 세척',
      repeatedComplaint: '찬물에 그냥 부어 가루 남거나 알루미늄 식기 담갔다가 검게 변색된 사례 중복',
      trapNote: '비싼 전용 크리너 여러 개 살 필요 없이 과탄산·구연산 조합만으로 집안 청소 70% 커버 가능'
    },
    deepSpecs: [
      { k: '화학 액성', v: '약알칼리성 pH ~10.5 (산소계 표백제)' },
      { k: '유효 성분', v: '탄산나트륨·과산화수소 부가물 100%' },
      { k: '반응 조건', v: '40~60°C 온수 권장 (염소계 락스와 혼합 금지)' }
    ],
    tierLadder: { budget: '순도 100% 과탄산소다 대용량 (1만 이하)', reference: '옥시크린 젤/파워 부스터 (계면활성제 배합 편의형)' }
  },
  {
    id: 'citric-acid-cleaner',
    brand: '살림백서·에코',
    name: '구연산 100% (물때·석회질·섬유유연제 대체)',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '5천~1만 원대',
    chips: ['욕실 수전 물때 순삭', '수건 유연제 대체', '락스 혼합 절대금지'],
    oneLiner: '알칼리성인 욕실 하얀 물때·변기 요석·전기포트 석회질을 1분 만에 녹이는 산성 필수 케어템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '수전·유리 샤워부스에 하얗게 굳은 물때(알칼리성)를 산성으로 중화해 힘주어 문지르지 않아도 깨끗해짐',
      '수건 세탁 시 섬유유연제 대신 구연산수 소량을 헹굼에 쓰면 코팅 막힘 없이 뽀송하고 물 흡수력 유지'
    ],
    checks: [
      '절대 주의: 락스(차아염소산나트륨)와 구연산이 만나면 치명적인 염소가스가 발생하므로 같은 날·같은 곳에 동시 사용 금지',
      '천연 대리석(인조대리석 포함 일부)이나 철제 도금에 오래 방치하면 표면이 부식·변색되니 5분 내 헹굼 필수'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀'],
    pairIds: ['oxyclean-sodium-percarbonate', 'ss304-tension-bath-rod'],
    goodLine: '욕실 물때·포트 석회질 중화 및 수건 쉰내 예방용 산성 천연 세정 기본템',
    checkLine: '염소계 락스·곰팡이제거제와 절대 혼합 금지(유독가스) 및 대리석 사용 불가',
    altName: '무수 구연산 100% 식품첨가물 등급 + 2% 희석 스프레이 공병',
    altSearchKeyword: '무수 구연산 100% 식품첨가물',
    creatorPick: { source: '청소 전문가·살림 채널 기본 조합 추천', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '쿠팡 · 컬리',
      ratingSummary: '물때 청소 만족도 압도적 1위',
      praised: '전기포트 바닥 1분 세척, 샤워기/수전 반짝임 복구',
      repeatedComplaint: '희석 비율 모르고 진하게 뿌려 수전 코팅 얼룩졌다는 사례 보고',
      trapNote: '물 500ml에 구연산 1스푼(약 2% 농도)만 희석해 5~10분 뒤 헹구는 것이 안전 기준'
    },
    deepSpecs: [
      { k: '화학 액성', v: '약산성 pH 2~3 (물 2~5% 희석 기준)' },
      { k: '타겟 오염', v: '칼슘·마그네슘 물때, 비누 찌꺼기, 포트 석회질' },
      { k: '혼합 금기', v: '락스·차아염소산나트륨 제품과 절대 병용 금지' }
    ],
    tierLadder: { budget: '무수 구연산 100% (5천~1만)', reference: '아스토니쉬 / 프로쉬 물때 전용 스프레이' }
  },
  {
    id: 'mold-gel-chlorine',
    brand: '생활공작소·유한락스',
    name: '실리콘 곰팡이 제거 젤 (차아염소산염계)',
    category: '집청소·세탁',
    verdict: 'WARN',
    priceTier: '5천~1.2만 원대',
    chips: ['실리콘 검은 곰팡이 특효', '환기·장갑 필수', '의류 탈색 주의'],
    oneLiner: '화장실 실리콘에 박힌 검은 곰팡이를 유일하게 지우는 염소계 젤이지만, 환기 안 하거나 산성 세제(구연산)와 닿으면 유독가스 위험.',
    specs: { dust: 1, deposit: 2, trouble: 2 },
    pros: [
      '흐르지 않는 젤 제형이라 세면대·타일 실리콘 벽면에 2~3시간 발라두고 헹구면 곰팡이 얼룩이 말끔히 빠짐'
    ],
    cautions: [
      '자취방 창문 없는 화장실에선 환풍기+문 개방 필수이며, 구연산/식초와 닿지 않게 주의해야 함'
    ],
    checks: [
      '이미 실리콘 안쪽 깊이 파고든 묵은 곰팡이는 젤 1회로 안 빠질 수 있음(마른 상태 도포 후 랩 덮기 권장)',
      '검은 옷·컬러 매트에 1방울만 튀어도 즉시 하얗게 탈색됨'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['ss304-tension-bath-rod', 'soft-diatomite-mat'],
    goodLine: '타일·실리콘 검은 곰팡이를 물로 문지르지 않고 제거하는 확실한 살균 효과',
    checkLine: '무창 욕실 환기 필수 · 구연산 등 산성세제 혼합 금지 · 의류 탈색 주의',
    altName: '유한락스 곰팡이 제거제 젤타입 또는 바이오 곰팡이 방지 코팅제',
    altSearchKeyword: '욕실 실리콘 곰팡이 제거 젤',
    creatorPick: { source: '원룸 입주청소·퇴실 복구 채널 언급 다수', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 다이소',
      ratingSummary: '효과 확실하지만 냄새·자극 호불호 존재',
      praised: '문지르지 않고 발라만 둬도 실리콘이 하얘짐',
      repeatedComplaint: '물기 있는 상태에서 발라 흘러내렸거나 락스 냄새 두통 지적',
      trapNote: '도포 전 키친타월로 실리콘 물기를 바짝 닦아야 효과가 2배 이상 올라감'
    },
    deepSpecs: [
      { k: '화학 액성', v: '강알칼리 · 염소계 (차아염소산나트륨 함유)' },
      { k: '유효 성분 농도', v: '보통 2~5% 내외 차아염소산염 젤' },
      { k: '필수 수칙', v: '건조 상태 도포 · 환풍기/마스크 · 단독 사용' }
    ],
    tierLadder: { budget: '다이소/유한락스 곰팡이 젤 (3~6천)', reference: '스겔/수입 고농도 젤 + 실리콘 재시공 키트' }
  },
  {
    id: 'aekyung-spark-drum',
    brand: '퍼실·리큐',
    name: '고농축 중성·약알칼리 액체 세탁세제 (드럼·통돌이 겸용)',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['찬물 잔여 세제 0%', '9kg 소형세탁기 적합', '과다 계량 주의'],
    oneLiner: '가루 세제 뭉침이나 9kg 소형 세탁기 헹굼 잔여물 없이 실내 건조 쉰내까지 잡아주는 고효율 액체 세제.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '액체 제형이라 원룸 냉수 코스에서도 잔여 세제 찌꺼기가 거의 남지 않아 피부 가려움·곰팡이 원인을 줄임',
      '효소(프로테아제·아밀라아제) 함유 라인을 고르면 피지·음식 얼룩 분해력이 우수함'
    ],
    checks: [
      '가장 흔한 실수: 세제를 정량보다 많이 넣으면 거품 과다로 헹굼이 안 돼 오히려 빨래 쉰내와 세탁조 오염의 원인이 됨',
      '울·기능성 의류는 알칼리 효소 대신 중성세제(울샴푸) 분리 사용'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['oxyclean-sodium-percarbonate', 'bodum-towel-40s-hotel'],
    goodLine: '찬물에도 잔여물 없이 녹고 9kg 소형 세탁기 헹굼에 안정적인 액체 세제',
    checkLine: '소형 세탁기 정량 절반(과다 투입 시 쉰내·고장 원인) 준수 필수',
    altName: '퍼실 파워젤 실내건조 / 피죤 액츠 퍼펙트 실내건조',
    altSearchKeyword: '실내건조 액체 세탁세제 고농축',
    creatorPick: { source: '세탁·살림 전문가 채널 정량 계량 권장', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 컬리',
      ratingSummary: '실내건조 전용 라인 만족도 높음',
      praised: '장마철 실내 건조 시 꿉꿉한 냄새 감소',
      repeatedComplaint: '뚜껑 계량 시 세제 흐름 및 과다 사용 시 거품 오류 보고',
      trapNote: '세제 자체보다 "정량 계량 + 세탁 직후 바로 꺼내기"가 쉰내 방지의 80%'
    },
    deepSpecs: [
      { k: '액성 · 형태', v: '중성 ~ 약알칼리 고농축 액체 (효소 배합)' },
      { k: '소형 세탁기 적정량', v: '빨래 3kg 기준 15~20ml (정량의 절반 시작 권장)' },
      { k: '잔여물 리스크', v: '낮음 (가루/캡슐 저온 불용해 대비 유리)' }
    ],
    tierLadder: { budget: '액츠·테크 실내건조 (1만 원 내외)', reference: '퍼실 딥클린 / 런드레스(울·실크 전용)' }
  },
  {
    id: 'scrubber-sponge-melamine',
    brand: '다이소·쿠팡',
    name: '매직블럭 (멜라민 폼 스펀지)',
    category: '집청소·세탁',
    verdict: 'NOPE',
    priceTier: '2~5천 원대',
    chips: ['사포와 같은 미세 연마', '코팅 수전·가죽 손상', '원목 광택 벗겨짐'],
    oneLiner: '때가 잘 지워지는 이유는 화학 세정이 아니라 "초미세 사포로 표면을 깎아내기 때문"이라 코팅 수전·실크벽지·가죽·시트지에 쓰면 광택이 영구 손상됨.',
    specs: { dust: 2, deposit: 4, trouble: 3 },
    checks: [
      '절대 사용 금지: 유광/무광 코팅 수전, 원목/시트지 가구, 가죽 소파, 실크벽지, 차량 도장, 플라스틱 아크릴',
      '잘게 부서지며 미세 플라스틱 가루가 떨어지므로 식기류(프라이팬·컵 안쪽) 세척에도 비추천'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['citric-acid-cleaner', 'oxyclean-sodium-percarbonate'],
    goodLine: '운동화 고무 밑창이나 코팅 없는 도자기 찌든때 1회성 제거 효과',
    checkLine: '초미세 연마 작용으로 수전 코팅·벽지·가구 시트지·가죽 표면 영구 훼손',
    altName: '구연산 2% 희석 스프레이 + 극세사 행주 (무스크래치 세정)',
    altSearchKeyword: '극세사 청소 행주 구연산 스프레이',
    creatorPick: { source: '청소·원상복구 전문가 채널 주의 물질 언급', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '다이소 · 쿠팡',
      ratingSummary: '"신세계다" 후기 많지만 뒤늦게 수전·벽지 까짐 후회글 반복',
      praised: '힘 안 들이고 얼룩이 바로 사라지는 쾌감',
      repeatedComplaint: '욕실 블랙/니켈 수전 무광 코팅 벗겨짐·인조대리석 광택 죽음·벽지 얼룩 확대 지적',
      trapNote: '퇴실 청소할 때 매직블럭으로 실크벽지/가죽 문질렀다가 도배·수리비 청구되는 사례 다수'
    },
    deepSpecs: [
      { k: '재질 · 원리', v: '멜라민-포름알데히드 수지 폼 (모스 경도 높음)' },
      { k: '작용 기전', v: '화학적 분해 없음 · 물리적 미세 연마(사포 효과)' },
      { k: '금지 대상', v: '무광·블랙 수전, 코팅 가구, 시트지, 실크벽지, 식기' }
    ],
    tierLadder: { budget: '물+구연산+극세사 행주', reference: '스텐·유리 전용 논스크래치 수세미' }
  },
  {
    id: '3m-scotch-lint-roller',
    brand: '3M',
    name: '3M 스카치브라이트 고밀착 테이프 클리너 (롱핸들/일반)',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['원룸 먼지·머리카락 즉효', '리필 뜯김 깔끔함', '반려동물 필수'],
    oneLiner: '원룸 바닥·침구 머리카락과 반려동물 털을 밤늦게도 층간소음 없이 10초 만에 잡아내는 3M 스테디셀러.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '저가 리필과 달리 절취선(사선/스파이럴)이 한 장씩 깔끔하게 뜯어지고 점착력이 일정해 머리카락을 놓치지 않음',
      '롱핸들(길이 조절 밀대형)을 고르면 허리 숙이지 않고 러그·침구·바닥 전체를 1분 만에 청소 가능'
    ],
    checks: [
      '강한 고점착 타입을 종이 벽지나 약한 원목/코팅 바닥에 힘주어 굴리면 자국이 남을 수 있으므로 패브릭·일반 마루용 선택'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['shaggy-rug', 'ikea-klippan'],
    goodLine: '층간소음 없이 침구·러그·바닥 머리카락을 즉시 회수하는 깔끔한 사선 리필 클리너',
    checkLine: '강한 점착력은 바닥·코팅재 붙을 수 있으므로 일반 패브릭·바닥용 확인',
    altName: '3M 스카치브라이트 롱핸들 테이프 클리너 + 사선 리필 세트',
    altSearchKeyword: '3M 테이프 클리너 롱핸들',
    creatorPick: { source: '반려동물·1인가구 살림 채널 추천템 다수 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 트레이더스',
      ratingSummary: '다이소/저가형 썼다가 결국 3M 사선 리필로 돌아오는 후기 다수',
      praised: '다음 장이 꼬이지 않고 시원하게 뜯어짐·점착력 유지',
      repeatedComplaint: '리필 가격이 저가형보다 다소 비쌈',
      trapNote: '일자 커팅보다 사선(대각선) 리필을 사야 뜯을 때 스트레스가 없음'
    },
    deepSpecs: [
      { k: '커팅 구조', v: '사선 스파이럴 절취선 (찢김 최소화)' },
      { k: '폭 · 핸들', v: '16cm 표준 롤 · 연장봉 최대 ~95cm 지원' },
      { k: '소음', v: '0 dB (야간 원룸 청소 최적화)' }
    ],
    tierLadder: { budget: '무인양품 / 다이소 카페트 클리너', reference: '3M 스카치브라이트 롱핸들 + 사선 리필' }
  },
  {
    id: 'karcher-sc2-steam',
    brand: 'KARCHER',
    name: '카처 SC2 / SC3 스팀청소기',
    category: '집청소·세탁',
    verdict: 'WARN',
    priceTier: '15~25만 원대',
    chips: ['욕실·타일·창틀 살균 최강', '장판·강마루 수분 팽창 주의', '원룸 수납 부피 큼'],
    oneLiner: '욕실 타일·싱크대 기름때·창틀 살균엔 끝판왕이지만, 원룸 PVC 장판이나 저가 강마루에 고온 스팀을 자주 쏘면 들뜸·변형 위험이 있음.',
    specs: { dust: 2, deposit: 3, trouble: 2 },
    pros: [
      '세제 없이 100도 이상 고압 스팀으로 가스레인지 기름때, 창틀 묵은 때, 매트리스/욕실 살균력이 뛰어남'
    ],
    cautions: [
      '본체+호스+노즐 부피가 작지 않아 5~6평 원룸에선 수납 자리를 많이 차지하며, 열에 약한 PVC 장판·강마루 이음새 손상 보고 있음'
    ],
    checks: [
      '원룸 마루·장판 위주 바닥 청소용이라면 비추, 욕실·주방 찌든때 위주일 때만 추천',
      'SC2는 사용 중 물 보충 시 압력이 식을 때까지 기다려야 함(즉시 보충은 SC3부터)'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['모던·스틸'],
    pairIds: ['citric-acid-cleaner', 'ss304-tension-bath-rod'],
    goodLine: '세제 없이 고온 고압 스팀으로 주방 기름때·타일 줄눈·창틀을 밀어내는 독일제 살균 청소기',
    checkLine: 'PVC 장판·강마루 열변형 위험 및 원룸 내 호스·본체 수납 부피 체크',
    altName: '핸디형 스팀/욕실 전동브러쉬 (원룸 좁은 공간) 또는 SC3 이지픽스',
    altSearchKeyword: '카처 SC3 스팀청소기',
    creatorPick: { source: '청소 전문가·유튜버 욕실·창틀 청소용 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 네이버 브랜드스토어',
      ratingSummary: '타일·줄눈·유리 청소 만족도 최고 vs 원룸 보관 불편 지적',
      praised: '후드 기름때·창틀 흙먼지 스팀 한 방에 녹여버림',
      repeatedComplaint: 'SC2 예열·냉각 대기 시간과 호스 수납 불편함, 장판 변색 사례 지적',
      trapNote: '원룸 거주자라면 대형 캐니스터 SC 시리즈 대신 필요할 때만 꺼내는 스몰 포맷 여부 먼저 고민'
    },
    deepSpecs: [
      { k: '압력 · 히터', v: '최대 3.2~3.5 bar · 보일러 1500~1900W' },
      { k: '예열 시간', v: 'SC2 약 6.5분 (SC3 약 30초 연속보충)' },
      { k: '바닥 주의', v: '무코팅 원목·PVC 장판·강마루 틈새 장시간 집중 분사 금지' }
    ],
    tierLadder: { budget: '무선 욕실 전동브러쉬 (3~5만)', reference: 'Karcher SC3 EasyFix 연속 스팀 (25만)' }
  },
  {
    id: 'stain-remover-peroxide',
    brand: '에코버·아스토니쉬',
    name: '산소계 부분 얼룩 제거제 (과산화수소 · 효소 스프레이)',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '8천~1.5만 원대',
    chips: ['커버 분리 불가 소파 보완', '커피·혈흔·기름 즉효', '색빠짐 테스트 필요'],
    oneLiner: '세탁기에 못 넣는 비분리형 패브릭 소파나 매트리스에 커피·음식을 흘렸을 때 즉각 응급 복구해 주는 살림 보완템.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '분사 후 5분 방치하고 젖은 극세사 타월로 두드려 닦아내면 물얼룩을 최소화하면서 유기물 얼룩을 분해함',
      '이미 세탁 불가 패브릭 소파·매트리스가 있는 자취방의 사실상 필수 보험'
    ],
    checks: [
      '울·실크·어두운 진한 염색 원단은 안 보이는 뒷면에 먼저 물빠짐 테스트 권장',
      '스프레이 사용 후 깨끗한 물 수건으로 세제 잔여물을 한 번 더 닦아주어야 마른 뒤 자국이 남지 않음'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['shaggy-rug', 'aekyung-spark-drum'],
    goodLine: '세탁기 못 넣는 매트리스·소파 얼룩을 산소계 분해로 바로 빼주는 응급 케어템',
    checkLine: '울·실크 금지 및 사용 후 깨끗한 물타월 마무리 닦기 필요',
    altName: '에코버 얼룩제거제 또는 옥시크린 젤 + 극세사 타월',
    altSearchKeyword: '패브릭 소파 매트리스 얼룩제거제',
    creatorPick: { source: '살림·홈케어 채널 매트리스 관리 필수템 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 컬리',
      ratingSummary: '생리혈·커피·반려동물 얼룩 해결 후기 다수',
      praised: '오래 지나지 않은 얼룩은 세탁 없이도 거의 흔적 없이 빠짐',
      repeatedComplaint: '마른 뒤 둥근 물테두리 자국 남는 현상(주변 넓게 물 닦기로 해결 가능)',
      trapNote: '비싼 건식 소파클리너 부르기 전 1만 원대 응급 키트로 구비 가치가 높음'
    },
    deepSpecs: [
      { k: '주성분 계열', v: '과산화수소·비이온 계면활성제·단백질 효소' },
      { k: '적합 소재', v: '면·폴리 패브릭 소파, 매트리스 겉면, 단모 러그' },
      { k: '주의 소재', v: '천연 가죽·스웨이드·울·실크 사용 금지' }
    ],
    tierLadder: { budget: '에코버 / 아스토니쉬 얼룩제거제 (1만)', reference: '비셀(Bissell) 스팟클린 습식 청소기 (20만+)' }
  },

  // ==================== 9. 욕실 · 구강 · 위생 소모품 (7종: 치과의사/전문가 스펙) ====================
  {
    id: 'sensodyne-multicare',
    brand: 'GSK',
    name: '센소다인 멀티케어 / 후레쉬 민트 치약',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '6천~1.2만 원대 (다회입)',
    chips: ['불소 1450ppm 고함량', '질산칼륨 시린이 케어', '치과의사 다수 언급'],
    oneLiner: '디자인 치약보다 치과의사 채널에서 충치 예방(고불소 1450ppm)과 시린이 완화 성분 기준으로 가장 자주 꼽히는 정석 치약.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '식품의약품안전처 기준 최대치 수준인 불소 1450ppm 배합으로 재광화·충치 예방 효과가 확실함',
      '질산칼륨(KNO3) 함유로 찬물 마실 때 시린 치아 상아세관 신경 전달을 둔화시키고 연마도가 낮아 치아 마모가 적음'
    ],
    checks: [
      '라인업 중 화이트닝·일부 제품에는 SLS(소듐라우릴설페이트) 포함 모델과 무첨가(프로나멜/젠틀) 모델이 갈리므로 성분표 확인',
      '고불소 치약은 양치 후 물로 너무 여러 번 헹구지 말고 1~2회 가볍게 헹구는 편이 효과 유지에 유리'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['curaprox-5460-brush', 'sus304-toothbrush-holder'],
    goodLine: '불소 1450ppm 충치 방어 + 낮은 연마도 + 시린이 완화 성분이 검증된 정석 치약',
    checkLine: 'SLS 계면활성제 예민한 경우 프로나멜·무첨가 라인 여부 확인',
    altName: '센소다인 멀티케어 / 프로나멜 (불소 1450ppm)',
    altSearchKeyword: '센소다인 멀티케어 치약 1450ppm',
    creatorPick: { source: '치과의사 유튜브 채널 4곳 이상 성분 기준 추천 언급', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '쿠팡 · 약국 · 마트',
      ratingSummary: '거품 적지만 치과 권유로 정착한 장기 실사용자 다수',
      praised: '2주 이상 꾸준히 쓰면 찬물 시림 체감 감소 · 자극 적음',
      repeatedComplaint: '화한 박하향이나 풍성한 거품을 기대하면 밍밍하게 느껴진다는 평',
      trapNote: '화한 청량감(멘톨·강한 계면활성제)이 치아를 깨끗하게 해주는 게 아니라는 치의학 기준 부합'
    },
    deepSpecs: [
      { k: '불소 함량', v: '플루오르화나트륨 (불소로서 1,450 ppm)' },
      { k: '유효 성분 · 마모도', v: '질산칼륨 5% · 저연마(RDA 낮음)' },
      { k: '추천 대상', v: '충치 예방 우선 · 시린이 · 탄산/커피 잦은 직장인' }
    ],
    tierLadder: { budget: '페리오·2080 고불소 라인(1450ppm 확인)', reference: '센소다인 프로나멜 / 엘멕스(Elmex)' }
  },
  {
    id: 'curaprox-5460-brush',
    brand: 'CURAPROX',
    name: '큐라프로스 CS 5460 울트라소프트 칫솔',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '6천~9천 원대 (개당)',
    chips: ['5460가닥 Curen 미세모', '잇몸 마모 방지', '스위스 치과 레퍼런스'],
    oneLiner: '칫솔질에 힘이 세서 잇몸이 내려앉거나 치경부 마모가 걱정될 때 치과의사들이 1순위로 꼽는 고밀도 초극세모 칫솔.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '나일론 대신 물을 덜 흡수하는 Curen 폴리에스테르 모 5,460가닥이 빽빽해 칫솔모가 쉽게 벌어지지 않고 잇몸 자극이 극도로 적음',
      '팔각형(옥타곤) 손잡이로 45도 배스법 각도를 잡기 쉽도록 설계됨'
    ],
    checks: [
      '일반 칫솔 대비 헤드 크기가 약간 넓게 느껴질 수 있으므로 입이 작거나 어금니 안쪽이 닿기 힘든 분은 컴팩트(CS Smart 7600) 권장',
      '일반 마트 칫솔보다 가격대가 높고 모가 매우 부드러워 강한 시원함을 원하는 분에겐 호불호 갈림'
    ],
    tones: ['white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['컬러 포인트', '깔끔 미니멀'],
    pairIds: ['sensodyne-multicare', 'sus304-toothbrush-holder'],
    goodLine: '5,460가닥 고밀도 Curen 모로 잇몸 손상·치경부 마모를 막는 스위스 표준 칫솔',
    checkLine: '헤드 크기 확인(작은 입·어금니 안쪽은 CS Smart 추천) 및 부드러운 강도 호불호 체크',
    altName: '큐라프로스 CS 5460 또는 CS Smart(작은 헤드)',
    altSearchKeyword: '큐라프로스 5460 칫솔 정품',
    creatorPick: { source: '치과의사·교정/잇몸 관리 채널 다수 추천 언급', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '쿠팡 · 올리브영 · 공식몰',
      ratingSummary: '한 번 쓰면 일반 칫솔로 못 돌아간다는 재구매 후기 압도적',
      praised: '잇몸 피가 안 나고 치아 표면을 촘촘히 쓸어주는 감각',
      repeatedComplaint: '헤드가 생각보다 크다는 의견과 개당 가격 부담 중복 지적',
      trapNote: '교정인·잇몸 작은 분은 성인용 5460 대신 어린이/여성용으로 나온 CS Smart(7600모)가 훨씬 편할 수 있음'
    },
    deepSpecs: [
      { k: '필라멘트 수 · 굵기', v: 'Curen 모 5,460가닥 · 직경 0.10mm' },
      { k: '그립 설계', v: '옥타곤(8각) 핸들 · 45도 바스법 가이드' },
      { k: '교체 주기', v: '2~3개월 (일반 나일론 대비 탄성 유지 길음)' }
    ],
    tierLadder: { budget: '왕타 / 켄트 초극세모 입문 (2~4천)', reference: 'Curaprox CS 5460 / CS Smart · 필립스 소닉케어' }
  },
  {
    id: 'marvis-classic-toothpaste',
    brand: 'MARVIS',
    name: '마비스 클래식 스트롱 민트 치약 (이탈리아 감성 치약)',
    category: '구강·욕실케어',
    verdict: 'WARN',
    priceTier: '1.2~1.8만 원대',
    chips: ['인테리어 오브제 튜브', '불소 905ppm(저~중)', '고연마·강한 민트'],
    oneLiner: '세면대에 올려두면 가장 예쁜 이탈리아 레퍼런스 치약이지만, 고불소(1450ppm) 충치 방어나 저연마 잇몸 보호 기준으론 가성비·스펙 아쉬움이 있음.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '욕실 인테리어 포인트가 되는 클래식 알루미늄 튜브 패키지와 강렬하고 오래 남는 특유의 민트 향'
    ],
    cautions: [
      '국내 유통 정품 기준 불소 함량이 905~1000ppm 수준(일부 직구 무불소)이며 연마제(수산화알루미늄 등)와 강한 향료 비중이 높아 시린이엔 비추천'
    ],
    checks: [
      '충치·잇몸 관리 목적이면 아침은 마비스(기분 전환), 저녁 잠들기 전엔 1450ppm 저연마 치약으로 분리 사용하는 전략 추천',
      '직구/면세 구매 시 불소(Fluoride) 포함 버전인지 무불소(Fluoride-Free)인지 반드시 확인'
    ],
    tones: ['white-minimal', 'steel-modern', 'sage-terracotta'],
    styles: ['감성 빈티지', '컬러 포인트'],
    pairIds: ['sensodyne-multicare', 'sus304-toothbrush-holder'],
    goodLine: '세면대 분위기를 살리는 패키지 디자인과 강렬한 페퍼민트 청량감',
    checkLine: '저~중불소·상대적 고연마 스펙이므로 시린이·취침 전 고불소 케어용으론 비추천',
    altName: '센소다인 멀티케어(저녁용) + 마비스 소용량(외출/기분전환용)',
    altSearchKeyword: '마비스 클래식 스트롱 민트 치약',
    creatorPick: { source: '치과의사 채널 성분 분석 비교 영상 다수 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '올리브영 · 쿠팡 · 선물샵',
      ratingSummary: '집들이 선물·인테리어 만족도 최상 vs 치과 성분 기준 지적',
      praised: '양치 후 개운함·화장실에 놓았을 때 예쁨',
      repeatedComplaint: '가격 대비 양 적음, 알루미늄 튜브 구겨짐/샘, 이 시림 보고',
      trapNote: '집들이 선물로 자주 돌지만 정작 치아 건강 기능성 측면에선 성분표 확인이 필요한 대표 품목'
    },
    deepSpecs: [
      { k: '불소 함량', v: '약 905ppm (일부 해외 라인 무불소 주의)' },
      { k: '연마제 · 자극', v: '수산화알루미늄/실리카 + 강한 멘톨 향료' },
      { k: '권장 용도', v: '기분 전환·모닝 양치 (시린이·야간 케어는 고불소 분리)' }
    ],
    tierLadder: { budget: '센소다인 · 엘멕스 1450ppm 기능 중심', reference: '루치펠로 / 마비스 (디자인·향 중심)' }
  },
  {
    id: 'low-fluoride-charcoal-paste',
    brand: '시중 저가 미백·숯',
    name: '고연마 활성탄(숯) · 무불소 화이트닝 치약류',
    category: '구강·욕실케어',
    verdict: 'NOPE',
    priceTier: '5천~1.5만 원대',
    chips: ['높은 RDA 치아 마모', '무불소 충치 취약', '세면대 검은 물때'],
    oneLiner: '숯 가루나 강한 연마제로 겉면 착색만 긁어내는 방식이라 장기 사용 시 치아 법랑질(에나멜)이 닳아 치아가 더 누래 보이고 시려질 수 있음.',
    specs: { dust: 2, deposit: 1, trouble: 4 },
    checks: [
      '리뷰 검증: 양치 후 칫솔모와 세면대 실리콘 틈새에 검은 숯 잔여물이 끼고 이가 시려졌다는 불만 반복',
      '무불소·저불소 제품이 많아 성인 충치 예방에 불리함'
    ],
    tones: ['steel-modern'],
    styles: ['모던·스틸'],
    pairIds: ['sensodyne-multicare', 'curaprox-5460-brush'],
    goodLine: '일시적 커피·와인 표면 착색 제거 체감',
    checkLine: '고연마(높은 RDA)로 인한 법랑질 마모·시린이 및 세면대 착색 주의',
    altName: '과산화수소 저농도 공식 미백 패치 또는 센소다인/오랄비 저연마 고불소',
    altSearchKeyword: '센소다인 멀티케어 치약',
    creatorPick: { source: '치과의사 채널 비추천·주의 치약 유형 언급', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: 'SNS 광고 · 오픈마켓',
      ratingSummary: '"한 번에 하얘진다" 광고 대비 실사용자 시림·오염 불만',
      praised: '거품 색깔과 즉각적인 개운함',
      repeatedComplaint: '칫솔모 검게 물듦, 잇몸·치아 시림 증가, 미백 효과 미미 지적',
      trapNote: '화학적 미백(과산화수소)이 아닌 물리적 숯 연마는 치아 표면을 깎아내는 원리임을 알아야 함'
    },
    deepSpecs: [
      { k: '연마도 리스크', v: '고연마 RDA 경향 (에나멜 마모 시 상아질 비침으로 더 누래짐)' },
      { k: '불소 유무', v: '무불소 또는 저불소 비율 높음' },
      { k: '욕실 관리', v: '세면대 실리콘·흰 수건 검은 얼룩 주의' }
    ],
    tierLadder: { budget: '일반 1450ppm 불소치약 + 연 1회 스케일링', reference: '식약처 허가 과산화수소 미백제 + 저연마 치약 병행' }
  },
  {
    id: 'daiso-ceramic-filter-head',
    brand: '초저가 비인증',
    name: '1만 원 미만 초저가 비인증 필터 샤워기 헤드',
    category: '구강·욕실케어',
    verdict: 'NOPE',
    priceTier: '3천~9천 원대',
    chips: ['나사선 물샘 불량', '플라스틱 크랙', '필터 인증 불명확'],
    oneLiner: '본체 나사 결합부 플라스틱 두께가 얇아 수압에 금세 금이 가거나 호스 연결부에서 물이 옆으로 새고 리필 규격이 호환되지 않는 경우 많음.',
    specs: { dust: 1, deposit: 2, trouble: 5 },
    checks: [
      '리뷰 검증: "1~2주 만에 손잡이 이음새에서 물줄기가 뿜어져 나온다", "고무 패킹 빠져 수압 약해짐" 불만 다수',
      'KC 위생안전인증(또는 NSF) 없는 저가 카트리지는 오히려 세균 번식·압력 저하 유발'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀'],
    pairIds: ['ss304-tension-bath-rod', 'bodum-towel-40s-hotel'],
    goodLine: '당장 급할 때 1만 원 아래로 달아보는 초기 진입 가격',
    checkLine: '수압 누수·플라스틱 내압 크랙 및 KC 인증/필터 호환 불가',
    altName: '바디럽 퓨어썸 / 닥터피엘 KC인증 정품 필터 샤워기',
    altSearchKeyword: '바디럽 퓨어썸 샤워기 KC인증',
    creatorPick: { source: '살림·자취 리뷰 채널 인증 체크 강조 품목', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '오픈마켓 · 저가몰',
      ratingSummary: '첫날 수압 상승 별점 높으나 1개월 내 파손/누수 후기 급증',
      praised: '싸고 미세 살수판 때문에 수압이 세진 느낌',
      repeatedComplaint: '온수 사용 시 결합부 휨·누수, 리필 단종으로 본체 통째 폐기 중복 지적',
      trapNote: '샤워기 헤드 나사 규격(국제표준 G1/2)은 같아도 내부 카트리지 직경이 제각각이라 호환 리필을 못 구함'
    },
    deepSpecs: [
      { k: '내압·재질', v: '저가 ABS/PC 접합부 (온수 반복 시 열변형 누수)' },
      { k: '필터 규격', v: '비표준 OEM 카트리지 (장기 수급 불확실)' },
      { k: '필수 인증', v: '수도용 자재 위생안전인증(KC) 확인 필요' }
    ],
    tierLadder: { budget: '스텐 살수판 일반 무필터 헤드(고장 없음)', reference: '바디럽 퓨어썸 / 대림바스 KC인증 정품 라인' }
  },
  {
    id: 'bodum-towel-40s-hotel',
    brand: '송월·코마사',
    name: '40수 코마사 190~200g 호텔 수건 세트',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '2~4만 원대 (5~10장)',
    chips: ['원룸 최적 건조 속도', '먼지 덜 날리는 코마사', '과밀도 70수보다 쉰내 적음'],
    oneLiner: '무조건 비싸고 두꺼운 70수(230g+) 수건보다 40수 190~200g 코마사가 통풍 약한 원룸에서 빠르게 마르고 쉰내가 훨씬 덜 남.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '코마사 공정으로 짧은 잔털을 빗어내 첫 세탁 후 얼굴에 수건 먼지가 덜 묻음',
      '190~200g 적정 중량이라 좁은 실내 건조 환경에서도 밤사이 보송하게 말라 세균·쉰내 발생이 적음'
    ],
    checks: [
      '세탁 시 섬유유연제를 쓰면 코팅막 때문에 물 흡수가 떨어지고 보풀이 올라오므로 단독 세탁 + 울코스 권장',
      '첫 사용 전 물로 단독 1~2회 헹굼 세탁하면 잔사가 거의 사라짐'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['oxyclean-sodium-percarbonate', 'citric-acid-cleaner'],
    goodLine: '실내 건조가 잦은 원룸에서 빠른 건조·적은 먼지·도톰함 균형이 가장 좋은 40수 200g 수건',
    checkLine: '섬유유연제 금지(흡수력 저하) 및 처음 2회 단독 세탁 필수',
    altName: '송월타월 40수 코마사 200g 5~10장 세트 (무채색 통일)',
    altSearchKeyword: '송월타월 40수 코마사 200g',
    creatorPick: { source: '살림·호텔수건 비교 채널 40수 적정론 다수 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 브랜드몰',
      ratingSummary: '고중량 수건 썼다가 안 말라서 40수 200g으로 정착한 후기 다수',
      praised: '도톰하면서도 다음날 아침이면 다 마르는 실용성',
      repeatedComplaint: '유연제 써서 물 안 닦인다는 오해와 초기 잔털 세탁 언급',
      trapNote: '70수·240g 초고중량은 건조기가 없거나 햇빛 약한 원룸에선 쉰내 주범이 되기 쉬움'
    },
    deepSpecs: [
      { k: '원사 · 공정', v: '면 100% 40수 코마사 (잔털 제거 코밍 가공)' },
      { k: '권장 중량', v: '180 ~ 200g/장 (약 450~500 GSM 밸런스)' },
      { k: '세탁 금기', v: '섬유유연제 비추천 · 단독 물세탁 + 그늘 건조' }
    ],
    tierLadder: { budget: '30수·40수 180g 기본 면타월', reference: '송월 40수 200g / 테클라·아비데코(유럽 브랜드)' }
  },
  {
    id: 'sus304-toothbrush-holder',
    brand: 'LIVING',
    name: '스테인리스 304 물빠짐 무타공 칫솔·전동칫솔 거치대',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['바닥 물고임 곰팡이 0%', '전동칫솔 수납', 'SUS304 녹 방지'],
    oneLiner: '바닥이 막힌 도자기/플라스틱 칫솔통에 물과 치약이 고여 붉은 물때·곰팡이가 끼던 문제를 완전히 없애는 개방형 거치대.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '공중에 띄워 칫솔모와 바닥이 모두 즉시 건조되므로 세면대 위 물때 청소가 압도적으로 편해짐',
      '전동칫솔 본체와 면도기까지 깔끔하게 분리 거치 가능'
    ],
    checks: [
      '타일 부착형(비접착/겔패드) 고를 땐 굴곡진 타일이나 줄눈 위를 피해 매끈한 타일/거울 면에 부착',
      '부착 테이프가 아닌 방수 겔/압착 방식인지 확인해 원상복구 감점 방지'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['curaprox-5460-brush', 'sensodyne-multicare'],
    goodLine: '물고임 없이 칫솔·전동칫솔을 공중 건조해 욕실 붉은 물때를 없애는 SUS304 거치대',
    checkLine: '줄눈 피한 매끈 타일 부착 및 방수 패드 접착 잔여물 주의',
    altName: '스탠드형 또는 거울 부착형 스텐304 칫솔살균/건조 거치대',
    altSearchKeyword: '스텐304 칫솔 거치대 물빠짐',
    creatorPick: { source: '미니멀 욕실 정리 채널 추천 언급', sponsored: false, crossCount: 2 },
    reviewPulse: {
      market: '쿠팡 · 오늘의집',
      ratingSummary: '도자기 칫솔통 물때 지겨워서 바꾼 후기 만족도 높음',
      praised: '바닥 닦을 필요 없어짐, 칫솔 4개+치약 한 번에 정리',
      repeatedComplaint: '3M 테이프 동봉 제품 벽 타일 부착 후 떼기 힘들다는 지적(거울 부착 권장)',
      trapNote: '접착 패드가 걱정된다면 타일 대신 욕실 거울 하단에 붙이거나 세면대 위 스탠드형 물빠짐 트레이 선택'
    },
    deepSpecs: [
      { k: '소재', v: 'SUS 304 스테인리스 (방청 내구성)' },
      { k: '배수 구조', v: '하부 오픈 스켈레톤 (물고임 0%)' },
      { k: '원상복구 팁', v: '타일보다 유리 거울 면 부착 시 제거 흔적 없음' }
    ],
    tierLadder: { budget: '스탠드형 규조토/스텐 트레이 (1만)', reference: '야마자키(YAMAZAKI) 타워 욕실 거치 시리즈' }
  },

  // ==================== 10. 주방 · 소형가전 (7종: 스펙·안전·가성비 검증) ====================
  {
    id: 'carepod-stainless-humidifier',
    brand: 'CAREPOD',
    name: '케어팟 큐브/오리지널 스텐 가습기',
    category: '소형가전·주방',
    verdict: 'PASS',
    priceTier: '12~19만 원대',
    chips: ['수조 통스텐 열탕소독', '세척 부품 딱 3개', '세균 걱정 극소화'],
    oneLiner: '가습기 세척이 귀찮아 곰팡이를 마시게 되는 자취방에서, 밥솥 내솥처럼 물통을 통째로 꺼내 열탕 소독할 수 있는 세척 종결 가습기.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '복잡한 구멍이나 틈새 없이 수조·진동자·뚜껑 3개 부품만 분리해 주방세제 설거지 및 열탕 소독이 1분 만에 끝남',
      '스테인리스 304 수조라 플라스틱 스크래치 세균 번식 걱정이 적고 가습량(최대 330cc/h)도 원룸에 충분함'
    ],
    checks: [
      '초음파 방식(X31S 등)은 바닥이 젖을 수 있으므로 높은 스툴·협탁 위에 두고 사용, 온풍·저온가열 겸용 여부는 모델명 확인',
      '수돗물 대신 정수물 사용 시 하얀 석회 가루 분진을 줄일 수 있음(단, 세균 번식 막기 위해 매일 물 갈기 권장)'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['xiaomi-smart-air-4', 'desker-desk'],
    goodLine: '복잡한 틈새 없이 수조 통스텐 3파트 분리로 1분 열탕 소독 가능한 가습기',
    checkLine: '초음파 방식 특성상 협탁 위 배치 권장(바닥 결로 방지) 및 매일 물 교체',
    altName: '케어팟 X31S(초음파) / X50V(저온가열) 또는 스텐 가열식 가습기',
    altSearchKeyword: '케어팟 스텐 가습기',
    creatorPick: { source: '비염·가전·살림 채널 장기 사용 추천 1순위 언급', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '오늘의집 · 쿠팡 · 브랜드몰',
      ratingSummary: '플라스틱 가습기 세척 지쳐 넘어온 유저 정착률 최상위',
      praised: '내솥처럼 설거지되는 구조 덕분에 매일 씻기 부담 없음',
      repeatedComplaint: '물 떨어지는 소리(또르르) 호불호 및 정수/수돗물 분진 관련 언급',
      trapNote: '가습 성능보다 "내가 일주일 뒤에도 진짜 씻어서 쓸 수 있는 구조인가"가 가습기 선택의 핵심'
    },
    deepSpecs: [
      { k: '수조 재질', v: 'SUS 304 통스테인리스 (열탕·식기세척기 가능)' },
      { k: '분해 부품', v: '3개 (커버 · 내솥 · 진동자/스틱)' },
      { k: '용량 · 소비전력', v: '4.0L · 약 30W (가열식 모델은 별도 확인)' }
    ],
    tierLadder: { budget: '스텐 통세척 가열/초음파 보급형 (6~9만)', reference: 'Carepod · 조지루시/발뮤다 레인(기화식)' }
  },
  {
    id: 'ultrasonic-mini-mood-humidifier',
    brand: 'SNS·저가형',
    name: '1~2만 원대 무드등 일체형 미니 초음파 가습기',
    category: '소형가전·주방',
    verdict: 'NOPE',
    priceTier: '1~2만 원대',
    chips: ['내부 곰팡이 세척 불가', '물 부족 가습효과 미미', '필터 코튼 부패'],
    oneLiner: '귀여운 무드등처럼 책상에 두기 좋지만, 좁은 구멍과 흡수 솜(코튼 필터) 내부를 씻을 수 없어 1주일만 지나도 붉은 물때·세균이 공기 중으로 분무됨.',
    specs: { dust: 2, deposit: 1, trouble: 5 },
    checks: [
      '리뷰 검증: 필터 교체 주기를 놓치면 냄새가 나고 충전 포트(C타입)로 물이 새어 고장 난다는 불만 매우 많음',
      '분무량(30~50ml/h)이 너무 적어 4평 원룸 습도조차 1~2% 올리기 역부족'
    ],
    tones: ['white-minimal', 'butter-pastel'],
    styles: ['깔끔 미니멀'],
    pairIds: ['carepod-stainless-humidifier'],
    goodLine: '작고 예쁜 무드등 겸용 소품 디자인',
    checkLine: '진동자·솜필터 내부 세척 불가(세균 분무 위험) 및 실질 가습량 미미',
    altName: '손이 통째로 들어가는 통세척 스테인리스 가습기 (2L 이상)',
    altSearchKeyword: '통세척 스텐 가습기',
    creatorPick: { source: '가전·비염 관리 채널 주의 품목 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 카카오선물하기',
      ratingSummary: '귀여운 디자인 별점 높지만 한 철 쓰고 버리는 소모품 비율 높음',
      praised: '책상 바로 코앞 습기 느낌과 예쁜 LED',
      repeatedComplaint: '솜 필터 악취, 책상 바닥 젖음, 2개월 내 분무량 급감 중복 지적',
      trapNote: '호흡기로 바로 들어가는 가습기는 청소 안 되는 일체형보다 손 들어가는 구조가 필수'
    },
    deepSpecs: [
      { k: '구조 한계', v: '일체형 진동자 + 코튼 심지(세척·건조 불리)' },
      { k: '분무량', v: '약 35~50ml/h (실내 습도 개선 효과 극히 낮음)' },
      { k: '위생 위험', v: '물통 내 물때 방치 시 바이오필름·미스트 흡입 주의' }
    ],
    tierLadder: { budget: '손 들어가는 대용량 통세척 가습기 (4~6만)', reference: '케어팟 SUS304 스텐 가습기 (12만+)' }
  },
  {
    id: 'de-longhi-stainless-kettle',
    brand: '드롱기·테팔',
    name: '내부 이음매 없는 통스테인리스 304 전기포트 (1~1.5L)',
    category: '소형가전·주방',
    verdict: 'PASS',
    priceTier: '4~9만 원대',
    chips: ['내부 플라스틱 접촉 0%', '환경호르몬 걱정 적음', '구연산 1분 세척'],
    oneLiner: '가열되는 물통 안쪽이 실리콘 이음매나 플라스틱 수위창 없이 통스테인리스 304로 찍혀 나와 미세플라스틱·누수 걱정이 적은 정석 전기포트.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '100도로 물을 끓일 때 플라스틱 수위창이나 접착제가 물에 닿지 않아 위생적임',
      '이중 단열 구조(쿨터치) 모델을 고르면 겉면이 뜨겁지 않고 보온 유지력도 좋음'
    ],
    checks: [
      '구입 전 반드시 "뚜껑 안쪽(증기 닿는 면)까지 스테인리스인지" 상세 이미지 확인',
      '바닥 하얀 석회 얼룩은 고장이 아니라 물속 미네랄이므로 구연산 반 스푼 넣고 한 번 끓이면 즉시 복원'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['citric-acid-cleaner', 'ikea-docksta'],
    goodLine: '내부 플라스틱 수위창·이음매 없이 물과 닿는 면을 SUS304 스텐으로 막은 위생 전기포트',
    checkLine: '뚜껑 안쪽 스텐 처리 여부 확인 및 스테인리스 이중벽 무게감 체크',
    altName: '테팔·필립스·유니맥스 통스텐 304 이중단열 전기포트',
    altSearchKeyword: '통스테인리스 304 이중단열 전기포트',
    creatorPick: { source: '주방가전·환경호르몬 체크 채널 다수 추천', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 오늘의집',
      ratingSummary: '유리포트 물때·플라스틱 냄새 피해서 갈아탄 만족 후기 중심',
      praised: '플라스틱 물 냄새 전혀 없고 겉이 안 뜨거워 안전함',
      repeatedComplaint: '내부에 물 양이 안 보여 무게로 가늠하거나 뚜껑을 열어야 하는 점 언급',
      trapNote: '수위창이 달린 포트는 고온에 닿는 플라스틱 실리콘 패킹 경화로 몇 년 뒤 누수가 생기는 경우가 많음'
    },
    deepSpecs: [
      { k: '내부 재질', v: '심리스 SUS 304 (이음매 없는 일체 성형)' },
      { k: '단열 · 안전', v: '이중벽 구조 (외부 화상 방지 · 보온 연장)' },
      { k: '소비전력', v: '1500~1850W (멀티탭 말고 벽 콘센트 직결 권장)' }
    ],
    tierLadder: { budget: '국내 통스텐304 이중단열 포트 (3~5만)', reference: '발뮤다 더 팟 / 브레빌 온도조절 주전자' }
  },
  {
    id: 'cheap-nonstick-pan-thin',
    brand: '초저가 보급형',
    name: '1만 원 이하 초경량 알루미늄 불소수지 코팅 프라이팬',
    category: '소형가전·주방',
    verdict: 'NOPE',
    priceTier: '6천~1만 원대',
    chips: ['바닥 열변형 휘어짐', '3개월 코팅 벗겨짐', '인덕션 인식 불량'],
    oneLiner: '바닥 두께가 너무 얇아 강불에 두 번만 구워도 가운데가 볼록하게 휘고 2~3개월 만에 계란 프라이가 눌어붙기 시작함.',
    specs: { dust: 1, deposit: 1, trouble: 5 },
    checks: [
      '리뷰 검증: "인덕션에서 달그락거리며 열이 한쪽으로만 쏠린다", "코팅이 너무 빨리 벗겨져 계속 새로 산다" 중복 불만',
      '중저가 코팅팬이라도 바닥 두께 3mm 이상·무게감 있는 통주물/고압 단조 제품을 사야 1~2년 이상 편하게 씀'
    ],
    tones: ['steel-modern'],
    styles: ['모던·스틸'],
    pairIds: ['tpu-antibacterial-board', 'oxyclean-sodium-percarbonate'],
    goodLine: '손목 힘 약한 사람도 한 손으로 들 만큼 매우 가벼운 무게',
    checkLine: '얇은 바닥 열변형(인덕션 떨림·기름 쏠림) 및 3개월 내 코팅 수명 종료',
    altName: '테팔 티타늄 코팅(인덕션 겸용) 또는 해피콜 통주물 3mm+ 팬',
    altSearchKeyword: '테팔 티타늄 인덕션 프라이팬',
    creatorPick: { source: '요리·자취 살림 채널 가성비 함정 품목 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '다이소 · 저가 오픈마켓',
      ratingSummary: '잠깐 쓰고 버릴 생각으로 샀다가 요리 스트레스 호소 다수',
      praised: '싸고 가벼워서 부담 없이 버릴 수 있음',
      repeatedComplaint: '중앙이 볼록 솟아 기름이 가장자리로 도망감, 2달 만에 눌어붙음 지적',
      trapNote: '1만 원 팬 4번 바꾸는 것보다 2~3만 원대 두꺼운 인덕션용 팬 1개 사고 실리콘 뒤집개 쓰는 게 훨씬 이득'
    },
    deepSpecs: [
      { k: '판 두께', v: '1.5~2.0mm 미만 프레스 알루미늄 (열충격 취약)' },
      { k: '코팅 내구', v: '단층 저가 PTFE · 중불 이상 예열 시 급속 노화' },
      { k: '대체 기준', v: '바닥 두께 3.0mm 이상 단조/통주물 + PFOA Free 확인' }
    ],
    tierLadder: { budget: '테팔 · 해피콜 티타늄 인덕션 팬 (2.5~4만)', reference: '스텐 316L 통3중/5중 (휘슬러·드부이에·올클래드)' }
  },
  {
    id: 'tpu-antibacterial-board',
    brand: '도블레·락앤락',
    name: '두꺼운 TPU 항균 도마 (열탕 소독 가능)',
    category: '소형가전·주방',
    verdict: 'PASS',
    priceTier: '1.5~3만 원대',
    chips: ['열탕 소독 가능', '미세플라스틱 가루 적음', '빠른 건조'],
    oneLiner: '기존 딱딱한 PP 플라스틱 도마의 칼집 미세플라스틱 문제와 나무 도마의 곰팡이·건조 스트레스를 동시에 줄여주는 자취방 주방 표준 도마.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '탄성 있는 TPU(열가소성 폴리우레탄) 소재라 칼날 손상을 줄이고 칼집 파편이 덜 떨어짐',
      '팔팔 끓는 물을 부어 10초 열탕 소독이 가능해 닭고기·채소 위생 관리가 매우 간편함'
    ],
    checks: [
      '너무 얇은 1.5~2mm TPU 도마는 사용 중 끝이 말려 올라올 수 있으므로 4mm 이상 두께 또는 인덱스 스탠드 세트를 추천',
      '김치 국물·카레 색배임은 햇빛에 두거나 과탄산/식초로 닦으면 옅어지나 진한 색상은 어두운 컬러 도마로 분리 권장'
    ],
    tones: ['white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '컬러 포인트'],
    pairIds: ['de-longhi-stainless-kettle', 'oxyclean-sodium-percarbonate'],
    goodLine: '열탕 소독 가능·칼집 미세플라스틱 감소·물기 건조까지 빠른 원룸 주방 최적화 도마',
    checkLine: '얇은 2mm 시트형 말림 주의(4mm+ 권장) 및 김치 색배임 대비 컬러 선택',
    altName: '도블레 / 락앤락 두꺼운 TPU 항균 인덱스 도마 세트',
    altSearchKeyword: 'TPU 항균 도마 열탕소독',
    creatorPick: { source: '살림·위생 전문가 채널 PP 대체 추천템 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 컬리',
      ratingSummary: '나무 도마 곰팡이·PP 도마 칼집 때문에 갈아탄 만족 후기 다수',
      praised: '뜨거운 물 부어도 안 휘고 칼 닿는 소리가 부드러움',
      repeatedComplaint: '얇은 모델 끝부분 말림 및 연한 베이지 색상의 김치 이염 지적',
      trapNote: '생닭/생선용과 과일/채소용 2장으로 색상 구분해 쓰면 위생 관리가 완벽해짐'
    },
    deepSpecs: [
      { k: '소재 · 내열', v: '열가소성 폴리우레탄(TPU) · 내열 최대 ~150°C' },
      { k: '권장 두께', v: '4mm 이상 (변형·미끄럼 방지)' },
      { k: '소독법', v: '끓는 물 10초 샤워 소독 / 식세기는 변형 주의' }
    ],
    tierLadder: { budget: 'TPU 두꺼운 단품 도마 1~2만', reference: '요시다/도블레 인덱스 스탠드 TPU 세트' }
  },
  {
    id: 'camphor-wood-board',
    brand: '해외·원목 브랜드',
    name: '호주 캄포 원목 도마 (감성 플레이팅 겸용)',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '3~7만 원대',
    chips: ['자연 향균·플레이팅 감성', '물기 방치 시 갈라짐', '정기 오일링 필수'],
    oneLiner: '홈카페 플레이팅과 칼 닿는 손맛은 최고지만 물에 불려두면 바로 갈라지고 틈새 곰팡이가 생겨 설거지를 바로 끝내는 부지런한 자취생에게만 적합함.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '캄포 나무 고유의 향균 성분과 아름다운 나뭇결 덕분에 브런치·스테이크 플레이팅 보드로 훌륭함'
    ],
    cautions: [
      '식기세척기 절대 금지, 물 담금 금지, 세워서 자연 건조 후 주기적으로 포도씨유/미네랄오일 코팅이 필요함'
    ],
    checks: [
      '저가 원목 도마 중 집성목(본드 접합) 제품은 물 닿으면 접합선이 벌어지므로 통원목(솔리드) 여부 확인',
      '김치·생고기 손질용보다는 빵·과일·플레이팅 전용으로 쓰는 것이 관리 수명이 김'
    ],
    tones: ['oak-natural', 'walnut-vintage'],
    styles: ['포근 내추럴', '감성 빈티지'],
    pairIds: ['tpu-antibacterial-board', 'de-longhi-stainless-kettle'],
    goodLine: '자연스러운 나뭇결과 칼날 보호가 뛰어난 감성 플레이팅 겸용 통원목 도마',
    checkLine: '물기 방치 시 휨·갈라짐 위험과 주기적 오일 관리 필요 여부 체크',
    altName: 'TPU 도마(조리용) + 미니 캄포 보드(빵·플레이팅 전용 분리)',
    altSearchKeyword: '통원목 호주 캄포 도마',
    creatorPick: { source: '홈카페·요리 유튜버 플레이팅용 언급(관리법 주의 포함)', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '오늘의집 · 브랜드몰',
      ratingSummary: '디자인 만족도 최상 vs 건조 관리 소홀로 금 간 후기 공존',
      praised: '음식 올려만 둬도 사진이 잘 나오고 향이 좋음',
      repeatedComplaint: '식세기에 넣었거나 싱크대 물 담금 후 갈라짐·거칠어짐 보고',
      trapNote: '물·세제·김치 국물에 닿는 일상 조리는 TPU 도마로 쓰고, 나무 도마는 건식 플레이팅 전용이 가장 이상적'
    },
    deepSpecs: [
      { k: '목재 유형', v: '캄포 통원목 권장 (저가 집성목 본드 라인 주의)' },
      { k: '금기 사항', v: '식기세척기·열탕 소독·장시간 물 불림 불가' },
      { k: '관리 루틴', v: '마른 행주 닦기 + 1~2개월 1회 푸드그레이드 미네랄오일' }
    ],
    tierLadder: { budget: 'TPU 도마 (조리 실사용)', reference: '호주 정품 통캄포 · 엔드그레인 도마 (플레이팅/고급 칼용)' }
  },
  {
    id: 'thermoelectric-mini-dehumidifier',
    brand: '쿠팡·저가형',
    name: '펠티어 소자 미니 제습기 (3~6만 원대 소형)',
    category: '소형가전·주방',
    verdict: 'NOPE',
    priceTier: '3~6만 원대',
    chips: ['하루 제습량 300ml 수준', '장마철 체감 효과 0%', '어댑터 발열 주의'],
    oneLiner: '작고 조용해 보이지만 컴프레셔가 없는 펠티어 방식은 하루 제습량이 종이컵 1~2잔 수준이라 4평 원룸 빨래 건조·결로 방지에 거의 효과가 없음.',
    specs: { dust: 2, deposit: 1, trouble: 4 },
    checks: [
      '리뷰 검증: "물통은 조그만 게 일주일 틀어도 반밖에 안 찬다", "방 습도가 75%에서 전혀 안 내려간다"는 불만 압도적',
      '옷장 내부(밀폐 0.5평) 국소용이 아니라 방 전체 습기 제거 목적이면 반드시 일일 제습량 6L 이상 컴프레셔 제습기 선택'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['carepod-stainless-humidifier'],
    goodLine: '작은 크기로 옷장·신발장 같은 좁은 밀폐 공간 안에 두기 쉬운 크기',
    checkLine: '일일 제습량 0.3L 수준이라 원룸 전체 습기·장마 빨래 건조에는 무력함',
    altName: '일일 제습량 6~10L+ 컴프레셔 제습기 (위닉스·캐리어·LG 등)',
    altSearchKeyword: '위닉스 뽀송 10L 컴프레셔 제습기',
    creatorPick: { source: '가전 분석 유튜버 대표 헛돈 방지 품목 언급', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '쿠팡 · 오늘의집',
      ratingSummary: '겉모양 보고 샀다가 장마철에 결국 컴프레셔 제습기 다시 산 후기 다수',
      praised: '가볍고 소리가 조용하며 가격이 쌈',
      repeatedComplaint: '방 습도 수치 변화 없음, 여름철 더운 바람만 나오고 물 거의 안 고임 중복 지적',
      trapNote: '제품 설명에 "500ml/일"이 적혀 있어도 최적 조건(30도 80%) 수치라 실생활에선 하루 150~250ml 수준'
    },
    deepSpecs: [
      { k: '제습 원리', v: '펠티어(열전반도체) 방식 · 소비전력 25~45W' },
      { k: '실제 일일 제습량', v: '약 0.2 ~ 0.4L/일 (컴프레셔식 대비 1/20 수준)' },
      { k: '원룸 권장 스펙', v: '방 전체용은 컴프레셔식 최소 6~12L/일 이상 필수' }
    ],
    tierLadder: { budget: '염화칼슘 물먹는하마(옷장용) + 서큘레이터 환기', reference: '위닉스/캐리어 10~12L 컴프레셔 제습기 (15~25만)' }
  },
  {
    id: 'xiaomi-smart-air-4',
    brand: 'XIAOMI',
    name: '샤오미 스마트 공기청정기 4 라이트 / 4',
    category: '소형가전·주방',
    verdict: 'PASS',
    priceTier: '9~15만 원대',
    chips: ['원룸 CADR 가성비 1위', '원통형 360도 흡입', '호환 필터 수급 용이'],
    oneLiner: '바닥 면적 A4 용지 한 장 크기로 6~10평 원룸 미세먼지·요리 냄새를 빠르게 잡는 실속형 공기청정기.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '작은 원통형 풋프린트 덕분에 좁은 방 구석에 세워두기 좋고 앱 연동 및 필터 교체 비용이 합리적임',
      '시간당 공기청정화율(CADR 360㎡/h 전후)이 동가격대 국내 미니 공기청정기보다 높아 실제 먼지 제거 속도가 빠름'
    ],
    checks: [
      '전용 필터를 고를 땐 단순 부직포가 아닌 HEPA H13 + 활성탄 탈취층 포함 여부 확인',
      '실시간 미세먼지 센서(레이저) 주변을 몇 달에 한 번 면봉으로 닦아주어야 수치 오차를 막을 수 있음'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['carepod-stainless-humidifier', '3m-scotch-lint-roller'],
    goodLine: 'A4 한 장 풋프린트에 높은 CADR 성능을 갖춘 원룸·반려동물 가정 가성비 공기청정기',
    checkLine: '정품/호환 필터 선택 시 HEPA 등급·활성탄 포함 여부 및 레이저 센서 청소 체크',
    altName: '샤오미 스마트 공기청정기 4 라이트 또는 위닉스 제로S',
    altSearchKeyword: '샤오미 스마트 공기청정기 4 라이트',
    creatorPick: { source: '가전·자취 IT 채널 가성비 레퍼런스 언급 다수', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '쿠팡 · 네이버',
      ratingSummary: '비싼 브랜드 대비 CADR/가격 효율로 장기 만족도 높음',
      praised: '자리 적게 차지함, 요리 후 자동 모드 반응 빠름, 저렴한 유지비',
      repeatedComplaint: '터보 모드 소음 및 상단 팬 그릴 내부 먼지 청소 번거로움 언급',
      trapNote: '미니 탁상형(3~5만 원대)은 CADR이 너무 낮아 실효성이 떨어지므로 원룸이라도 8평+급 이상 권장'
    },
    deepSpecs: [
      { k: '청정능력(CADR)', v: '약 360 ㎡/h (라이트 기준 · 약 9~13평 커버)' },
      { k: '필터 구조', v: '360도 원통형 헤파 + 활성탄 (필터 유지비 연 2~3만)' },
      { k: '소비전력 · 크기', v: '약 30W 전후 · 바닥 24×24cm' }
    ],
    tierLadder: { budget: '샤오미 에어 4 라이트 / 위닉스 타워프라임', reference: 'LG 퓨리케어 360 / 블루에어' }
  },
  {
    id: 'anker-gan-65w-charger',
    brand: 'Anker',
    name: '앤커(Anker) 735 / 나노2 65W GaN 3포트 멀티 고속충전기',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '4~6만 원대',
    chips: ['노트북 벽돌 어댑터 대체', '데스크 선 1줄 통합', '포트 재분배 순간 끊김 주의'],
    oneLiner: '무거운 노트북 정품 어댑터와 스마트폰 충전기 여러 개를 손바닥 반 크기 GaN 1개로 통합해 멀티탭 자리를 크게 줄여주는 데스크테리어 기본템.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      'USB-C 2개 + USB-A 1개 구성으로 맥북·아이패드·스마트폰을 콘센트 1구에서 동시에 충전해 멀티탭 간섭이 사라짐',
      '질화갈륨(GaN) 소자 덕분에 일반 실리콘 65W 어댑터보다 부피가 훨씬 작아 카페·출근 가방 휴대용으로도 겸용 가능함'
    ],
    checks: [
      '멀티 포트 제품은 다른 기기를 추가로 꽂을 때 전력 배분 재계산 때문에 기존 기기 충전이 1~2초 끊겼다가 재연결되는 특성이 있음',
      '100W 이상 고사양 윈도우 노트북이나 C타입 고속 케이블(E-Marker 100W 지원) 미사용 시 최대 속도가 제한됨'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['caldigit-ts4-dock', 'logitech-mx-master-3s'],
    goodLine: '큰 노트북 벽돌 어댑터와 충전기 3개를 하나로 통합하는 초소형 65W GaN 멀티 충전기',
    checkLine: '다중 포트 추가 연결 시 출력 재분배로 순간 재연결 발생 여부와 100W 케이블 호환 체크',
    altName: '앤커 65W~100W GaN 충전기 (접지형/고정 데스크용은 접지 플러그 모델 추천)',
    altSearchKeyword: '앤커 735 65W GaN 충전기',
    creatorPick: { source: 'IT·데스크 셋업 유튜버 가성비 멀티 충전기 다수 언급', sponsored: false, crossCount: 6 },
    reviewPulse: {
      market: '쿠팡 · 네이버 브랜드스토어',
      ratingSummary: '휴대성·포트 통합 만족도 최상 vs 꽂을 때 잠깐 끊김·비접지 정전기 언급 공존',
      praised: '무거운 노트북 벽돌 어댑터 치워서 책상 깔끔함, 발열 제어 준수',
      repeatedComplaint: '새 기기 연결할 때마다 1초 재부팅처럼 끊기는 현상 및 비접지 모델 미세 전류 느낌 지적',
      trapNote: '노트북·키보드 등 항시 거치할 데스크용이라면 비접지 어댑터보다 접지 단자가 있는 데스크 스테이션형이 미세 전류(찌릿함) 방지에 유리'
    },
    deepSpecs: [
      { k: '최대 출력', v: '단독 65W (PD 3.0 / PPS) · 3포트 동시 시 45W+20W 등 자동 분배' },
      { k: '단자 구성', v: 'USB-C × 2 + USB-A × 1 (100W E-Marker CtoC 케이블 별도 확인)' },
      { k: '체크 포인트', v: '고속 충전 2포트 이상 동시 연결 시 발열·포트 재분배 끊김 특성' }
    ],
    tierLadder: { budget: '베이스어스/유그린 65W GaN', reference: '앤커 프라임 100W / 접지형 데스크 충전 스테이션' }
  },
  {
    id: 'briosin-kitchen-cleaner',
    brand: 'Briochin',
    name: '브리오신(Briochin) 키친 클리너 · 다목적 사봉느와르 세정제',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '1~2만 원대',
    chips: ['에코서트 인증 성분', '주방 기름때 강력 분해', '천연 대리석 사용 금지'],
    oneLiner: '찌든 인덕션·가스레인지 후드 기름때를 독한 락스 냄새 없이 빠르게 녹여주는 프랑스 자연유래 주방 세정제.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '프랑스 에코서트 인증 자연 유래 성분 기반에 MIT/CMIT 유해 성분이 불검출돼 원룸 좁은 주방에서도 부담이 덜함',
      '스프레이로 뿌리고 3~5분 기다렸다 행주로 닦기만 해도 눌어붙은 볶음 요리 기름막이 쉽게 제거됨'
    ],
    checks: [
      '천연 대리석(마블 상판)에는 표면 부식·백화 위험이 있으므로 절대 사용 금지',
      '인조 대리석 싱크대나 도장된 가구·코팅 면에는 구석에 소량 테스트 후 맑은 물걸레로 잔여물 헹굼 권장'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['citric-acid-cleaner', 'oxyclean-sodium-percarbonate'],
    goodLine: '에코서트 인증 성분으로 주방 후드·인덕션 찌든 기름때를 냄새 부담 적게 녹이는 세정제',
    checkLine: '천연 대리석 사용 금지 및 인조대리석·도장 표면 사전 테스트 후 물 닦기 체크',
    altName: '브리오신 키친 클리너 (기름때용) + 구연산수 (물때용) 분리 사용',
    altSearchKeyword: '브리오신 키친 클리너 750ml',
    creatorPick: { source: '살림·자취 청소 유튜버 주방 기름때 필수템 다수 추천', sponsored: false, crossCount: 7 },
    reviewPulse: {
      market: '쿠팡 · 네이버 공식몰',
      ratingSummary: '후드·가스레인지 기름때 제거력 고평점 vs 향 호불호·분사구 빡빡함 일부 지적',
      praised: '락스처럼 눈 따갑지 않고 오래 묵은 기름때도 수월하게 닦임',
      repeatedComplaint: '특유의 레몬/비누 향 호불호, 알루미늄·대리석 변색 주의 미확인 시 얼룩 발생 언급',
      trapNote: '기름때는 브리오신(알칼리/계면활성)이 강하고 욕실 수전 하얀 물때는 산성인 구연산이 맞으므로 용도를 섞어 쓰지 말 것'
    },
    deepSpecs: [
      { k: '성분 · 인증', v: '프랑스 에코서트 인증 식물성 계면활성제 (MIT/CMIT 불검출)' },
      { k: '추천 구역', v: '가스레인지/인덕션 상판 · 주방 후드 필터 · 전자레인지 내부 기름때' },
      { k: '주의 재질', v: '천연 대리석 절대 금지 · 무도장 원목/알루미늄 변색 테스트 필수' }
    ],
    tierLadder: { budget: '베이킹소다 주방세제 믹스 / 다이소 기름때 제거제', reference: '브리오신 키친 · 사봉느와르 정품 라인' }
  },
  {
    id: 'oralb-pro-electric-brush',
    brand: 'Oral-B',
    name: '오랄비(Oral-B) iO3 / PRO 3 회전 진동 전동칫솔 (압력센서 탑재)',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '6~12만 원대',
    chips: ['360도 압력센서 잇몸 보호', '어금니 둥근 헤드', '바닥 곰팡이 건조 필수'],
    oneLiner: '작은 원형 칫솔모가 어금니 뒤쪽까지 감싸 닦고 너무 세게 누르면 빨간 불빛·감속으로 잇몸 상처를 막아주는 표준 전동칫솔.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '잇몸이 약하거나 양치 힘이 센 사람도 압력센서 스마트 링이 빨간 불로 경고해 치경부 마모를 예방해 줌',
      '2분 타이머(30초 구역별 진동 알림) 덕분에 바쁜 아침에도 대충 닦고 끝내는 습관을 바로잡아 줌'
    ],
    checks: [
      '리필 칫솔모 정품 가격이 비싼 편이라 멀티팩 할인 시 구매 필요 (3개월 주기 교체 권장)',
      '전동칫솔 본체와 충전기 하단에 물이 고이면 틈새 검은 곰팡이가 쉽게 생기므로 사용 후 물기 닦고 공중 거치대 권장'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['sus304-toothbrush-holder', 'sensodyne-multicare'],
    goodLine: '과도한 압력을 빛과 감속으로 막아주는 압력센서와 작은 원형 헤드 탑재 전동칫솔',
    checkLine: '정품 리필 칫솔모 유지비(3개월 교체) 및 본체 하단 물기 건조·곰팡이 관리 체크',
    altName: '오랄비 PRO 3 / iO3 (압력센서 필수 탑재 입문형)',
    altSearchKeyword: '오랄비 PRO 3 압력센서 전동칫솔',
    creatorPick: { source: '치과의사 유튜브 채널 전동칫솔 입문·압력센서 중요성 언급', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '쿠팡 · 네이버',
      ratingSummary: '일반 칫솔 대비 치태 제거감·개운함 압도적 호평 vs iO 시리즈 고무틈 곰팡이 주의',
      praised: '치과 스케일링 직후처럼 매끈함, 압력센서 덕분에 잇몸 피가 줄었다는 후기 다수',
      repeatedComplaint: '하단 충전 단자/고무 틈새 붉은 물때·곰팡이, 정품 리필모 가격 부담 중복 지적',
      trapNote: '압력센서가 빠진 초저가(2~3만 원대) 모델은 회전 힘으로 오히려 잇몸을 다칠 수 있으므로 반드시 압력센서 탑재 이상 모델 선택'
    },
    deepSpecs: [
      { k: '구동 방식', v: '좌우 회전 + 상하 진동 (PRO 3D) / 마그네틱 미세진동 (iO 시리즈)' },
      { k: '핵심 기능', v: '360도 가시광선 압력센서(적색 경고+감속) + 30초×4구역 타이머' },
      { k: '유지 관리', v: '사용 후 칫솔모 분리 세척·수직 건조 + 3개월마다 리필모 교체' }
    ],
    tierLadder: { budget: '오랄비 PRO 3 / 필립스 소닉케어 3100(음파 입문)', reference: '오랄비 iO3~iO6 / 필립스 다이아몬드클린' }
  },
  {
    id: 'waterpik-cordless-flosser',
    brand: 'Waterpik',
    name: '워터픽(Waterpik) 코드리스 플러스 / 셀렉트 무선 구강세정기',
    category: '구강·욕실케어',
    verdict: 'WARN',
    priceTier: '7~12만 원대',
    chips: ['샤워 중 IPX7 방수 세정', '교정·어금니 음식물 제거', '물통 핑크 곰팡이 주의'],
    oneLiner: '칫솔질만으로 안 빠지는 어금니 사이 음식물을 수압으로 씻어내지만, 처음부터 강하게 쓰면 잇몸이 다치고 물통 건조를 안 하면 세균막이 생김.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '무선 일체형에 방수 설계(샤워 중 사용 가능)라 좁은 원룸 세면대 위 공간 차지가 적고 물 튀김 스트레스가 없음'
    ],
    cautions: [
      '강한 수압 단계로 잇몸 경계를 쏘면 출혈·잇몸 내려앉음이 생길 수 있고, 잔수가 남은 채 밀폐하면 통 안에 붉은 곰팡이가 핌'
    ],
    checks: [
      '첫 사용 1~2주는 반드시 최저 수압(1단계)으로 치아와 잇몸 경계 90도 각도에 맞춰 적응할 것',
      '구강세정기는 실 물리적 마찰을 하는 치실·치간칫솔의 대체재가 아니라 보조 도구라는 점을 기억해야 함'
    ],
    tones: ['white-minimal'],
    styles: ['깔끔 미니멀'],
    pairIds: ['curaprox-5460-brush', 'sus304-toothbrush-holder'],
    goodLine: '좁은 욕실에서도 샤워 중 간편하게 교정장치·치간 찌꺼기를 씻어내는 무선 구강세정기',
    checkLine: '초기 최저 수압 적응 필요, 내부 물통 완전 개방 건조 및 치실 대체 불가 인지',
    altName: '워터픽 무선 코드리스 또는 샤오미/파나소닉 분사통 완전분리형',
    altSearchKeyword: '워터픽 코드리스 셀렉트 구강세정기',
    creatorPick: { source: '치과의사·위생사 채널 교정/보철 관리 보조용(치실 병행 권장)', sponsored: false, crossCount: 5 },
    reviewPulse: {
      market: '쿠팡 · 올리브영 · 네이버',
      ratingSummary: '양치 후 써보면 시원함과 치간 잔여물 배출 효과 극찬 vs 물통 위생·배터리 이슈 공존',
      praised: '고기 먹은 날 치아 사이 깔끔함, 교정/임플란트 관리 편리성',
      repeatedComplaint: '작은 물통이라 한 번에 물 2번 채워야 함, 건조 안 하면 내부 곰팡이 냄새 발생',
      trapNote: '충전 단자 방수 마개가 덜 닫힌 채 샤워 물에 닿으면 기판 부식 고장이 나므로 충전 후 고무마개 밀착 필수'
    },
    deepSpecs: [
      { k: '물탱크 · 방수', v: '약 150~210ml (분리 세척 가능 모델 권장) · IPX7 생활방수' },
      { k: '수압 조절', v: '저압~고압 다단 (잇몸 약하면 반드시 1단계부터 시작)' },
      { k: '위생 관리', v: '사용 후 남은 물 비우고 뚜껑 열어 통풍 건조 + 구연산수 가끔 순환' }
    ],
    tierLadder: { budget: '치실 + 치간칫솔 세트(최우선) / 보급형 분리 물통형', reference: '워터픽 코드리스 셀렉트 / 파나소닉 제트워셔' }
  },
  {
    id: 'brita-marella-pitcher',
    brand: 'BRITA',
    name: '브리타(BRITA) 마렐라 쿨 2.4L / XL 3.5L 자연여과 정수기',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '3~5만 원대',
    chips: ['생수 페트병 쓰레기 해방', '냉장고 도어 수납(2.4L)', '4주 필터 교체 필수'],
    oneLiner: '자취방 생수 2L 묶음 배송과 페트병 분리수거 지옥에서 해방시켜 주지만, 4주 필터 교체 주기와 통 세척을 게을리하면 세균 온상이 됨.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '전기선·배수 타공 없이 수돗물만 부어 바로 여과하며, 커피·라면 물 끓일 때 염소 냄새와 석회질이 줄어 맛 차이가 확실함'
    ],
    cautions: [
      '물을 적게 마셨더라도 한 번 물에 닿은 필터를 4주 이상 방치하거나 상온 직사광선에 두면 물비린내와 세균 번식 위험이 큼'
    ],
    checks: [
      '1인가구 냉장고 도어 선반 폭(약 10.5cm 이상)에 들어가는 마렐라 쿨 2.4L가 가장 실용적(XL 3.5L는 문짝에 안 들어가는 경우 다수)',
      '필터 첫 장착 시 활성탄 미세 검은 가루를 빼기 위해 초기 2통 분량은 버리고 3번째 여과수부터 음용할 것'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['de-longhi-stainless-kettle', 'tpu-antibacterial-board'],
    goodLine: '생수 페트병 배송·분리수거 번거로움을 없애는 원룸 필수 무전원 자연여과 정수기',
    checkLine: '사용량 무관 4주 필터 교체·주간 물통 세척 및 냉장 보관(2.4L 도어 크기 확인) 체크',
    altName: '브리타 마렐라 쿨 2.4L + 막스트라 프로 퓨어 퍼포먼스 필터',
    altSearchKeyword: '브리타 마렐라 쿨 2.4L',
    creatorPick: { source: '1인가구·미니멀리스트 자취 필수템 고정 추천', sponsored: false, crossCount: 8 },
    reviewPulse: {
      market: '쿠팡 · 오늘의집',
      ratingSummary: '생수 택배·쓰레기 해방 체감 1위 vs 필터값 부담·여름철 냉장 필수 지적 공존',
      praised: '분리수거량 70% 감소, 물맛 깔끔해지고 전기포트 물때가 확실히 덜 낌',
      repeatedComplaint: '상단 메모 LCD가 단순 4주 타이머라 고장 오해, 통 틈새 붉은 물때 세척 번거로움',
      trapNote: '여과한 물은 염소 소독 성분이 제거된 상태이므로 반드시 1~2일 내 마시고 가급적 냉장고 안에 보관해야 안전함'
    },
    deepSpecs: [
      { k: '용량 · 크기', v: '쿨 2.4L(정수 1.4L, 냉장고 문짝 수납 가능) / XL 3.5L(선반용)' },
      { k: '필터 수명', v: '막스트라 프로 기준 최대 150L 또는 4주 (위생상 4주마다 교체 권장)' },
      { k: '관리 루틴', v: '매주 중성세제로 본체·깔때기 세척 + 필터 꽂이 틈새 솔 세척' }
    ],
    tierLadder: { budget: '브리타 마렐라 쿨 2.4L + 정품 퓨어/하드워터 필터', reference: '직수형 언더싱크 또는 렌탈 없는 자가교체 정수기' }
  },
  {
    id: 'minix-dishwasher-3p',
    brand: 'MINIX',
    name: '무설치 미니 식기세척기 3인용 (물통 급수형 · 미닉스/쿠쿠)',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '30~40만 원대',
    chips: ['무타공 전세·월세 OK', '고온 살균 건조', '28cm 프라이팬·큰 냄비 불가'],
    oneLiner: '싱크대 배관 타공 없이 물통에 물만 부어 고온 살균 세척을 해주는 1인가구 해방템이지만, 원룸 싱크대 배수 동선과 좁은 내부 한계 실측이 필수.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '수전 연결 공사 없이 상단 급수만 하면 75도 안팎 고온 세척·열풍 건조까지 끝나 설거지 노동과 행주 냄새가 사라짐'
    ],
    cautions: [
      '28cm 대형 프라이팬, 깊은 곰솥·손잡이 긴 냄비는 문이 안 닫혀 결국 손설거지가 남고, 상부 수증기 배출구 때문에 상부장 높이가 낮으면 시트지가 들뜰 수 있음'
    ],
    checks: [
      '설치할 싱크대 상판 깊이(최소 42~45cm 이상)와 배수 호스가 싱크볼 안으로 자연스럽게 처져 역류하지 않는 높이인지 먼저 재볼 것',
      '물통 급수가 매번 4~5L 물통으로 붓는 번거로움이 있으므로 직수 전환 가능 여부와 세제 전용 투입량(1인분 1/2~1태블릿) 확인'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['minix-mini-dryer', 'tpu-antibacterial-board'],
    goodLine: '수도 배관 공사 없이 원룸 싱크대 위에 올려 고온 살균·건조하는 무설치 3인용 식세기',
    checkLine: '싱크대 상판 깊이·상부장 수증기 간섭 실측 및 대형 프라이팬 미수납 한계 체크',
    altName: '3인용 무설치 식기세척기 (미닉스·쿠쿠·쉐프본 등 깊이·도어열림 방향 비교)',
    altSearchKeyword: '무설치 미니 식기세척기 3인용',
    creatorPick: { source: '1인가구 가전 유튜버 3대 이모님 필수 가전 리뷰 다수', sponsored: false, crossCount: 6 },
    reviewPulse: {
      market: '오늘의집 · 쿠팡 · 네이버',
      ratingSummary: '밥그릇·반찬통·수저 설거지 해방 극찬 vs 상부 물 붓기 번거로움·냄비 미수납 불만',
      praised: '손 설거지보다 기름기·유리컵 물얼룩 없이 뽀득하게 75도 살균됨',
      repeatedComplaint: '원룸 싱크대 상판이 좁아 올려두면 도마 놓을 자리가 사라짐, 프라이팬은 따로 씻어야 함',
      trapNote: '원룸 싱크대가 50cm 미만으로 너무 좁다면 아일랜드 식탁/보조 선반 위에 두고 배수 호스만 연장하는 배치가 필요할 수 있음'
    },
    deepSpecs: [
      { k: '설치 공간', v: '약 가로 42~44 × 깊이 41~44 × 높이 43~46cm (+상부 수증기 15cm 여유)' },
      { k: '급수 · 세제', v: '내장 물통 수동 급수 (약 5L) 또는 직수 겸용 · 식세기 전용 태블릿 1/2조각' },
      { k: '수납 한계', v: '지름 24~26cm 접시·공기·텀블러 최적화 (28cm 프라이팬·큰 냄비 불가)' }
    ],
    tierLadder: { budget: '3인용 무설치 물통형 (전세·원룸)', reference: '6인용 카운터탑 직수형 (넓은 주방·손잡이 분리 냄비)' }
  },
  {
    id: 'ikea-lerberg-shelf',
    brand: 'IKEA',
    name: '이케아 레르베리(LERBERG) 철제 4단 오픈 선반 (60×148cm)',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '2~3만 원대 (공식 29,900원)',
    chips: ['2만 원대 가성비 스틸', '단당 10kg 경량 제한', '벽 고정 미시공 시 흔들림'],
    oneLiner: '2만 원대 가격으로 가벼운 리빙박스·소품을 진열하기 좋은 사다리형 철제 선반이지만, 철판이 얇고 단당 10kg 제한이라 무거운 책 적재나 벽 고정 없는 단독 배치 시 흔들림이 큼.',
    specs: { dust: 3, deposit: 3, trouble: 3 },
    pros: [
      '위로 갈수록 깊이가 좁아지는 사다리꼴 60×35×148cm 구조라 좁은 원룸 벽면에서도 시야 답답함이 적고 물건 식별이 쉬움',
      '에폭시·폴리에스터 분체도장 스틸 소재로 다용도실·베란다 보조 선반이나 옷장 옆 수납박스 거치용 가성비가 뛰어남'
    ],
    cautions: [
      '선반 바닥이 얇은 철망 구조이고 단당 최대 하중이 10kg으로 낮아 전공서적·소형 가전 등 중량물을 올리면 중앙부가 휘고 프레임 전체가 앞뒤로 흔들림'
    ],
    checks: [
      '리뷰 검증: 가벼운 얇은 스틸 구조라 전복 방지를 위해 동봉 고정장치로 벽 타공 설치를 권장하므로, 타공 불가 전월세 방에선 하단 칸에 무게중심을 두고 가벼운 짐만 수납할 것',
      '조립·보호: 나사 가체결 단계에서 프레임이 자주 빠지므로 손잡아 줄 보조자가 있으면 수월하며, 얇은 스틸 다리 끝단 바닥 보호용 펠트·실리콘 패드 부착 권장',
      '수납 활용: 철망 틈 사이로 작은 물건이 빠지거나 먼지가 쌓이기 쉬워 불투명 리빙박스나 패브릭 바스켓을 얹어 쓰는 조합이 안정적임'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ikea-kallax', 'opaque-living-box-set'],
    goodLine: '2만 원대 부담 없는 가격으로 가벼운 수납박스와 소품을 진열하는 사다리형 철제 선반',
    checkLine: '단당 10kg 하중 제한과 얇은 프레임 흔들림 주의, 벽 타공 불가 시 저중심 경량 수납 필수',
    altName: '스피드랙 무볼트 앵글 선반 (단당 80kg 고하중) 또는 무인양품 스틸 유닛 선반',
    altSearchKeyword: '스피드랙 무볼트 철제선반 4단'
  },
  {
    id: 'muji-steel-unit-shelf',
    brand: 'MUJI',
    name: '무인양품(MUJI) 스틸 유닛 선반 (와이드 86cm · S~L형)',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '11~21만 원대 (규격별 상이)',
    chips: ['선반당 30kg 탄탄한 내하중', '수평 조절 나사 탑재', 'X자 크로스바 체결 필수'],
    oneLiner: '무인양품 PP 서랍·소프트박스와 치수가 완벽히 맞아떨어지는 대표 모듈 선반으로 내하중이 탄탄하지만, 높은 가격대와 후면 X자 크로스바·바닥 수평을 정밀하게 맞춰 조립해야 흔들림이 안 생김.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '와이드(폭 86×깊이 41cm) 기준 선반 한 칸당 약 30kg(175.5cm L형 전체 100kg) 하중을 버텨 전자레인지·밥솥·책·무거운 수납박스까지 안정적으로 지지함',
      '다리 하단 수평 조절 나사와 후면 크로스바 구조 덕분에 별도 벽 타공 없이도 자립 안정성이 높고 이사 시 분해·재조립 확장이 가능함'
    ],
    cautions: [
      '동급 일반 스틸 선반 대비 가격대가 높고, 조립 시 후면 X자 크로스바와 육각 볼트를 대각선 순서로 단단히 조이지 않으면 초기 좌우 유격·삐걱임이 남음'
    ],
    checks: [
      '리뷰 검증: 1인 조립 시 선반 판재와 측판 고리가 어긋날 수 있어 2인 조립 또는 눕혀서 가체결 후 수직으로 세워 최종 조임을 하는 방식이 정확함',
      '환경·유지관리: 도장 스틸 소재는 날카로운 냄비·철제 바구니로 긁히면 도장 까짐 부위에 녹이 슬 수 있어 주방·습한 곳에선 코팅 매트 병행 또는 스테인리스 모델 검토',
      '치수·확장: 높이 175.5cm(L형)는 무타공 원룸 배치 시 하단 칸에 무거운 물건을 몰아 넣고 앞뒤 수평 조절 나사를 바닥에 밀착시켜 전도 위험을 낮춰야 함'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['muji-pp-drawer', 'muji-soft-box'],
    goodLine: '선반당 30kg 하중을 버티며 무타공으로도 반듯한 수납 존을 만드는 모듈 스틸 선반',
    checkLine: '후면 X자 크로스바 단단한 대각선 체결·수평 나사 조절 필수 및 도장 긁힘 부식 주의',
    altName: '무인양품 스틸 유닛 선반 M(120cm) + 무인양품 PP 서랍 조합',
    altSearchKeyword: '무인양품 스틸 유닛 선반 와이드'
  },
  {
    id: 'ikea-ekenaset-chair',
    brand: 'IKEA',
    name: '이케아 에케네셋(EKENÄSET) 1인용 암체어 (원목 · 패브릭)',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '19~25만 원대 (공식몰 기준)',
    chips: ['콤팩트 64cm 폭 원목 체어', '22cm 하부 청소공간', '패브릭 분리세탁 불가'],
    oneLiner: '원룸 한 켠에 두기 좋은 64×78cm 크기와 탄탄한 너도밤나무 프레임으로 착좌감이 안정적이지만, 패브릭 커버가 분리 세탁되지 않아 음료·반려동물 오염 관리가 까다로움.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '너비 64×깊이 78×높이 76cm로 1인 가구 방에서도 부피 부담이 적고, 바닥에서 22cm 띄워져 있어 로봇청소기나 밀대 청소가 수월함',
      '푹 꺼지는 스펀지가 아니라 밀도감 있고 탄탄한 쿠션과 원목 팔걸이 프레임 덕분에 독서·휴식 시 허리 지지력이 안정적임'
    ],
    cautions: [
      '패브릭 모델은 시트·등받이 커버를 벗겨 물세탁할 수 없고 부분 세척·드라이클리닝만 가능해 커피나 음식물을 흘렸을 때 얼룩 제거가 번거로움'
    ],
    checks: [
      '리뷰 검증: 등받이가 뒤로 완만하게 기울어진 휴식형 각도(고정형)라 장시간 노트북·식사 자세보다는 휴식·독서용에 맞으며 키에 따라 허리 쿠션 보강이 필요함',
      '조립·바닥 보호: 원목 프레임 조립 자체는 직관적이나 포장 박스가 크고 무거우며, 착석 밀림에 의한 마루·장판 긁힘 방지를 위해 다리 밑 펠트 패드 부착 권장',
      '오염 예방: 잦은 식음료 섭취나 반려동물 털이 걱정된다면 시트 위에 워셔블 블랭킷·패드를 덮어 쓰거나 가죽 마감 옵션을 비교해 볼 것'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'white-minimal'],
    styles: ['감성 빈티지', '포근 내추럴'],
    pairIds: ['ikea-gladom', 'washable-short-carpet'],
    goodLine: '22cm 하부 청소 여유와 탄탄한 원목 프레임을 갖춘 64cm 폭 콤팩트 1인용 암체어',
    checkLine: '패브릭 커버 분리 세탁 불가(오염 시 방수 패드·블랭킷 권장) 및 고정형 휴식 각도 체크',
    altName: '이케아 클리판 2인 소파 (커버 분리 세탁 가능) 또는 에케네셋+린넨 블랭킷 조합',
    altSearchKeyword: '이케아 에케네셋 암체어'
  },
  {
    id: 'ikea-melltorp-table',
    brand: 'IKEA',
    name: '이케아 멜토르프(MELLTORP) 테이블 (125×75cm · 화이트)',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '5~7만 원대 (공식몰 기준)',
    chips: ['멜라민 상판 오염 방어', '74cm 식탁 높이 주의', '대칭 조립 안 하면 흔들림'],
    oneLiner: '국물·커피 얼룩이 잘 지워지는 멜라민 상판과 5~6만 원대 가격으로 자취방 2~4인 식탁·작업대로 인기가 높지만, 74cm 식탁 높이라 책상 겸용 시 다소 높고 나사 대칭 조립이 어긋나면 흔들림.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '폭 75cm의 넉넉한 멜라민 포일 상판이라 2인 식탁은 물론 노트북·모니터·교재를 넓게 펼쳐 쓰는 작업 테이블로도 활용도가 높음',
      '표면 코팅이 매끈해 음식물·잉크·화장품 오염이 스며들지 않고 물티슈로 바로 닦여 유지관리가 간편함'
    ],
    cautions: [
      '높이 74cm의 식탁 규격이라 일반 70~72cm 책상보다 높아 아담한 체형은 책상 겸용 시 어깨가 들리거나 발받침이 필요할 수 있고, 상판 테두리 ABS 엣지 틈에 물기가 고이면 장기 사용 시 들뜸 위험이 있음'
    ],
    checks: [
      '리뷰 검증: 가벼운 스틸 다리 프레임 구조라 혼자 대충 조립하면 수평이 틀어져 타이핑 시 미세 흔들림이 생기므로 2인이 상판과 다리를 대각선 균등 토크로 조여야 함',
      '원룸 동선: 125×75cm 크기는 4~5평 원룸에서 꽤 큰 면적을 차지하므로 의자 빼는 공간(최소 +60cm)까지 포함해 현관·옷장 문 간섭 여부를 먼저 실측할 것',
      '소음·보호: 매끈한 멜라민 상판은 식기·유리컵 놓을 때 소리가 울릴 수 있어 테이블 매트나 데스크매트 병행 및 다리 끝 바닥 패드 부착 권장'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ikea-nisse', 'fabric-cafe-chair'],
    goodLine: '얼룩에 강한 멜라민 상판과 75cm 넓은 깊이로 식탁·작업대를 겸하는 가성비 테이블',
    checkLine: '74cm 식탁 높이(책상 겸용 시 의자 높이·발받침 확인) 및 나사 대칭 조립으로 흔들림 방지',
    altName: '두닷 콰트로 에어 책상 (72cm 작업 최적화) 또는 멜토르프 75×75cm 2인용 규격',
    altSearchKeyword: '이케아 멜토르프 125 75 테이블'
  },
  {
    id: 'rotating-mirror-hanger',
    brand: 'LIVING',
    name: '360도 회전 스탠드 전신거울 행거 (수납선반 겸용)',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '7~13만 원대',
    chips: ['거울+행거 1석2조 공간절약', '회전축 유격·거울 흔들림', '편중 수납 시 전도 위험'],
    oneLiner: '전신거울과 뒷면 코트 행거·선반을 1㎡ 안에 합쳐 좁은 원룸 동선을 아껴주지만, 한쪽에만 무거운 겨울 외투를 몰아 걸면 회전 베이스가 앞으로 쏠려 넘어질 위험이 있고 회전 반경 여유 공간이 필요함.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '별도 스탠드 거울과 소형 행거를 따로 둘 필요가 없어 4~6평 원룸 모서리에서 외출 동선(착장·코트·가방 수납)을 한 번에 해결함',
      '하단 회전판 덕분에 거울 뒷면 옷가지가 정면에서 보이지 않아 오픈형 행거보다 방이 훨씬 단정해 보임'
    ],
    cautions: [
      '저가형 제품은 하부 원형 회전판 베어링 유격 때문에 돌릴 때마다 좌우로 덜컹거리거나 얇은 거울판이 울려 상이 미세하게 왜곡될 수 있음'
    ],
    checks: [
      '리뷰 검증: 자체 무게(15~20kg 내외)가 상당해 1인 조립 시 거울 파손 주의가 필요하며, 코트·패딩을 한쪽 방향에만 몰아 걸면 무게 중심이 무너져 전도 사고 위험이 큼',
      '배치 실측: 벽에 바짝 붙이면 360도 회전할 때 모서리가 벽지·가구를 긁으므로 벽에서 사방 45~50cm 안팎의 회전 반경 여유를 반드시 확보할 것',
      '선택 기준: 비산방지(안전 필름) 처리된 3~5mm 이상 유리 거울 여부, 하부 회전 베이스의 넓은 접지 직경, 바닥 장판 보호 펠트 패드 동봉 여부를 확인'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage'],
    styles: ['포근 내추럴', '깔끔 미니멀'],
    pairIds: ['full-stand-mirror', 'velvet-nonslip-hanger'],
    goodLine: '전신거울 뒷면에 외투·가방을 숨겨 수납하며 원룸 바닥 면적을 아끼는 2-in-1 거울 행거',
    checkLine: '무게 편중 적재 시 전도 위험, 벽면 간섭 피하는 50cm 회전 반경 및 비산방지 유리 확인',
    altName: '벽 기대는 비산방지 전신거울 + 얇은 1단 스틸 행거 분리 배치',
    altSearchKeyword: '회전 전신거울 행거 비산방지'
  },
  {
    id: 'bed-headboard-shelf',
    brand: 'LIVING',
    name: '무타공 침대 헤드보드 수납 선반 (콘센트 · LED형)',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '4~9만 원대',
    chips: ['협탁 대신 머리맡 수납·충전', '자립 시 흔들림·기대기 금지', 'PB/MDF 냄새 환기 필수'],
    oneLiner: '침대 옆 협탁 놓을 폭이 없는 좁은 원룸에서 안경·폰·무드등을 머리맡에 두기 좋지만, 폭 15~20cm 슬림 자립 구조라 벽과 매트리스로 눌러 고정하지 않으면 흔들리고 초기 새가구 냄새 환기가 필수.',
    specs: { dust: 2, deposit: 2, trouble: 3 },
    pros: [
      '매트리스만 깔거나 헤드 없는 철제·깔판 침대를 쓸 때 벽과 침대 사이 15~20cm 틈에 끼워 협탁과 멀티탭 거치 기능을 동시에 대체함',
      '매립 콘센트·USB 포트·간접 LED가 달린 모델은 침대 밑으로 팔을 뻗어 충전선을 찾는 불편함을 크게 줄여줌'
    ],
    cautions: [
      '단독으로 세워두면 앞뒤 폭이 좁아 손으로 짚거나 등을 기대는 순간 쉽게 기울어지고, 저가 PB·MDF 시트지 제품은 머리 바로 위에서 접착제 냄새(VOC)가 오래 남을 수 있음'
    ],
    checks: [
      '리뷰 검증: 매트리스 두께(20~30cm) 및 프레임 높이 합산을 먼저 재지 않으면 수납 칸이나 매립 콘센트가 매트리스에 가려져 충전 어댑터·선이 꺾이는 사례가 빈번함',
      '환기·조립: 수령 직후 베란다나 창가에서 3~5일 충분히 환기한 뒤 침실에 들이고, 전동드릴 사용 시 얇은 목판 나사 헛돌기 주의 및 벽지 쓸림 방지 패드 부착 권장',
      '안전 체크: 매립 멀티탭 정격 용량(고전력 전열기구·헤어드라이어 연결 금지)을 확인하고, 무거운 가습기·물병을 선반 위에 올릴 땐 침대 프레임으로 하단을 단단히 밀착 고정할 것'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage'],
    styles: ['포근 내추럴', '깔끔 미니멀', '감성 빈티지'],
    pairIds: ['zinus-smartbase-frame', 'low-slatted-pallet'],
    goodLine: '협탁 둘 공간 없는 원룸 머리맡 틈새에 안경·충전·간접등을 모아두는 무타공 헤드 선반',
    checkLine: '매트리스 높이·콘센트 간섭 실측, 벽-침대 밀착 고정(기대기 금지) 및 3~5일 냄새 환기 필수',
    altName: '이케아 크나르빅 협탁 또는 매트리스 사이드 포켓 + 침대밑 멀티탭 정리 조합',
    altSearchKeyword: '무타공 침대 헤드보드 수납 선반 콘센트'
  },
  {
    id: 'logitech-pebble-k380s',
    brand: 'Logitech',
    name: '로지텍(Logitech) 페블 키즈 2 K380s 멀티페어링 블루투스 키보드',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '3~4만 원대 (출고가 44,900원)',
    chips: ['최대 3대 이지스위치', '조용한 펜타그래프', '원형 키캡·수신기 별매'],
    oneLiner: '버튼 하나로 노트북·태블릿·스마트폰 3대를 오가며 조용하게 타이핑할 수 있어 좁은 책상에서 유용하지만, 원형 키캡의 좁은 간격과 415g 무게는 호불호가 갈립니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      'F1~F3 이지스위치로 최대 3대 기기를 즉시 전환하고, 윈도우·맥·아이패드·안드로이드 OS를 자동 인식해 키 배열을 맞춰줌',
      '로우 프로파일 펜타그래프 방식이라 타건음이 조용하고, AAA 알카라인 건전지 2개로 최대 36개월 사용 가능해 충전 선이 필요 없음'
    ],
    cautions: [
      '동글동글한 원형 키캡과 좁은 키 간격 때문에 일반 사각형 키보드에 익숙한 사람은 초기 오타가 잦을 수 있음',
      '단품 기준 로지 볼트(Logi Bolt) USB 수신기가 빠져 있어 블루투스 미지원 데스크톱 연결 시 수신기를 따로 구매해야 함'
    ],
    checks: [
      '규격·무게: 279×124×16mm, 건전지 포함 415g으로 얇지만 손에 쥐었을 때 묵직한 편이라 매일 들고 다니는 용도라면 무게감 확인',
      '키감 특성: 키압이 가볍기보다 약간 탄력 있고 서걱거리는 편이라 부드러운 기계식 타건감을 원하면 호불호 체크'
    ],
    tones: ['white-minimal', 'butter-pastel', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['logitech-mx-master-3s', 'desk-mat-felt-vs-pu'],
    goodLine: '선 없이 최대 3대 기기를 버튼 하나로 오가며 조용히 타이핑하는 콤팩트 무선 키보드',
    checkLine: '원형 키캡 오타 적응과 단품 USB 수신기 미포함, 건전지 포함 415g 무게감 확인',
    altName: '로지텍 페블 키즈 2 K380s (또는 사각 키캡이 편하면 키크론 K3/로지텍 MX Keys Mini)',
    altSearchKeyword: '로지텍 페블 키즈 2 K380s',
    reviewPulse: {
      market: '쿠팡 · 네이버 브랜드스토어 · 오늘의집',
      ratingSummary: '3대 기기 전환·정숙한 타건감 만족도 최상 vs 원형 키캡 오타·묵직한 무게감 지적 공존',
      praised: '태블릿·노트북 전환 속도 빠름, 도서관·원룸 밤에도 조용한 타건음, 건전지 수명 김',
      repeatedComplaint: '원형 키캡 적응 전 오타 발생, 생각보다 무거운 415g, USB 수신기 별매 아쉬움',
      trapNote: '전작 K380과 외관·크기는 거의 같고 블루투스 5.1과 로지 볼트 지원만 추가됐으므로 데스크톱 전용이면 수신기 동봉 여부를 꼭 확인하세요'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '279 × 124 × 16mm · 415g (AAA 건전지 2개 포함)' },
      { k: '연결 · 전환', v: '블루투스 5.1 LE · 최대 3대 멀티페어링 (Logi Bolt 수신기 별매)' },
      { k: '키 방식 · 전원', v: '79키 미니 텐키리스 펜타그래프 · AAA 2개 최대 36개월' }
    ],
    tierLadder: { budget: '로지텍 페블 키즈 2 K380s (3만 원대 실속형)', reference: '로지텍 MX Keys Mini / 키크론 K2 Pro (사각 풀배열·장시간 문서작업용)' }
  },
  {
    id: '3m-scotch-dust-mop',
    brand: '3M',
    name: '3M 스카치브라이트 정전기 청소포 막대걸레 (표준형 · 슬림 밀대)',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '1~3만 원대 (단품 1만 원대 / 청소포 세트 2~3만 원대)',
    chips: ['무소음 머리카락 포집', '가구 밑 360도 회전', '리필 소모품비·물기 한계'],
    oneLiner: '무선청소기 소음 부담 없이 가볍게 밀기만 해도 정전기로 바닥 머리카락·먼지를 모아 버릴 수 있지만, 찌든 때 제거엔 물걸레포 교체가 필요하고 리필 비용이 꾸준히 듭니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '헤드가 360도로 부드럽게 꺾이고 슬림해 침대·소파·서랍장 아래 틈새까지 허리 숙이지 않고 1분 만에 쓸어냄',
      '사용한 일회용 청소포를 빨지 않고 뒤집어 양면 활용 후 바로 버리면 되어 좁은 욕실에서 걸레 빠는 번거로움이 없음'
    ],
    cautions: [
      '건식 정전기포는 마른 먼지·털 전용이라 바닥에 눌어붙은 음료 얼룩이나 기름때는 지워지지 않아 물걸레포를 별도로 써야 함',
      '청소포를 꽂아 고정하는 홀더 틈새가 오래 쓰면 헐거워져 밀 때 청소포가 빠질 수 있고, 막대에 과도한 힘을 실으면 연결봉이 휘거나 파손될 수 있음'
    ],
    checks: [
      '소모품 비용: 매일 사용할 경우 정전기포·물걸레포 리필 구매가 반복되므로 대용량 묶음 또는 호환 규격(약 20×30cm) 확인',
      '구성 선택: 처음 살 땐 막대걸레 단품보다 정전기포와 물걸레 청소포가 함께 들어있는 세트 구성이 가격 효율이 높음'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['3m-scotch-lint-roller', 'cordless-stick-vacuum'],
    goodLine: '밤에도 소음 없이 침대 밑 머리카락·미세먼지를 쓸어 담아 바로 버리는 경량 밀대',
    checkLine: '건식포는 찌든 때 제거 불가(물걸레포 병행) 및 청소포 고정 홀더 마모·리필 유지비 체크',
    altName: '3M 스카치브라이트 막대걸레 + 정전기포·물걸레포 세트',
    altSearchKeyword: '3M 스카치브라이트 정전기 청소포 막대걸레',
    reviewPulse: {
      market: '쿠팡 · 네이버 · 컬리',
      ratingSummary: '가벼운 무게·머리카락 흡착력 호평 vs 막대 내구성·홀더 헐거워짐 지적 공존',
      praised: '아침·밤 시간 제약 없이 가볍게 밀기 좋음, 걸레 빨 필요 없는 위생성',
      repeatedComplaint: '힘주어 밀면 폴대 연결부 휘어짐·부러짐, 오래 쓰면 꽂이 고무 홀더 헐거움',
      trapNote: '힘으로 문질러 닦는 걸레가 아니라 가볍게 스치듯 정전기로 먼지를 끌어모으는 용도로 써야 연결봉 파손과 청소포 빠짐을 막을 수 있습니다'
    },
    deepSpecs: [
      { k: '청소 방식', v: '건식 정전기 청소포(먼지·머리카락) + 물걸레포 호환 교체형' },
      { k: '헤드 · 핸들', v: '360도 회전 슬림 헤드 · 길이 조절 경량 연결봉' },
      { k: '유지 관리', v: '고정 홀더 틈새 마모 점검 · 리필 청소포(30~50매 묶음) 주기적 보충' }
    ],
    tierLadder: { budget: '3M 스카치브라이트 표준형 막대걸레 + 대용량 리필 묶음', reference: '무선 진공청소기 + 스팀·물걸레 청소기 병행' }
  },
  {
    id: 'therabreath-oral-rinse',
    brand: 'TheraBreath',
    name: '테라브레스(TheraBreath) 오랄린스 마일드민트 구강청결제',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '1~2만 원대 (473ml 1만~1.5만 원 / 1L 2만 원 중후반)',
    chips: ['무알코올·무색소 순한 사용감', '아침 구취 완화', '사용 후 물 헹굼 금지'],
    oneLiner: '알코올과 타르 색소를 빼 입안이 화끈거리거나 건조해지지 않고 자기 전 가글 시 아침 구취 완화에 도움을 주지만, 매운 청량감이 약하고 국내 정식품과 직구 성분이 다릅니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '무알코올 포뮬러라 사용 후 입안이 바짝 마르지 않고, 30초 이상 가글해도 점막이 따갑지 않아 순한 제품을 찾는 사람에게 맞음',
      '인공 향료와 색소가 없는 투명 액상이며 취침 전 양치 후 가글 시 기상 직후 텁텁한 냄새가 줄어든다는 실사용 체감이 뚜렷함'
    ],
    cautions: [
      '구강 내 휘발성 황화합물 중화를 돕는 관리용이라 편도결석·충치·잇몸 질환 등 근본 원인에 따른 구취까지 해결하진 못함',
      '일반 가글 대비 용량당 가격이 비싼 편이고, 불투명 용기라 남은 잔량을 한눈에 확인하기 불편함'
    ],
    checks: [
      '올바른 사용법: 가글 후 뱉어낸 뒤 물로 다시 헹구지 말고, 최소 5분간 물과 음식물 섭취를 피해야 성분이 구강 내에 유지됨',
      '성분 구분: 국내 정식 수입품은 국내 기준에 맞춰 소디움 클로라이트 대신 염화세틸피리디늄(CPC) 등이 적용되어 직구 제품과 맛·체감이 다를 수 있음'
    ],
    tones: ['white-minimal', 'sage-terracotta'],
    styles: ['깔끔 미니멀'],
    pairIds: ['curaprox-5460-brush', 'oralb-pro-electric-brush'],
    goodLine: '무알코올·무색소로 입안 마름과 화끈거림 없이 아침 구취를 관리하는 순한 구강청결제',
    checkLine: '가글 후 물 헹굼 금지·5분간 취식 자제 및 국내 정식품(CPC)과 직구 성분 차이 확인',
    altName: '테라브레스 마일드민트 473ml (강한 청량감 선호 시 아이시민트 비교)',
    altSearchKeyword: '테라브레스 마일드민트 오랄린스',
    reviewPulse: {
      market: '올리브영 · 쿠팡 · 네이버',
      ratingSummary: '순한 자극감·아침 입냄새 개선 극찬 vs 밍밍한 맛·높은 용량당 단가 언급 공존',
      praised: '눈물 날 정도로 매운 타사 가글과 달리 순함, 아침 기상 시 입안 텁텁함 감소',
      repeatedComplaint: '불투명 통이라 잔량 확인 어려움, 맹물처럼 느껴지는 심심한 맛, 가성비 아쉬움',
      trapNote: '강한 멘톨 자극감을 원하면 마일드민트가 밍밍하게 느껴질 수 있고, 국내 정식 수입품과 미국 직구품의 주성분 구성을 비교해 고르는 것이 좋습니다'
    },
    deepSpecs: [
      { k: '용량 · 포뮬러', v: '473ml / 1L / 휴대용 12ml · 무알코올 · 인공색소 무첨가' },
      { k: '성분 차이', v: '국내 정식품 염화세틸피리디늄(CPC) 등 기준 적용 (직구 오리지널과 차이)' },
      { k: '사용 루틴', v: '취침 전 양치 후 30초 가글 → 물 헹굼 없이 5분간 음수·취식 자제' }
    ],
    tierLadder: { budget: '테라브레스 473ml 할인가 / 일반 저자극 무알코올 가글', reference: '테라브레스 1L 대용량 + 치실·혀클리너 병행' }
  },
  {
    id: 'cuckoo-cr0375-rice-cooker',
    brand: 'CUCKOO',
    name: '쿠쿠(CUCKOO) 3인용 미니 전기밥솥 (CR-0375FW · 비압력 마이콤)',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '7~8만 원대',
    chips: ['1~2인용 콤팩트·1등급', '분리형 커버·자동세척', '비압력 찰기·장시간 보온 마름 주의'],
    oneLiner: '에너지 1등급에 좁은 주방에 어울리는 아담한 크기와 분리 세척 편의가 좋지만, 비압력 마이콤 방식이라 밥의 찰기와 취사 속도(약 30분 이상)는 압력밥솥보다 떨어집니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '1~2인 가구가 소량씩 지어 먹기 적당한 3인용 크기와 매트 화이트 외관, 분리형 전원 코드·커버로 주방 공간 차지와 세척 부담이 적음',
      '백미·잡곡·현미·누룽지·찜·자동세척 메뉴를 지원하고 에너지 소비효율 1등급이라 상시 전기요금 부담이 낮음'
    ],
    cautions: [
      '압력 기능이 없는 일반 전기보온(마이콤) 방식이라 고압 압력밥솥 특유의 쫀득한 찰기를 기대하면 밥맛이 고슬고슬하게 느껴질 수 있음',
      '장시간 보온 모드를 유지하면 수분이 날아가 밥이 마르거나 변색되기 쉽고, 무광 화이트 외관은 양념·손때 자국이 남을 수 있음'
    ],
    checks: [
      '유지·교체 부품: 테프론 코팅 내솥(정품 교체용 3~4만 원대)은 금속 수저 사용 시 쉽게 벗겨지므로 실리콘 주걱을 쓰고, 고무패킹(수천 원~1만 원 안팎)은 1~2년 주기로 교체 권장',
      '보관 팁: 남은 밥을 오래 보온하지 말고 소분 냉동하면 밥맛 저하와 전기요금을 동시에 줄일 수 있음'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['sliding-rice-rack', 'minix-dishwasher-3p'],
    goodLine: '좁은 원룸 주방에도 쏙 들어가는 에너지 1등급 3인용 분리 세척 미니 전기밥솥',
    checkLine: '비압력 방식의 고슬한 밥맛·30분 이상 취사 시간, 내솥 코팅 보호 및 보온 마름 체크',
    altName: '쿠쿠 3인용 CR-0375FW (찰진 밥맛 우선 시 쿠쿠 3인용 IH 압력밥솥 검토)',
    altSearchKeyword: '쿠쿠 3인용 전기밥솥 CR-0375F',
    reviewPulse: {
      market: '쿠팡 · 네이버 · 다나와',
      ratingSummary: '단정한 디자인·1~2인 적정 용량 만족 vs 비압력 밥맛·취사 시간 아쉬움 공존',
      praised: '에그형 무광 화이트 디자인 깔끔함, 커버 분리 세척·자동세척 기능 간편함',
      repeatedComplaint: '압력밥솥 대비 찰기 부족과 긴 취사 시간, 장시간 보온 시 밥 말라붙음',
      trapNote: '압력밥솥이 아닌 비압력 보온밥솥이므로 쫀득한 압력 밥맛을 원한다면 구매 전 IH 압력 라인업과 가격·성능 차이를 꼭 비교하세요'
    },
    deepSpecs: [
      { k: '가열 방식 · 용량', v: '비압력 마이콤 전기보온 · 3인용 (에너지 소비효율 1등급)' },
      { k: '세척 · 편의', v: '분리형 내부 커버 · 분리형 전원 코드 · 자동 스팀세척 지원' },
      { k: '소모품 관리', v: '정품 내솥(약 3~4만 원대) 금속 스크래치 금지 · 고무패킹 1~2년 주기 교체' }
    ],
    tierLadder: { budget: '쿠쿠 3인용 비압력 CR-0375FW (7~8만 원대 실속형)', reference: '쿠쿠 3인용 IH 압력밥솥 (고압 찰기·빠른 취사 선호 시)' }
  },
  {
    id: 'ikea-lampan-lamp',
    brand: 'IKEA',
    name: '이케아(IKEA) 람판(LAMPAN) 탁상 스탠드 (높이 29cm)',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '5천~8천 원대 (매장 기준 · 전구 별매)',
    chips: ['초가성비 은은한 간접등', '가벼운 플라스틱 전도 주의', 'E14 오팔 전구 별매'],
    oneLiner: '1만 원 미만 가격으로 원룸 밤 분위기를 부드럽게 바꿔주는 스테디셀러 조명이지만, 전체가 가벼운 플라스틱이라 전선이 당겨지면 쉽게 넘어지고 E14 전구를 따로 사야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '지름 19×높이 29cm의 아담한 크기라 좁은 협탁·책상·선반 어디든 무리 없이 올라가고 불을 켜면 갓 전체로 빛이 은은하게 퍼짐',
      '5~8천 원대 부담 없는 가격으로 형광등을 끄고 간접조명 환경을 만드는 데 가장 접근성이 좋음'
    ],
    cautions: [
      '갓(폴리프로필렌)과 받침(폴리스티렌)이 모두 얇고 가벼운 플라스틱이라 가까이서 보면 질감이 단조롭고, 1.3m 코드 선이 걸리면 받침째 넘어지기 쉬움',
      '전선 중간에 똑딱이 스위치가 달려 있어 침대 옆이나 책상 아래로 선이 내려가면 끄고 켜기 번거로울 수 있음'
    ],
    checks: [
      '전구 별매: 소켓 규격이 흔한 E26이 아닌 작은 E14(최대 40W)이므로 이케아 LED E14 구형 오팔 화이트(불투명) 전구를 함께 구매해야 함',
      '빛 번짐 방지: 투명 전구를 꽂으면 갓 안쪽 전구 윤곽과 그림자가 비치므로 반드시 불투명 오팔 전구 선택 권장'
    ],
    tones: ['white-minimal', 'butter-pastel', 'walnut-vintage'],
    styles: ['깔끔 미니멀', '컬러 포인트', '포근 내추럴'],
    pairIds: ['ikea-nesna', 'smart-bulb-wifi'],
    goodLine: '1만 원 미만으로 협탁·선반 위 따뜻한 간접 무드를 빠르게 만드는 초경량 탁상 스탠드',
    checkLine: 'E14 불투명 오팔 전구 별매 확인, 가벼운 플라스틱 본체 넘어짐 및 중간 스위치 위치 체크',
    altName: '이케아 람판 + LED E14 오팔 전구 2700K (무게감 선호 시 유리 갓 이케아 파도)',
    altSearchKeyword: '이케아 람판 LAMPAN 스탠드 E14',
    reviewPulse: {
      market: '이케아 · 오늘의집 · 쿠팡',
      ratingSummary: '가격 대비 분위기 효과 극찬 vs 가벼운 플라스틱 질감·E14 전구 별매 번거로움 공존',
      praised: '불 켜두면 5천~8천 원대처럼 보이지 않는 부드러운 조명 감성, 가벼운 이동성',
      repeatedComplaint: '일반 E26 전구와 호환 안 돼 재구매 실수, 본체가 너무 가벼워 선 당김에 쓰러짐',
      trapNote: '전구 미포함 제품이며 흔한 E26 소켓이 아니라 E14 소켓이므로 구매 시 E14 불투명(오팔) 전구를 꼭 같이 담아야 바로 켤 수 있습니다'
    },
    deepSpecs: [
      { k: '크기 · 코드', v: '높이 29cm · 갓 지름 19cm · 받침 지름 13cm · 전선 130cm' },
      { k: '소켓 · 전구', v: 'E14 소켓 (최대 40W, 전구 별매 · 오팔 화이트 구형 권장)' },
      { k: '소재 · 스위치', v: '폴리프로필렌 갓 + 폴리스티렌 받침 · 코드 중간 온오프 스위치' }
    ],
    tierLadder: { budget: '이케아 람판 LAMPAN + E14 오팔 LED 전구', reference: '이케아 파도 FADO (무게감 있는 블로운 유리 갓) / 토카보 TOKABO' }
  },
  {
    id: 'ikea-toftbo-bathmat',
    brand: 'IKEA',
    name: '이케아(IKEA) 토프트보(TOFTBO) 극세사 욕실 매트 (40×60cm)',
    category: '무타공·욕실',
    verdict: 'PASS',
    priceTier: '4~6천 원대 (매장 기준 3,900~5천 원대)',
    chips: ['40도 이하 세탁기 가능', '도톰한 극세사 흡수', '로봇청소기 걸림 주의'],
    oneLiner: '5천 원 안팎 가격에 발바닥이 푹신하고 세탁기에 바로 빨 수 있는 가성비 욕실 매트지만, 도톰한 극세사 털 때문에 로봇청소기가 말려 들어가기 쉽고 뒷면 큰 라벨이 거슬릴 수 있습니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '약 2cm 두께의 재활용 폴리에스테르 극세사 파일이 샤워 직후 물기를 빠르게 흡수하고 발에 닿는 촉감이 푹신함',
      '40도 이하 물세탁과 60도 이하 저온 건조기 사용이 가능해 규조토 매트를 사포질할 필요 없이 주기적으로 통세탁할 수 있음'
    ],
    cautions: [
      '두껍고 보송한 털 길이 때문에 로봇청소기가 매트 끝단을 타고 올라가거나 브러시에 걸려 멈추는 일이 잦음',
      '면 수건과 다른 극세사 특유의 매끈한 감촉이라 물기 닦임 느낌에 호불호가 있고, 밝은 색상은 발자국·먼지 오염이 잘 보임'
    ],
    checks: [
      '세탁 주의: 표백제·다림질·드라이클리닝 금지, 뒷면 핫멜트 미끄럼 방지 코팅 변형을 막으려면 40도 이하 표준 세탁·저온 건조 준수',
      '라벨·미끄럼: 뒷면에 큰 세탁 정보 라벨이 달려 있어 박음질 상하지 않게 가위로 정리해 쓰면 깔끔하고, 바닥 물기가 흥건할 땐 미끄러짐 주의'
    ],
    tones: ['white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['bodum-towel-40s-hotel', 'soft-diatomite-mat'],
    goodLine: '세탁기에 통째로 빨아 위생적으로 쓰는 푹신한 극세사 가성비 욕실 발매트',
    checkLine: '로봇청소기 사용 시 매트 치우기 필요, 40도 이하 세탁·저온 건조 및 밝은 색상 오염 체크',
    altName: '이케아 토프트보 40×60 (발매트 세탁 번거로우면 소프트 규조토 매트 비교)',
    altSearchKeyword: '이케아 토프트보 욕실매트',
    reviewPulse: {
      market: '이케아 · 쿠팡 · 오늘의집',
      ratingSummary: '푹신한 촉감·세탁 간편성·가성비 호평 vs 로봇청소기 걸림·뒷면 큰 라벨 지적 공존',
      praised: '발 딛을 때 푹신함, 물 빠짐과 건조가 빨라 2장 번갈아 빨아 쓰기 좋음',
      repeatedComplaint: '로봇청소기 브러시 걸림, 손바닥만 한 뒷면 라벨 거슬림, 밝은 색 오염 빠름',
      trapNote: '규격 40×60cm는 원룸 욕실 문 앞에 알맞지만 로봇청소기를 돌릴 땐 매트를 미리 들어 올리거나 욕실 문 턱 안쪽에 두어야 멈춤을 피할 수 있습니다'
    },
    deepSpecs: [
      { k: '크기 · 두께', v: '폭 40 × 길이 60cm (두께 약 2cm)' },
      { k: '소재 · 뒷면', v: '폴리에스테르 100%(재활용 원료 90% 이상) · 핫멜트 미끄럼 방지 처리' },
      { k: '세탁 기준', v: '물 온도 최대 40°C 표준 세탁 · 저온(최대 60°C) 건조 · 표백·다림질 불가' }
    ],
    tierLadder: { budget: '이케아 토프트보 TOFTBO (4~6천 원대 세탁형)', reference: '토프트보 2장 교대 세탁 또는 무흡수 소프트 규조토 매트' }
  },
  {
    id: 'logitech-lift-vertical',
    brand: 'Logitech',
    name: '로지텍(Logitech) 리프트(LIFT) 인체공학 버티컬 무선 마우스',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '7~8만 원대 (출고가 79,000~89,000원)',
    chips: ['57도 손목 중립 각도', '저소음 클릭·스마트휠', '큰 손엔 작을 수 있음'],
    oneLiner: '57도 기울기로 손목 꺾임을 줄여주고 클릭 소음이 조용해 재택·사무 환경에 잘 맞지만, 아담한 손 기준 크기라 손이 큰 사용자에겐 작게 느껴질 수 있고 1~2주 적응 기간이 필요합니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '손바닥이 자연스럽게 세워지는 57도 버티컬 각도로 장시간 마우스 작업 시 손목 바깥쪽 꺾임과 뻐근함을 덜어줌',
      '저소음 스위치와 Logi Bolt USB 수신기·블루투스 최대 3대 전환을 지원하며 AA 건전지 1개로 최대 24개월 사용 가능'
    ],
    cautions: [
      '70×71×108mm의 콤팩트 크기라 손이 큰 편이면 손바닥 아래가 뜨거나 손가락 끝이 닿아 상위 모델(MX Vertical)이 더 편함',
      '처음 버티컬 형태를 잡으면 정교한 드래그나 그래픽 작업 시 커서 위치 적응에 1~2주 정도가 필요하고 USB-C 충전은 지원하지 않음'
    ],
    checks: [
      '재질 관리: 측면 그립에 부드러운 러버(고무) 소재가 쓰여 페일 그레이·로즈 같은 밝은 색상은 손땀·유분에 따른 변색과 먼지 묻음에 주의',
      '손 크기 확인: 손끝부터 손목 주름까지 길이가 18.5cm 이상으로 큰 편이라면 매장에서 그립감을 먼저 확인하는 것이 안전함'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['logitech-pebble-k380s', 'desk-mat-felt-vs-pu'],
    goodLine: '57도 각도와 조용한 클릭으로 손목 부담과 책상 위 소음을 함께 줄여주는 무선 버티컬 마우스',
    checkLine: '작은~보통 손 맞춤 크기(큰 손엔 협소), 1~2주 포인터 적응 및 밝은 러버 그립 손때 관리 체크',
    altName: '로지텍 리프트(LIFT) (손이 큰 사용자는 로지텍 MX Vertical 비교)',
    altSearchKeyword: '로지텍 리프트 버티컬 무선 마우스',
    reviewPulse: {
      market: '쿠팡 · 네이버 브랜드스토어 · 오늘의집',
      ratingSummary: '손목 통증 완화·저소음 클릭 만족도 최상 vs 큰 손 사이즈 한계·밝은 색 오염 지적 공존',
      praised: '장시간 문서·코딩 작업 후 손목 뻐근함 감소, 3대 기기 전환·배터리 수명 편리함',
      repeatedComplaint: '손이 큰 남성 사용자에게 좁은 그립감, 페일 그레이 측면 고무 변색, 정밀 작업 초기 어색함',
      trapNote: '아시안 핏 콤팩트 규격이므로 손이 큰 편이라면 리프트보다 상위 대형 모델인 MX Vertical과 크기를 비교하고 고르는 것이 좋습니다'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '70 × 71 × 108mm · 약 125g (57도 수직 각도)' },
      { k: '연결 · 전환', v: '블루투스 LE + Logi Bolt USB 수신기 동봉 · 최대 3대 전환' },
      { k: '전원 · 스위치', v: 'AA 건전지 1개 (최대 24개월) · 저소음 클릭 · 스마트휠' }
    ],
    tierLadder: { budget: '로지텍 리프트 LIFT (아담~보통 손 · 7~8만 원대)', reference: '로지텍 MX Vertical (큰 손 · USB-C 충전형)' }
  },
  {
    id: 'fiji-power-sheet',
    brand: 'FiJi',
    name: 'LG생활건강 피지(FiJi) 파워시트 종이세제 (일반 · 드럼 겸용)',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '1~2만 원대 (30매 1만 원 중반 / 대용량 2만 원대)',
    chips: ['무형광·무파라벤 시트형', '흘림·계량 스트레스 제로', '자동 세제함 투입 금지'],
    oneLiner: '무거운 세제통을 들고 계량할 필요 없이 빨래량에 맞춰 찢어 넣는 수용성 시트 세제지만, 세탁기 자동 세제 투입구에 넣으면 뭉쳐 잔여물이 남으므로 세탁조 안에 바로 넣어야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '가벼운 종이 시트 형태라 좁은 원룸 세탁실·선반 공간을 거의 차지하지 않고, 액체 세제 흘림이나 투입구 끈적임이 전혀 없음',
      '무형광증백제·무인산염·무파라벤 처방에 효소 알갱이가 포함되어 일상 빨래와 수건의 땀·피지 냄새 제거에 무난하며 절취선으로 1/2장 소량 조절이 쉬움'
    ],
    cautions: [
      '드럼·통돌이 구분 없이 세탁기 상단 세제 투입구(서랍)에 구겨 넣으면 좁은 통로에서 녹지 않고 엉겨 세제 찌꺼기가 남을 수 있음',
      '일반 대용량 액체 세제 대비 1회 세탁 단가가 높은 편이고, 물 묻은 손으로 만지면 시트끼리 달라붙거나 즉시 녹기 시작함'
    ],
    checks: [
      '올바른 투입 위치: 반드시 건조한 손으로 시트를 꺼내 세탁조(통) 안쪽 빨래와 함께 직접 던져 넣고 세탁기를 가동해야 완벽히 용해됨',
      '습기 차단 보관: 욕실 겸용 세탁실에 둘 경우 습기에 시트가 눅눅해질 수 있으므로 포장 지퍼백이나 밀폐 용기 입구를 꼭 닫아 보관'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['aekyung-spark-drum', 'foldable-laundry-basket'],
    goodLine: '계량과 흘림 없이 빨래량대로 찢어 세탁조에 바로 넣는 초경량 무형광 시트 세제',
    checkLine: '자동 세제 투입구 사용 금지(세탁조 직투입 필수), 젖은 손·습기 보관 및 회당 단가 체크',
    altName: '피지 파워시트 대용량 리필형 (가성비 우선 시 액체세제 캡슐·드럼 겸용액 비교)',
    altSearchKeyword: '피지 파워시트 종이세제',
    reviewPulse: {
      market: '쿠팡 · 네이버 · 코스트코',
      ratingSummary: '보관 편의·계량 간편성·무흘림 극찬 vs 세제함 잔여물 실수·회당 단가 언급 공존',
      praised: '무거운 세제통 들 일 없음, 1인 가구 소량 빨래에 반 장씩 찢어 쓰기 편함',
      repeatedComplaint: '세제 서랍에 넣었다가 덜 녹은 덩어리 발생, 대용량 액체세제보다 높은 가격',
      trapNote: '시트 세제는 물살이 약한 자동 세제함에 넣으면 엉겨 붙기 쉬우므로 설명서대로 세탁조 바닥에 직접 넣어야 잔여물 없이 녹습니다'
    },
    deepSpecs: [
      { k: '제형 · 용법', v: '수용성 시트형 (일반·드럼 겸용, 빨래량 따라 1/2장~1장 조절)' },
      { k: '배제 성분', v: '무형광증백제 · 무인산염 · 무파라벤 · 효소 알갱이 함유' },
      { k: '투입 · 보관', v: '세탁조 내부 직투입 전용 · 습기 차단 밀폐 보관 필수' }
    ],
    tierLadder: { budget: '대용량 액체세제 (회당 최저 단가)', reference: '피지 파워시트 종이세제 (공간 절약·무흘림 간편성)' }
  },
  {
    id: 'philips-sonicare-3100',
    brand: 'PHILIPS',
    name: '필립스(PHILIPS) 소닉케어 3100 음파전동칫솔 (HX3671 시리즈)',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '4~5만 원대',
    chips: ['분당 31,000회 음파 진동', '압력센서·2분 타이머', '1단계 강도·어댑터 별매'],
    oneLiner: '치아를 세게 긁지 않는 부드러운 음파 진동과 과압 방지 센서, 2분 타이머를 갖춘 가성비 전동칫솔이지만, 강도 조절 없이 1단계로 고정되어 있고 완충까지 약 24시간이 걸립니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '분당 31,000회 음파 진동이 치약 거품을 미세 기포로 만들어 회전형 대비 잇몸 자극이 적으면서도 치간 플라그 세정감이 개운함',
      '과도하게 누르면 진동이 바뀌는 압력 센서, 30초 구간 알림(쿼드페이서), 2분 자동 종료, 칫솔모 교체 알림까지 핵심 기능을 빠짐없이 담음'
    ],
    cautions: [
      '진동 세기 단계 조절 기능이 없는 단일 1단계 모델이라 더 약하거나 강한 모드를 선택하려면 상위 시리즈(4100 이상)를 봐야 함',
      '구성품에 USB 충전 거치대만 들어 있고 콘센트 어댑터는 빠져 있으며, 배터리 완충에 약 24시간(1회 충전 시 최대 14일 사용)이 걸림'
    ],
    checks: [
      '위생·건조 관리: 욕실 습기 속에 충전 거치대와 본체 하단을 계속 세워두면 틈새에 물때·곰팡이가 끼기 쉬우므로 사용 후 물기를 닦아 건조할 것',
      '소모품 유지비: 필립스 정품 스냅온 리필 칫솔모 단가가 높은 편이므로 세일 기간 묶음 구매나 호환모 규격을 미리 확인'
    ],
    tones: ['white-minimal', 'butter-pastel', 'steel-modern'],
    styles: ['깔끔 미니멀', '컬러 포인트'],
    pairIds: ['oralb-pro-electric-brush', 'sus304-toothbrush-holder'],
    goodLine: '과압 센서와 30초 구간 알림으로 잇몸 부담 없이 개운하게 양치하는 기본기 탄탄 음파칫솔',
    checkLine: '진동 세기 1단계 고정, USB 충전 어댑터 별매·24시간 완충 속도 및 거치대 물때 건조 체크',
    altName: '필립스 소닉케어 3100 HX3671 (강도 조절·케이스 필요 시 4100/프로텍티브클린 비교)',
    altSearchKeyword: '필립스 소닉케어 3100 HX3671',
    reviewPulse: {
      market: '쿠팡 · 네이버 브랜드스토어 · 다나와',
      ratingSummary: '부드러운 음파 세정감·가격 대비 핵심 기능 만족 vs 강도 조절 부재·충전 속도 아쉬움 공존',
      praised: '치간 개운함 뚜렷함, 압력 센서 덕분에 잇몸 피 남 줄어듦, 원버튼 직관적 조작',
      repeatedComplaint: '충전 시간 너무 김(24시간), 벽면 USB 어댑터 미포함, 정품 리필모 가격 부담',
      trapNote: '최초 사용 시 간지러움을 줄여주는 이지스타트 기능이 서서히 출력을 높여주지만, 강도 조절 버튼 자체가 없으므로 세기 선택이 중요하면 4100 이상을 선택하세요'
    },
    deepSpecs: [
      { k: '진동 · 기능', v: '분당 최대 31,000회 음파 진동 · 압력 센서 · 2분 타이머 · 30초 알림' },
      { k: '강도 · 호환', v: '단일 강도 모드 (이지스타트 내장) · 소닉케어 스냅온 칫솔모 호환' },
      { k: '충전 · 사용', v: 'USB 충전 거치대(어댑터 별매) · 완충 약 24시간 / 최대 14일 사용' }
    ],
    tierLadder: { budget: '필립스 소닉케어 3100 (4~5만 원대 실속형)', reference: '필립스 소닉케어 4100 / 오랄비 iO3 (강도 조절·고속 충전)' }
  },
  {
    id: 'nespresso-essenza-mini-c30',
    brand: 'Nespresso',
    name: '네스프레소(Nespresso) 에센자 미니 C30 캡슐 커피머신',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '13~18만 원대 (할인·페이백 기준)',
    chips: ['폭 8.4cm 초슬림 홈카페', '25초 예열·19bar 추출', '소형 물통·텀블러 높이 제약'],
    oneLiner: '폭 8.4cm의 초슬림 크기로 좁은 원룸 식탁·선반에도 부담 없이 올라가는 대표 캡슐 머신이지만, 0.6L 작은 물통과 좁은 컵받침 때문에 큰 텀블러는 바로 끼워 내리기 어렵습니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '가로 8.4 × 세로 33 × 높이 20.4cm(약 2.3kg)의 콤팩트한 부피에 약 25~30초 만에 예열이 끝나 바쁜 아침에도 1분 내 에스프레소를 추출함',
      '19bar 고압 추출과 네스프레소 오리지널 호환 캡슐 생태계 덕분에 캡슐 선택지가 넓고, 물통·물받이·캡슐통을 분리해 씻기 쉬움'
    ],
    cautions: [
      '0.6L 물통과 5~6개짜리 캡슐 수거함 용량이 작아 아메리카노를 하루 2~3잔 이상 마시면 물 보충과 수거함 비우기를 자주 해야 함',
      '노즐 아래 높이가 낮아 긴 텀블러나 머그컵은 바로 들어가지 않아 받침대를 빼거나 작은 잔에 내린 뒤 옮겨 담아야 하며, 추출 시 19bar 펌프 진동·소음이 울림'
    ],
    checks: [
      '진동·소음 관리: 본체가 2.3kg으로 가벼워 캡슐 레버를 여닫을 때 한 손으로 잡아야 밀리지 않으며, 얇은 선반 위에서 펌프 소음이 울리면 실리콘 패드를 깔아 진동을 줄일 것',
      '정기 세척: 사용 전후 빈 캡슐 상태로 물 한 번 흘려보내 관로를 헹구고, 수개월 주기로 전용 디스케일링(석회 제거) 세척을 해줘야 막힘을 예방함'
    ],
    tones: ['white-minimal', 'steel-modern', 'walnut-vintage'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['cafe-machine-shelf', 'brita-marella-pitcher'],
    goodLine: '가로 8.4cm 초슬림 크기와 빠른 25초 예열로 좁은 자취방에도 들이기 좋은 캡슐 커피머신',
    checkLine: '0.6L 작은 물통·5~6개 캡슐함 자주 비움, 긴 텀블러 직추출 불가 및 추출 펌프 진동 소음 체크',
    altName: '네스프레소 에센자 미니 C30 (큰 텀블러 직추출·대용량 선호 시 시티즈 비교)',
    altSearchKeyword: '네스프레소 에센자 미니 C30',
    reviewPulse: {
      market: '네이버 공식몰 · 쿠팡 · 코스트코',
      ratingSummary: '공간 효율·간편한 추출·풍부한 호환 캡슐 호평 vs 작은 물통·높은 컵 간섭·소음 지적 공존',
      praised: '한 뼘 남짓한 폭이라 좁은 주방에 최적, 분리 세척 편함, 서드파티 캡슐 가성비 좋음',
      repeatedComplaint: '물통 0.6L가 금방 빎, 텀블러 쓰려면 받침대 빼야 함, 아침 추출 시 진동 소리 큼',
      trapNote: '직선 디자인의 C30과 곡선 디자인의 D30은 외형만 다르고 내부 스펙·물통 용량·추출 압력이 동일하므로 가격 혜택이 좋은 모델을 고르면 됩니다'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '8.4 × 33.0 × 20.4cm · 약 2.3kg · 물통 0.6L' },
      { k: '성능 · 버튼', v: '19bar 고압 펌프 · 1,200W · 약 25~30초 예열 · 에스프레소/룽고 2버튼' },
      { k: '캡슐 · 관리', v: '네스프레소 오리지널(호환 캡슐 지원) · 수거함 5~6개 · 9분 자동 차단' }
    ],
    tierLadder: { budget: '네스프레소 에센자 미니 C30 (초슬림 1인 가구용)', reference: '네스프레소 시티즈 (1L 물통 · 컵받침 접이식)' }
  },
  {
    id: 'ikea-lennart-drawer',
    brand: 'IKEA',
    name: '이케아(IKEA) 레나르트(LENNART) 3단 철제 서랍유닛 (30×34×56cm)',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '3만 원대 (공식몰 35,000원)',
    chips: ['폭 30cm 책상밑 쏙', 'A4 수납·가벼운 이동', '서랍당 5kg·스토퍼 약함'],
    oneLiner: '폭 30cm의 슬림한 규격에 A4 서류와 문구·소품을 나누어 담기 좋은 가성비 철제 트롤리이지만, 철판이 얇고 서랍 멈춤 스토퍼가 약해 무거운 짐을 넣거나 세게 당기면 서랍째 빠질 수 있습니다.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '폭 30 × 깊이 34 × 높이 56cm(바퀴 포함)로 좁은 책상 아래나 틈새에 쏙 들어가고, 각 칸이 A4 용지 크기에 맞춰져 서류·문구·미용 소품 정리가 쉬움',
      '바퀴가 달려 있어 바닥 청소할 때 밀어내기 편하고, 별도 복잡한 공구 없이 철망 서랍을 접어 끼우는 방식으로 15~20분 내 조립 가능'
    ],
    cautions: [
      '서랍당 최대 하중이 5kg으로 가벼운 편이라 두꺼운 전공서적이나 소형 가전을 가득 채우면 철망이 처지고 프레임이 흔들림',
      '서랍을 끝까지 당겼을 때 잡아주는 고정 스토퍼가 강하지 않아 힘껏 빼면 바닥으로 떨어질 수 있고, 메쉬 망 구조라 내용물이 훤히 보이며 먼지가 유입됨'
    ],
    checks: [
      '상판 활용 팁: 최상단도 얇은 판이나 틈이 있어 작은 물건이 빠지거나 미끄러질 수 있으므로 소형 트레이나 아크릴 판을 얹어 쓰면 깔끔함',
      '정리 보완: 구멍 뚫린 철망 사이로 잡동사니가 비쳐 어수선해 보일 수 있으므로 반투명 정리함이나 파우치를 칸 안에 넣는 조합 권장'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ikea-helmer', 'ikea-alex'],
    goodLine: '폭 30cm 슬림 규격과 바퀴로 책상 아래 A4 서류·잡동사니를 가볍게 정리하는 3단 철제 서랍',
    checkLine: '서랍당 5kg 하중 제한·끝까지 당기면 빠지는 약한 스토퍼, 메쉬 먼지 유입 및 내용물 비침 체크',
    altName: '이케아 레나르트 3단 (묵직한 철제 내구·내용물 숨김 우선 시 이케아 헬메르 비교)',
    altSearchKeyword: '이케아 레나르트 서랍유닛',
    reviewPulse: {
      market: '이케아 · 오늘의집 · 쿠팡',
      ratingSummary: '책상 밑 맞춤 크기·A4 수납 가성비 호평 vs 얇은 철판 흔들림·서랍 빠짐 지적 공존',
      praised: '3만 원대로 책상 아래 지저분한 선·서류 한 번에 정리, 가벼워 청소 시 이동 편함',
      repeatedComplaint: '서랍 끝까지 당기면 툭 빠짐, 철망 구멍으로 먼지 들어가고 속이 비침, 얇은 내구성',
      trapNote: '접이식 철망 바스켓을 얇은 스틸 프레임에 걸어 쓰는 경량 구조이므로 책·공구 같은 중량물 수납용이라면 알렉스나 헬메르 서랍장이 훨씬 튼튼합니다'
    },
    deepSpecs: [
      { k: '외경 · 내부', v: '폭 30 × 깊이 34 × 높이 56cm (서랍 내부 깊이 33cm · A4 수납 가능)' },
      { k: '하중 · 소재', v: '서랍당 최대 하중 5kg · 에폭시/폴리에스터 분체도장 스틸 메쉬' },
      { k: '이동 · 조립', v: '하단 바퀴 포함 · 철망 서랍 손접기 끼움 조립 (약 15~20분)' }
    ],
    tierLadder: { budget: '이케아 레나르트 LENNART (3만 원대 경량 메쉬)', reference: '이케아 헬메르 HELMER / 알렉스 ALEX (밀폐형·고하중 서랍)' }
  },
  {
    id: 'ikea-tiphede-rug',
    brand: 'IKEA',
    name: '이케아(IKEA) 팁헤데(TIPHEDE) 면 100% 평직 러그 (120×180cm)',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '1~2만 원대 (120×180 기준 공식 15,000원)',
    chips: ['1만 원대 면 100% 물세탁', '평직이라 의자 이동 편함', '뒷면 논슬립 없음·밀림 주의'],
    oneLiner: '1만 원대 가격으로 세탁기에 통째로 빨아 쓸 수 있는 가성비 면 평직 러그지만, 바닥 미끄럼 방지 처리가 전혀 없어 논슬립 패드 없이는 걷거나 의자를 끌 때 쉽게 밀립니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '두께 약 2mm의 얇고 가벼운 면 100% 평직 원단이라 일반 가정용 세탁기로 물세탁하기 쉽고, 먼지가 털 사이에 박히지 않아 청소기 밀기 편함',
      '120×180cm 기준 1만 원 중반대 가격으로 원룸 침대 옆이나 소형 식탁·책상 아래 구역을 부담 없이 나누고 분위기를 전환하기 좋음'
    ],
    cautions: [
      '뒷면 고무·실리콘 논슬립 코팅이 완전히 빠져 있어 장판이나 강마루 위에 그냥 깔면 발에 걸려 구겨지거나 미끄러지기 쉬움',
      '두께 2mm의 얇고 뻣뻣한 캔버스·광목 같은 촉감이라 푹신한 쿠션감이나 한겨울 바닥 냉기 차단 용도로는 부족함'
    ],
    checks: [
      '밀림 방지 필수: 반려동물이나 잦은 보행 동선 위라면 러그 하단 모서리·테두리에 별도 논슬립 패드나 미끄럼 방지 매트를 반드시 깔아야 안전함',
      '세탁·주름 관리: 면 100% 특성상 세탁 후 약간의 수축이 생기므로 건조기 대신 자연 건조를 권장하며, 초기 배송 접힘 자국은 스팀·무거운 책 누름으로 펴야 함'
    ],
    tones: ['oak-natural', 'white-minimal', 'walnut-vintage'],
    styles: ['포근 내추럴', '깔끔 미니멀', '감성 빈티지'],
    pairIds: ['washable-short-carpet', 'ikea-ekenaset-chair'],
    goodLine: '1만 원대에 세탁기 물세탁이 가능하고 청소기 관리가 쉬운 가벼운 면 100% 평직 러그',
    checkLine: '뒷면 미끄럼 방지 처리 없음(논슬립 패드 필수), 2mm 얇은 캔버스 촉감 및 세탁 시 수축 주의',
    altName: '이케아 팁헤데 120×180 + 논슬립 패드 (폭신함·논슬립 일체형 원하면 단모 워셔블 카페트)',
    altSearchKeyword: '이케아 팁헤데 평직러그 120 180',
    reviewPulse: {
      market: '이케아 · 오늘의집 · 쿠팡',
      ratingSummary: '가벼운 물세탁·1만 원대 인테리어 효과 호평 vs 심한 밀림·얇고 뻣뻣한 질감 지적 공존',
      praised: '세탁기 부담 없이 돌려 빨기 좋음, 머리카락·먼지가 안 박히고 청소기 돌리기 편함',
      repeatedComplaint: '미끄럼 방지가 없어 자꾸 밀리고 울음, 처음 펼쳤을 때 접힘 주름 오래 감, 생각보다 얇음',
      trapNote: '러그 자체가 워낙 가볍고 얇아 단독으로 깔면 보행 시 쉽게 밀리므로 논슬립 패드 추가 비용까지 함께 계산하는 것이 좋습니다'
    },
    deepSpecs: [
      { k: '규격 · 두께', v: '120 × 180cm (그 외 50×80 · 155×220cm) · 두께 약 2mm 평직' },
      { k: '소재 · 바닥면', v: '면 100% (캔버스·광목 질감) · 뒷면 미끄럼 방지 코팅 없음' },
      { k: '세탁 · 수축', v: '가정용 세탁기 물세탁 가능 · 건조기 시 수축 위험(자연 건조 권장)' }
    ],
    tierLadder: { budget: '이케아 팁헤데 TIPHEDE (1만 원대 초가성비 면 평직)', reference: '논슬립 일체형 워셔블 단모 러그 (밀림 방지·약간의 쿠션감)' }
  },
  {
    id: 'xiaomi-monitor-lightbar',
    brand: 'Xiaomi',
    name: '샤오미(Xiaomi) 미지아 모니터 라이트바 (1세대 · 1S)',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '4~5만 원대',
    chips: ['비대칭 광학 화면 반사 억제', '무선 다이얼 리모컨', '커브드 곡률·5V 전원 체크'],
    oneLiner: '책상 공간을 차지하지 않고 모니터 위에서 키보드 영역만 비춰주며 무선 다이얼 리모컨까지 기본 제공하는 가성비 라이트바지만, 뒷면이 볼록한 커브드 모니터에서는 거치 균형이 들뜰 수 있고 5V 어댑터 안정성에 따라 깜빡일 수 있습니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '비대칭 광학 설계로 모니터 액정에 빛이 직접 반사되지 않으면서 책상 앞 작업 영역만 균일하게 비춰 야간 작업 시 눈부심이 적음',
      '2700K~6500K 색온도와 밝기를 책상 위 무선 회전 다이얼 리모컨으로 즉시 조절할 수 있고 메탈 바디 마감 완성도가 높음'
    ],
    cautions: [
      '후면 무게추 클립 방식이라 뒷면이 크게 튀어나왔거나 곡률이 깊은 커브드 모니터·초슬림 베젤 모니터에서는 고정이 들뜨거나 베젤을 누를 수 있음',
      '1세대(MJGJD01YL)는 미홈 앱 연동이 지원되지 않고, 리모컨 하단 배터리 커버가 뻑뻑하며 전력이 불안정한 저전력 USB 허브에 연결하면 깜빡일 수 있음'
    ],
    checks: [
      '전원 연결: 모니터 뒷면 USB 포트나 저속 허브 대신 5V 1A~2A 이상 안정적인 USB 어댑터에 직결해야 깜빡임·꺼짐 현상을 예방함',
      '모니터 상단 확인: 상단 두께 1~32mm 이내 평면 모니터에 가장 안정적이며, 1000R·1500R 커브드나 웹캠 거치 시 상단 간섭 여부 실측 필요'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['benq-screenbar-halo', 'baseus-lightbar-iwork', 'logitech-pebble-k380s'],
    goodLine: '모니터 화면 반사 없이 책상 앞만 비추고 무선 다이얼 리모컨까지 기본 포함된 가성비 라이트바',
    checkLine: '후면 볼록한 커브드 모니터 거치 들뜸 여부, 5V 2A 단독 전원 연결 및 리모컨 배터리 커버 확인',
    altName: '샤오미 미지아 라이트바 1S (무선 다이얼·후방 간접광까지 원하면 BenQ 스크린바 헤일로)',
    altSearchKeyword: '샤오미 미지아 모니터 라이트바 1S',
    reviewPulse: {
      market: '쿠팡 · 네이버 · 오늘의집',
      ratingSummary: '메탈 마감·무선 다이얼 편의·비대칭 조광 극찬 vs 커브드 모니터 들뜸·저전력 USB 깜빡임 지적 공존',
      praised: '선 자리 안 차지해 책상 넓어짐, 무선 다이얼 돌리는 손맛과 밝기·색온도 조절 직관적',
      repeatedComplaint: '커브드 모니터 뒷면과 완벽히 안 맞음, 리모컨 건전지 덮개 열기 뻑뻑함, 저출력 포트 연결 시 점멸',
      trapNote: '1세대(MJGJD01YL)는 Ra90·270lm·앱 미지원이고 1S(MJGJD02YL)는 Ra95·300lm·5V 2A·미홈 앱 지원이므로 구매 전 모델명 확인이 필요합니다'
    },
    deepSpecs: [
      { k: '광원 · 색온도', v: '2700K~6500K 무단 조절 · 1세대 Ra90(270lm) / 1S Ra95(300lm)' },
      { k: '전원 · 제어', v: 'USB-C 유선 전원 (5V 1A~2A 어댑터 권장) · 2.4GHz 무선 다이얼 리모컨' },
      { k: '거치 규격', v: '상단 두께 약 1~32mm 모니터 권장 (심한 곡률·후면 돌출형 호환 주의)' }
    ],
    tierLadder: { budget: '샤오미 미지아 모니터 라이트바 1세대 · 1S (4~5만 원대)', reference: '벤큐 스크린바 헤일로 (후방 백라이트 · 두꺼운 커브드 안정 호환)' }
  },
  {
    id: 'downy-indoor-dry-softener',
    brand: 'Downy',
    name: '다우니(Downy) 엑스퍼트 실내건조 초고농축 섬유유연제 (1L · 리필)',
    category: '집청소·세탁',
    verdict: 'WARN',
    priceTier: '1~2만 원대 (1L 단품 1만 원 초반 / 대용량 리필 1만 원 중후반)',
    chips: ['실내건조 쉰내 억제', '소량 초고농축', '세제통 뭉침·수건 흡수 저하 주의'],
    oneLiner: '햇볕이 약한 원룸이나 장마철 실내 건조 시 꿉꿉한 냄새를 잘 잡아주지만, 점도가 높은 초고농축 제형이라 세탁기 투입구에 찌꺼기가 뭉치기 쉽고 수건·기능성 의류에는 흡수력 저하를 유발합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '햇빛 없이 실내 빨래건조대에 말려도 특유의 쉰내를 억제하고, 건조기나 실내 건조 후에도 진한 잔향이 오래 유지됨',
      '초고농축 처방이라 소형 세탁기 기준 소량만 사용해도 유연 효과가 나며 대용량 리필 파우치로 단가를 낮출 수 있음'
    ],
    cautions: [
      '점성이 진한 초고농축 액상이라 세탁기 섬유유연제 투입구에 물기가 남아 있거나 정량 이상을 부으면 젤리처럼 뭉쳐 굳는 찌꺼기가 생김',
      '섬유를 부드럽게 코팅하는 유연제 특성상 수건에 반복 사용하면 물기 흡수력이 크게 떨어지고 먼지·보풀이 더 잘 일어남'
    ],
    checks: [
      '투입·청소 습관: 물과 소량 희석해 투입하거나 최소 월 1회 세탁기 유연제 서랍을 빼내 미온수로 씻어야 뭉침·곰팡이를 막을 수 있음',
      '품목 분리: 면 수건·극세사·기능성 스포츠웨어 세탁 시에는 유연제를 빼고, 향 강도가 예민한 소형 원룸이라면 정량의 절반부터 테스트'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['aekyung-spark-drum', 'fiji-power-sheet', 'bodum-towel-40s-hotel'],
    goodLine: '창문·햇빛이 부족한 자취방 실내 건조에서도 꿉꿉한 쉰내를 줄여주는 초고농축 섬유유연제',
    checkLine: '진한 점성으로 인한 세제통 뭉침·잔여물 관리, 강한 향 호불호 및 수건 세탁 시 사용 금지 체크',
    altName: '다우니 엑스퍼트 실내건조 (무향·저자극 원하면 구연산 린스나 무향 유연제 비교)',
    altSearchKeyword: '다우니 엑스퍼트 실내건조 섬유유연제',
    reviewPulse: {
      market: '쿠팡 · 네이버 · 코스트코',
      ratingSummary: '실내건조 쉰내 차단·향 지속력 만족 vs 진한 향 호불호·투입구 뭉침 찌꺼기 지적 공존',
      praised: '원룸 안에 빨래 널어도 쉰내 안 남, 적은 양으로도 향이 오래 감',
      repeatedComplaint: '세제통 안쪽이 끈적하게 굳어 뭉침, 수건 물기 흡수가 덜 되는 느낌, 향이 너무 강해 머리 아픔',
      trapNote: '초고농축 유연제는 많이 넣을수록 좋은 것이 아니라 정량 초과 시 세탁조 찌꺼기와 수건 흡수 저하를 부르므로 계량선 아래로 조절해야 합니다'
    },
    deepSpecs: [
      { k: '제형 · 농축도', v: '초고농축 액상 (프레시 클린 등) · 소량 계량 사용' },
      { k: '투입 · 관리', v: '유연제 투입구 주기적 온수 세척 권장 (점성 잔여물·곰팡이 예방)' },
      { k: '사용 주의', v: '수건·방수/기능성 의류 사용 비추천 (흡수·발수 기능 저하 방지)' }
    ],
    tierLadder: { budget: '다우니 엑스퍼트 실내건조 리필 대용량', reference: '수건용 무유연제(구연산 소량) + 의류용 실내건조 유연제 분리' }
  },
  {
    id: 'euthymol-original-toothpaste',
    brand: 'Euthymol',
    name: '유시몰(Euthymol) 오리지널 치약 (무불소 알루미늄 튜브)',
    category: '구강·욕실케어',
    verdict: 'WARN',
    priceTier: '8천~1만 원대 (106g 단품 기준)',
    chips: ['강렬한 허브·물파스 청량감', '오리지널 무불소·DCPD 연마', '알루미늄 튜브 옆구리 터짐 주의'],
    oneLiner: '진한 분홍빛 제형과 톡 쏘는 티몰 허브 향으로 양치 후 텁텁함을 강하게 잡아주는 인기 치약이지만, 오리지널은 충치 예방 핵심인 불소가 빠져 있고 알루미늄 튜브가 접히면서 옆면이 터질 수 있습니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '타임(Thyme) 유래 티몰 오일 등 강렬한 허브·멘톨 계열 청량감 덕분에 기상 직후나 식후 입안 텁텁함과 구취를 빠르게 씻어줌',
      '고함량 DCPD(인산수소칼슘수화물) 연마 성분으로 치면 플라그 제거 후 개운하고 뽀득한 마무리감을 주며, 클래식 튜브 디자인이 욕실 포인트가 됨'
    ],
    cautions: [
      '클래식 오리지널 제품은 불소가 전혀 들어 있지 않은 무불소 치약이며, 분홍색 색감을 위한 인공색소(타르 색소)가 포함되어 있음',
      '알루미늄 금속 튜브 특성상 중간을 손으로 눌러 짜면 옆구리가 갈라져 치약이 새거나 다 써갈 때 튜브 모서리가 날카로워질 수 있음'
    ],
    checks: [
      '불소 확인: 충치 예방을 중시한다면 오리지널 대신 불소가 함유된 유시몰 화이트닝·퍼플·티 에디션 라인인지 구분하거나 저녁엔 고불소 치약을 병행할 것',
      '보관·사용 팁: 튜브 뒷면부터 말아 올리는 치약 짜개를 쓰고, 처음 쓸 땐 물파스·소독약 같은 강한 매운맛 적응 여부 확인'
    ],
    tones: ['butter-pastel', 'white-minimal', 'walnut-vintage'],
    styles: ['컬러 포인트', '감성 빈티지'],
    pairIds: ['sensodyne-multicare', 'marvis-classic-toothpaste', 'therabreath-oral-rinse'],
    goodLine: '강렬한 허브·멘톨 청량감과 뽀득한 세정력으로 아침·식후 구취를 잡아주는 클래식 치약',
    checkLine: '오리지널 제품 무불소·타르색소 포함, 매운 파스향 호불호 및 알루미늄 튜브 옆구리 터짐 주의',
    altName: '유시몰 오리지널 106g (충치 예방 불소 필요 시 유시몰 화이트닝·불소 치약 병행)',
    altSearchKeyword: '유시몰 오리지널 치약 106g',
    reviewPulse: {
      market: '올리브영 · 쿠팡 · 네이버',
      ratingSummary: '압도적인 개운함·패키지 감성 호평 vs 호불호 강한 파스향·무불소·튜브 찢어짐 지적 공존',
      praised: '다른 치약 못 쓸 만큼 입안이 개운함, 선물·욕실 인테리어용으로 예쁨',
      repeatedComplaint: '물파스·치과 소독약 같은 매운맛, 튜브 중간이 찢어져 치약 샙, 불소가 없어 아쉬움',
      trapNote: '유시몰은 라인업마다 불소 유무가 다르며 오리지널(클래식)은 무불소이므로 충치 예방이 중요하다면 패키지 뒷면 성분표와 불소 함량을 꼭 확인하세요'
    },
    deepSpecs: [
      { k: '불소 · 성분', v: '오리지널 기준 무불소 · DCPD(인산수소칼슘수화물) · 티몰 · 타르색소 함유' },
      { k: '패키지 · 용량', v: '106g(75ml) 알루미늄 튜브 · 뒷면부터 말아 쓰는 전용 짜개 권장' },
      { k: '유통 · 버전', v: '국내 LG생활건강 라이선스 제조 정식품 vs 해외 직구품 표기·세부 처방 차이 확인' }
    ],
    tierLadder: { budget: '유시몰 오리지널 106g (기분전환·구취 관리용)', reference: '아침 유시몰 + 취침 전 1450ppm 고불소 치약(센소다인 등) 병행' }
  },
  {
    id: 'inic-all-stainless-airfryer-16l',
    brand: 'iNiK',
    name: '아이닉(iNiK) 올스텐 에어프라이어 16L (AO-16L · 오븐형)',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '12~16만 원대',
    chips: ['16L 대용량·내부 올스텐', '투명창+내부등·로티세리', '가로 37cm 부피·상단 단일열선'],
    oneLiner: '바스켓 코팅 벗겨짐 걱정 없는 스테인리스 조리실과 16L 대용량 2단 조리가 장점이지만, 37×34×39cm의 큼직한 부피와 7~8kg 무게 때문에 좁은 원룸 싱크대에서는 자리 확보와 후드 환기가 필수입니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '조리실 내부와 기본 메쉬 트레이·기름받이·로티세리 구성품이 스테인리스(SUS304) 재질이라 불소수지 코팅 벗겨짐 스트레스가 적음',
      '16L 대용량과 1,800W 고출력에 전면 투명 유리창·내부 조명이 있어 문을 열지 않고도 2단 조리 상태를 바로 확인할 수 있음'
    ],
    cautions: [
      '외경 약 37×34×39cm(무게 7~8kg대)에 후면·상단 열기 배출 여유까지 필요해 좁은 자취방 주방 상판이나 일반 전자레인지 선반을 꽉 채움',
      '상단 단일 열선 구조라 위아래 2단 조리 시 아래쪽이 덜 익을 수 있어 중간에 트레이 위치 교체가 필요하고, 고기 조리 시 기름 튐·연기를 빼줄 환기가 중요함'
    ],
    checks: [
      '선반·전력 체크: 설치할 곳의 폭·깊이(방열 공간 포함 40cm 이상)와 하중, 그리고 1,800W 소비전력에 맞는 단독 벽면 콘센트 연결 확인',
      '세척·마감: 도어 안쪽 프레임·모서리 소재는 스텐과 다를 수 있으며, 조리 후 내부가 식기 전 미온수+베이킹소다·과탄산소다 불림 후 110도 5분 건조 권장'
    ],
    tones: ['white-minimal', 'butter-pastel', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['airfryer-heat-rack', 'minix-dishwasher-3p', 'briosin-kitchen-cleaner'],
    goodLine: '코팅 벗겨짐 걱정 없는 스테인리스 조리실과 16L 대용량 2단 조리가 가능한 오븐형 에어프라이어',
    checkLine: '가로 37cm·7~8kg 부피와 방열 공간, 상단 단일 열선 2단 위치 교체 및 고기 조리 시 환기 체크',
    altName: '아이닉 올스텐 16L AO-16L (초소형 주방이면 3~5L 바스켓형이나 상하 더블열선 제품 비교)',
    altSearchKeyword: '아이닉 올스텐 에어프라이어 16L',
    reviewPulse: {
      market: '쿠팡 · 네이버 브랜드스토어 · 오늘의집',
      ratingSummary: '올스텐 위생·넉넉한 16L 용량·크림 디자인 호평 vs 큰 부피·상단 열선 편차·기름 세척 수고 지적 공존',
      praised: '코팅 까질 걱정 없어 마음 편함, 통삼겹·피자 한 번에 넉넉히 들어감, 창으로 익는 거 보임',
      repeatedComplaint: '생각보다 크고 무거워 원룸 주방 자리 좁음, 상단 열선이라 아래 칸 덜 익음, 열선 주변 기름때 닦기 번거로움',
      trapNote: '1인 가구라도 냉동식품·밀키트를 2단으로 자주 돌린다면 유용하지만 원룸 싱크대 폭이 좁다면 37×34cm 실물 크기와 방열 간격을 반드시 재야 합니다'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '약 37 × 34 × 39cm · 약 7~8kg대 · 용량 16L' },
      { k: '출력 · 가열', v: '소비전력 1,800W · 상단 단일 열선 · 로티세리 회전 구이 지원' },
      { k: '소재 · 구성', v: '내부·메쉬 트레이·기름받이 스테인리스(SUS304) · 전면 투명창·내부 조명' }
    ],
    tierLadder: { budget: '아이닉 올스텐 AO-16L (10만 원 중반대 가성비 오븐형)', reference: '상하 듀얼 열선·스팀 복합형 오븐 에어프라이어' }
  },
  {
    id: 'ikea-grono-table-lamp',
    brand: 'IKEA',
    name: '이케아(IKEA) 그뢰노(GRÖNÖ) 반투명 유리 탁상 스탠드 (10×22cm)',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '1만 원대 (공식몰 약 1만~1.5만 원 · 전구 별매)',
    chips: ['은은한 반투명 유리 확산광', '10×10cm 초소형 풋프린트', '전체 유리 파손·E14 전구 별매'],
    oneLiner: '가로세로 10cm의 아담한 사각 반투명 유리 기둥으로 협탁 위 은은한 무드를 만들기 좋지만, 전체가 깨지기 쉬운 유리 소재이고 디밍 기능 없이 E14 전구를 따로 구매해야 합니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '10×10×높이 22cm의 반듯한 미니멀 비율이라 좁은 침대 협탁·책장 칸에도 쏙 들어가며 반투명 유리가 눈부심을 부드럽게 가려줌',
      '플라스틱 갓 조명(람판 등)보다 무게감과 유리 특유의 차분한 질감이 살아 있어 인테리어 소품 만족도가 높음'
    ],
    cautions: [
      '갓 전체가 유리로 되어 있어 침대 옆에서 손에 스치거나 반려동물이 건드려 떨어뜨리면 즉시 파손·파편 위험이 있음',
      '조명 본체에 밝기 조절(디밍)이나 타이머가 없는 단순 중간 스위치 방식이며, E14 전구가 별매라 함께 사지 않으면 바로 켤 수 없음'
    ],
    checks: [
      '전구 규격: 일반 E26이 아닌 작은 E14 소켓이므로 이케아 LED E14 오팔(불투명) 전구 2700K 전구색을 함께 구매해야 빛이 균일하게 퍼짐',
      '배치 안전: 윗면이 뚫린 사각 유리 통 구조이므로 먼지 쌓임을 가볍게 털어주되, 잠결에 팔이 닿지 않는 협탁 안쪽이나 선반 위에 배치 권장'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['ikea-lampan-lamp', 'ikea-fado', 'smart-bulb-wifi'],
    goodLine: '10×10cm 작은 바닥 면적에 반투명 유리가 눈부심 없이 은은한 빛을 채워주는 사각 무드등',
    checkLine: '전체 유리 낙하 파손 위험, E14 불투명 전구 별도 구매 필수 및 자체 밝기 조절 불가 체크',
    altName: '이케아 그뢰노 GRÖNÖ + E14 오팔 전구 (깨질 걱정 없는 휴대용이면 렉슨 미나·스노우맨8)',
    altSearchKeyword: '이케아 그뢰노 GRONO 탁상스탠드 E14',
    reviewPulse: {
      market: '이케아 · 오늘의집 · 쿠팡',
      ratingSummary: '유리 특유의 은은한 무드·작은 크기 호평 vs 유리 파손 우려·E14 전구 별매 번거로움 지적 공존',
      praised: '람판보다 유리라 고급스럽고 불 켰을 때 빛 번짐이 부드러움, 좁은 선반에 딱 맞음',
      repeatedComplaint: '유리라 떨어뜨려 깨뜨림, 전구 미포함이라 E26 사놨다가 못 낌, 윗구멍으로 먼지 들어감',
      trapNote: '전구가 들어있지 않으며 흔한 E26이 아닌 E14 소켓을 쓰므로, 밝기·색감 조절까지 원한다면 E14 규격 스마트 전구를 함께 조합하는 것이 편리합니다'
    },
    deepSpecs: [
      { k: '크기 · 코드', v: '가로 10 × 세로 10 × 높이 22cm · 전선 약 1.5~1.8m (중간 스위치)' },
      { k: '소켓 · 전구', v: 'E14 소켓 (전구 별매 · E14 오팔 불투명 LED 전구 권장)' },
      { k: '소재 · 주의', v: '반투명 유리 몸체 · 윗면 개방형 구조 (낙하 파손·고정 위치 주의)' }
    ],
    tierLadder: { budget: '이케아 그뢰노 GRÖNÖ + E14 전구 (1만 원대 고정형)', reference: '이케아 바름블릭스트 / 스노우맨8 (디밍·충전 포터블 무드등)' }
  },
  {
    id: 'ikea-marius-stool',
    brand: 'IKEA',
    name: '이케아(IKEA) 마리우스(MARIUS) 적층 스툴 (높이 45cm)',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '5천~7천 원대 (공식몰 기준 초저가)',
    chips: ['1만 원 미만 포개어 보관', '100kg 정하중·보조의자', '발판 사용 금지·나사 재조임'],
    oneLiner: '5천~7천 원대 가격에 쓰지 않을 때 위로 포개어 쌓아둘 수 있는 대표적인 원룸 보조 의자지만, 절대 밟고 올라가는 발판으로 쓰면 안 되며 사용 중 나사 풀림과 딱딱한 착좌감을 감안해야 합니다.',
    specs: { dust: 1, deposit: 2, trouble: 3 },
    pros: [
      '가벼운 스틸 다리와 폴리프로필렌 좌판 조합으로 한 손 이동이 쉽고 여러 개를 위로 포개어(스태킹) 좁은 원룸 구석에 보관할 수 있음',
      '좌판 높이 45cm로 일반 식탁·화장대·현관 보조 의자나 간이 협탁 대용으로 1만 원 미만 비용 대비 활용도가 높음'
    ],
    cautions: [
      '최대 정하중 100kg은 앉는 용도 기준이며, 다리가 얇고 가벼워 높은 선반을 꺼내려고 위에 서면 다리가 벌어지거나 미끄러져 넘어질 위험이 큼',
      '오래 사용하다 보면 다리 교차 부위와 좌판 고정 나사가 풀려 삐걱거리거나 수평이 어긋나고, 지름 32cm 단단한 플라스틱 좌판이라 장시간 작업용 의자로는 불편함'
    ],
    checks: [
      '조립·수평 팁: 다리 프레임을 대각선 방향으로 번갈아 조여야 4발 수평이 맞고, 원룸 장판·마루 찍힘 방지를 위해 다리 끝 바닥 패드 부착 권장',
      '용도 제한: 발판(스텝스툴) 대용 절대 금지(발판이 필요하면 베크벰 스텝스툴 선택) 및 반기마다 하단 볼트·나사 조임 상태 점검'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ikea-kyrre-stool', 'ikea-bekvam-stepstool', 'ikea-melltorp-table'],
    goodLine: '5~7천 원대로 식탁·현관·손님용으로 두기 좋고 안 쓸 땐 포개어 보관하는 초경량 스툴',
    checkLine: '밟고 올라서는 발판 사용 절대 금지, 사용 중 나사 풀림 주기적 재조임 및 바닥 찍힘 패드 필수',
    altName: '이케아 마리우스 (발판 겸용·원목 내구성을 원하면 이케아 베크벰 스텝스툴)',
    altSearchKeyword: '이케아 마리우스 스툴 45cm',
    reviewPulse: {
      market: '이케아 · 쿠팡 · 오늘의집',
      ratingSummary: '5천~7천 원대 초가성비·포개기 보관 호평 vs 얇은 다리 흔들림·나사 풀림·장시간 불편 지적 공존',
      praised: '가격 부담 제로, 현관 신발 의자나 손님 왔을 때 꺼내기 좋고 겹쳐 보관해 자리 안 차지함',
      repeatedComplaint: '오래 쓰면 나사 풀려 덜그럭거림, 밟고 올라섰다가 다리 휨 위험, 좌판 딱딱해 오래 못 앉음',
      trapNote: '이케아 스텝스툴(베크벰)과 헷갈려 밟고 올라서는 경우가 많은데, 마리우스는 가벼운 스틸 파이프 보조 의자이므로 절대 디딤판으로 쓰면 안 됩니다'
    },
    deepSpecs: [
      { k: '규격 · 하중', v: '좌판 지름 32cm · 전체 폭 40cm · 높이 45cm · 최대 착석 하중 100kg' },
      { k: '소재 · 보관', v: '폴리프로필렌 플라스틱 좌석 + 분체도장 스틸 다리 · 상하 포개기(스태킹) 지원' },
      { k: '조립 · 주의', v: '플랫팩 직접 조립(약 5~10분, 대각선 균등 체결) · 디딤 발판 사용 금지' }
    ],
    tierLadder: { budget: '이케아 마리우스 MARIUS (5~7천 원대 초경량 보조 의자)', reference: '이케아 베크벰 BEKVÄM (원목 100kg 디딤 발판 겸용) / 퀴레 스툴' }
  },
  {
    id: 'ergotron-lx-pro-arm',
    brand: 'Ergotron',
    name: '어고트론(Ergotron) LX Pro 싱글 모니터암',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '35~38만 원대',
    chips: ['1.8~10kg 경량~울트라와이드', '하향 15도 틸트·회전 스톱', '10년 공식 보증·높은 가격'],
    oneLiner: '기존 LX의 10년 기계식 스프링 내구성은 유지하면서 벽 충돌을 막는 회전 제한 스톱과 하향 15도 틸트, 경량 1.8kg 모니터 지원까지 더한 개량형 싱글 모니터암입니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '하중 하한이 1.8kg(최대 10kg)으로 낮아져 가벼운 사무용·포터블 모니터도 위로 뜨지 않고 안정적으로 고정되며, 하향 틸트가 15도까지 넓어져 상하 듀얼 배치에 유리함',
      '베이스 회전 제한 스톱 기능으로 뒤쪽 벽이나 창문 충돌을 막아주고, 모니터 뒤에 VESA 판을 먼저 끼워 거는 방식이라 혼자 설치하기 수월함'
    ],
    pairTips: [
      '굵은 모니터 전원선과 디스플레이 케이블 여러 가닥을 한 번에 숨기기엔 암 내부 케이블 커버 공간이 넉넉하지 않으므로 얇은 케이블 타이 정리를 병행하면 깔끔함',
      '30만 원대 중후반 가격이 부담스럽거나 이미 구형 LX를 만족하며 사용 중이라면 기존 LX 모델과 가격 차이를 비교해 선택하는 편이 합리적임'
    ],
    checks: [
      '설치 조건 확인: 클램프 압력이 강하므로 속이 빈 벌집 구조 대신 10~60mm 두께의 단단한 책상 판재에 고정해야 함',
      '모니터 규격: 스탠드를 제외한 모니터 본체 무게(1.8~10kg)와 VESA 75×75 또는 100×100mm 지원 여부 및 후면 깊이 확인'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ergotron-lx-arm', 'desker-motion-desk', 'benq-screenbar-halo'],
    goodLine: '1.8kg 가벼운 모니터부터 34인치까지 처짐 없이 잡아주고 벽 충돌 방지 스톱을 더한 10년 보증 모니터암',
    checkLine: '30만 원대 후반의 높은 가격대와 두꺼운 다중 케이블 수납 시 커버 공간이 빠듯한 점 체크',
    altName: '어고트론 LX Pro (가성비 우선 시 오리지널 어고트론 LX 또는 카멜·루나랩 비교)',
    altSearchKeyword: '어고트론 LX Pro 모니터암',
    creatorPick: { source: '해외 테크 매체 · 데스크셋업 리뷰어 비교 검증', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '쿠팡 · 다나와 · 해외 테크 리뷰',
      ratingSummary: '부드러운 장력·회전 제한 스톱·향상된 하향 틸트 호평 vs 높은 가격·케이블 정리 공간 아쉬움 공존',
      praised: '기존 LX보다 설치 쉽고 가벼운 모니터도 잘 버팀, 벽 부딪힘 방지 스톱 실용적',
      repeatedComplaint: '보급형 암 대비 비싼 가격 진입장벽, 굵은 선 여러 개 넣을 때 케이블 커버가 빠듯함',
      trapNote: '1.8kg 미만 초경량 모니터는 장력이 남을 수 있고, 후면이 두꺼운 모니터는 틸트 각도가 줄어들 수 있으므로 스탠드 제외 무게를 먼저 확인해야 합니다'
    },
    deepSpecs: [
      { k: '하중 · 크기', v: '1.8 ~ 10kg · 최대 34인치 · VESA 75×75 / 100×100mm' },
      { k: '조절 범위', v: '높이 33cm · 상향 70도 / 하향 15도 틸트 · 회전 제한 스톱 내장' },
      { k: '방식 · 보증', v: 'CF 기계식 스프링 · 클램프/그로멧 지원 · 공식 10년 보증' }
    ],
    tierLadder: { budget: '어고트론 오리지널 LX (20만 원대 후반 실속 표준)', reference: '어고트론 LX Pro (1.8kg 저하중·하향 15도·회전 스톱 개선)' }
  },
  {
    id: 'dr-beckmann-color-catcher',
    brand: 'Dr. Beckmann',
    name: '닥터베크만(Dr. Beckmann) 컬러&더트 콜렉터 이염방지시트',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '5천~1만 원대 (40매 단품 기준 약 5~7천 원대)',
    chips: ['흰옷·색깔옷 혼합 세탁', '빠진 염료 눈으로 확인', '생지 청바지·첫 세탁 분리 필수'],
    oneLiner: '세탁량이 적은 1인 가구에서 흰옷과 유색 옷을 한 번에 돌려도 물 빠짐 염료를 시트가 먼저 흡수해 이염을 줄여주지만, 물 빠짐이 심한 새 청바지·원색 의류까지 한 장으로 완벽히 막아주지는 못합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '세탁 시 빠지는 염료와 부유 불순물을 시트가 흡착해 빨래를 색깔별로 여러 번 나눠 돌릴 필요 없이 세탁 시간과 물·전기 요금을 아껴줌',
      '세탁기 드럼에 빨래와 함께 1장만 넣으면 되고, 세탁 후 변색된 시트를 보고 물 빠짐 정도를 바로 확인할 수 있어 편리함'
    ],
    pairTips: [
      '세탁량이 적거나 연한 파스텔·흰옷 위주면 1장, 진한 색 의류가 섞일 땐 2~3장으로 넉넉히 넣어야 흡착 한계를 넘기지 않음',
      '소형 세탁기에서는 회전 중 시트가 옷 소매나 주머니 사이에 뭉칠 수 있으므로 세탁물 중간쯤 펼쳐 넣는 편이 고르게 작동함'
    ],
    checks: [
      '단독 세탁 대상: 새로 산 생지 청바지나 강렬한 빨강·검정 면 의류는 첫 1~2회 반드시 단독 세탁해야 참사를 피함',
      '1회용 준수: 이미 염료를 머금은 시트를 재사용하면 오히려 다른 옷에 색이 묻어나므로 한 번 쓰고 즉시 폐기'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['fiji-power-sheet', 'downy-indoor-dry-softener', 'aekyung-spark-drum'],
    goodLine: '빨래를 매번 색깔별로 나누기 힘든 1인 가구에서 혼합 세탁 이염 걱정과 수도·전기 소모를 줄여주는 흡착 시트',
    checkLine: '매 세탁마다 드는 소모품 비용과 물 빠짐 심한 새 청바지·원색 의류의 첫 1~2회 단독 세탁 필요 체크',
    altName: '닥터베크만 컬러&더트 콜렉터 40매 (20매 소포장보다 40매·다중 묶음이 매당 단가 유리)',
    altSearchKeyword: '닥터베크만 이염방지시트 40매',
    reviewPulse: {
      market: '쿠팡 · 마켓컬리 · SSG',
      ratingSummary: '혼합 세탁 편의성·눈에 보이는 이염 흡착 효과 극찬 vs 소모품 비용·극심한 물빠짐 한계 지적',
      praised: '흰옷이랑 청바지·색깔옷 같이 돌려도 안심됨, 빨래 횟수가 절반으로 줄어 시간 절약',
      repeatedComplaint: '물 빠짐 아주 심한 새 옷까지 100% 막지는 못함, 세탁 후 옷 사이에 뭉쳐 나옴, 매번 쓰는 고정비',
      trapNote: '이염방지시트는 물에 풀린 염료를 잡아주는 보조 시트이므로 새 인디고 청바지처럼 염료가 쏟아지는 의류는 반드시 첫 세탁을 분리해야 합니다'
    },
    deepSpecs: [
      { k: '용도 · 규격', v: '이염·재오염 방지 세탁 시트 · 20매 / 40매 / 50매 박스' },
      { k: '권장 투입량', v: '일반·연한 색 혼합 1매 · 진한 색·다량 세탁 시 2~3매' },
      { k: '사용 제한', v: '1회용(재사용 금지) · 고가 특수 소재 및 첫 세탁 진한 의류 분리 권장' }
    ],
    tierLadder: { budget: '닥터베크만 40매 단품 (매당 단가 실속형)', reference: '다중 묶음 대용량(80~150매) + 첫 세탁용 색깔 분리망 조합' }
  },
  {
    id: 'vussen-28-whitening-paste',
    brand: 'Vussen',
    name: '뷰센(Vussen) 28 어드밴스드 치아미백제 치약 (80g · 105g)',
    category: '구강·욕실케어',
    verdict: 'WARN',
    priceTier: '7천~1만 원대 (단품 80g 기준)',
    chips: ['과산화수소 2.8% 미백 기능성', '커피·차 착색 톤 유지', '무불소·치아 시림 주의'],
    oneLiner: '과산화수소 2.8%가 들어 있어 커피·차로 인한 생활 착색 관리에 도움을 주는 기능성 미백 치약이지만, 충치 예방용 불소가 빠진 무불소 제품이고 치아가 약하면 시릴 수 있습니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '일반 연마제만 넣은 치약과 달리 식약처 미백 기능성 유효성분인 과산화수소(2.8%)와 콜로이드성이산화규소가 들어 있어 꾸준한 착색 관리에 유리함',
      '치과 전문 미백 장치나 패치를 붙이는 번거로움 없이 평소 양치 루틴만으로 커피·와인·차 착색 누적 속도를 늦출 수 있음'
    ],
    cautions: [
      '뷰센 28 어드밴스드는 충치 예방 핵심 성분인 불소가 전혀 들어 있지 않은 무불소 치약이므로 이 제품만 단독으로 계속 쓰기엔 충치 방어가 부족함',
      '과산화수소 2.8% 함량 특성상 잇몸이 내려앉았거나 평소 이가 시린 사람은 양치 중 찌릿함이나 잇몸 자극이 생길 수 있음'
    ],
    checks: [
      '불소 치약 병행: 낮이나 식후엔 뷰센 28로 착색을 관리하고, 잠자기 전 양치에는 불소가 포함된 일반 치약(예: 센소다인·고불소 치약)을 번갈아 쓸 것',
      '자극 조절: 최소 4주 이상 꾸준히 써야 점진적 변화를 기대할 수 있으며, 이 시림이 느껴지면 매일 쓰지 말고 주 2~3회로 횟수를 줄이거나 낮은 단계(7·15)로 조절'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['sensodyne-multicare', 'therabreath-oral-rinse', 'philips-sonicare-3100'],
    goodLine: '과산화수소 2.8% 기능성 성분으로 커피·차 착색 누적 관리에 도움을 주는 홈케어 미백 치약',
    checkLine: '불소가 없는 무불소 치약(충치 예방 치약 병행 필수) 및 민감 치아 시림·단기 극적 미백 한계 체크',
    altName: '뷰센 28 80g (치아 시림이 잦으면 뷰센 7·15 단계 또는 저녁용 불소 치약 병행)',
    altSearchKeyword: '뷰센 28 치아미백제 치약',
    creatorPick: { source: '치과의사 유튜브 채널 성분 분석 다수 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '올리브영 · 마켓컬리 · 글로우픽',
      ratingSummary: '생활 착색 예방·깔끔한 플로랄민트 사용감 호평 vs 치아 시림·무불소·단기간 극적 미백 한계 지적 공존',
      praised: '아메리카노 매일 마셔도 누래지는 속도가 덜함, 패치 붙이기 귀찮을 때 간편하게 관리 가능',
      repeatedComplaint: '오래 닦으면 이가 시리거나 잇몸이 따가움, 치과 시술처럼 드라마틱하게 하얘지진 않음, 무불소라 일반 치약과 번갈아 써야 함',
      trapNote: '뷰센 28은 미백 전용 무불소 의약외품이므로 충치 예방을 위해 잠자기 전에는 반드시 불소 함유 치약과 교차 사용해야 합니다'
    },
    deepSpecs: [
      { k: '유효 성분', v: '과산화수소 2.8%(과산화수소수 35% 기준) · 콜로이드성이산화규소' },
      { k: '불소 · 용량', v: '무불소 · 80g 기본 단품 / 105g 기획 대용량 · 플로랄민트향' },
      { k: '권장 루틴', v: '4주 이상 꾸준한 사용 · 시림 발생 시 주 2~3회 간격 조절 · 불소 치약 병행' }
    ],
    tierLadder: { budget: '뷰센 7 · 15 (낮은 함량 데일리 적응용)', reference: '뷰센 28 (2.8% 착색 관리) + 취침 전 불소 치약 병행' }
  },
  {
    id: 'minix-the-flender-pro',
    brand: 'MINIX',
    name: '미닉스(MINIX) 더 플렌더 PRO 음식물처리기 (MNFD-120G)',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '30만 원대 후반~40만 원대 초반',
    chips: ['폭 19.5cm 슬림·무설치', '무게 감지 오토케어', '4~6시간 처리·필터 유지비'],
    oneLiner: '싱크대 배관 공사 없이 전원만 꽂아 1~2인 가구 음식물 쓰레기 부피를 최대 93%까지 말려 줄여주지만, 처리에 4~6시간이 걸리고 3~4개월마다 탈취 필터 교체비와 내솥 세척이 필요합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '가로 19.5cm 슬림 폭과 스탠드형 무설치 방식이라 주방 자리가 좁은 전세·월세 원룸에도 바로 두고 쓸 수 있음',
      '음식물 무게를 감지해 자동 보관·건조·분쇄·절전까지 처리하는 오토모드와 최대 93% 부피 감량 덕분에 음식물 쓰레기 냄새와 벌레 스트레스를 크게 줄여줌'
    ],
    cautions: [
      '싱크대 하수 배출형이 아닌 열풍 건조·분쇄 방식이라 1회 처리에 약 4~6시간이 걸리고, 뼈·조개껍데기·과일 씨앗이나 끈적한 떡·밥 다량 투입 시 고장 및 내솥 눌어붙음이 발생함',
      '3중 활성탄 탈취 필터를 약 3~4개월 주기로 교체(개당 약 2만 원대)해야 냄새 차단이 유지되며, 건조 후 내솥 안쪽을 주기적으로 닦아줘야 함'
    ],
    checks: [
      '투입 금지 품목: 닭뼈·돼지뼈·딱딱한 껍데기와 질긴 섬유질·끈적한 전분류는 칼날 손상과 바닥 눌어붙음 원인이 되므로 소량 분할·제외 후 투입',
      '배치·소음 관리: 폭 19.5×높이 34.1×깊이 42.2cm 크기와 상부 열림 여유 공간 확보 및 분쇄 단계에서 간헐적인 갈리는 소리 발생 여부 확인'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['minix-dishwasher-3p', 'door-hook-foodbin', 'briosin-kitchen-cleaner'],
    goodLine: '배관 공사 없이 좁은 주방에 두고 음식물 쓰레기 부피와 냄새·초파리 스트레스를 확 줄여주는 슬림 건조분쇄기',
    checkLine: '1회 4~6시간 소요·뼈와 끈적한 음식물 투입 제한, 3~4개월 탈취 필터 교체비 및 내솥 세척 체크',
    altName: '미닉스 더 플렌더 PRO 2.6L (예산 절감 시 도어형 밀폐 음식물통이나 냉동 보관 방식 비교)',
    altSearchKeyword: '미닉스 더 플렌더 PRO MNFD-120G',
    reviewPulse: {
      market: '쿠팡 · 오늘의집 · 노써치',
      ratingSummary: '슬림한 폭·자동 보관 처리·초파리 해방 극찬 vs 4~6시간 처리·눌어붙음 세척·필터 유지비 지적 공존',
      praised: '폭이 좁아 원룸 주방에 쏙 들어감, 자동 모드라 버리기 편하고 여름철 냄새가 사라짐',
      repeatedComplaint: '밥·면 많이 넣으면 바닥에 눌어붙어 닦기 번거로움, 분쇄 시 가끔 드르륵 소리 남, 활성탄 필터 정기 지출',
      trapNote: '설거지 직후 물기 많은 음식물은 물기를 털고 넣고, 밥이나 양념 많은 음식은 다른 채소 껍질과 섞어 넣어야 내솥 눌어붙음을 줄일 수 있습니다'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '폭 195 × 높이 341 × 깊이 422mm · 약 9kg · 건조통 2.6L(권장 2L / 1kg)' },
      { k: '방식 · 전력', v: '130℃ 고온 열풍 건조·분쇄 · 정격 소비전력 500W · 1회 약 4~6시간' },
      { k: '탈취 · 편의', v: '3중 활성탄 하드 필터(3~4개월 교체 권장) · 무게감지 오토모드 · 사일런트 모드' }
    ],
    tierLadder: { budget: '도어형 밀폐 음식물통 + 냉동 보관 (초기 비용 1~2만 원대)', reference: '미닉스 더 플렌더 PRO (자동 보관·건조분쇄 1~2인 가구용)' }
  },
  {
    id: 'ikea-mittzon-motion-desk',
    brand: 'IKEA',
    name: '이케아(IKEA) 미트손(MITTZON) 전동 모션데스크 (120·140cm)',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '41~48만 원대 (120×60 약 41.9만 / 140×80 약 47.9만 원)',
    chips: ['62~126cm 넓은 높이 조절', '듀얼모터 80kg·메모리 지원', '무거운 조립·최고높이 흔들림'],
    oneLiner: '한국소비자원(2026.12) 비교시험에서 가장 넓은 높이 조절 폭(62~126cm)과 빠른 구동 속도(38mm/s), 1만 회 내구성을 인정받은 듀얼모터 책상이지만, 직접 조립 무게가 상당하고 최고 높이에서는 미세 흔들림이 있습니다.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '한국소비자원 시험 기준 조절 범위 64cm(62~126cm)와 초당 38mm 속도로 좌식부터 장신 스탠딩까지 대응력이 뛰어나며, 높이 메모리 2개·충돌 방지·펠트 배선트레이를 기본 제공함',
      '듀얼모터 80kg 하중 지지와 10년 품질보증 덕분에 다중 모니터 환경에서도 안정적인 내구성을 갖춤'
    ],
    pairTips: [
      '부품 총중량이 무겁고 상판·듀얼모터 프레임 조립 난이도가 있으므로 혼자 작업하기 벅차다면 이케아 공식 조립 서비스를 함께 신청하는 편이 안전함',
      '작동 소음은 평균 56dB 수준(제습기 강풍 정도)이라 낮 시간대 사용엔 무난하지만 심야 원룸에서는 높이 이동 횟수를 줄이는 편이 조용함'
    ],
    checks: [
      '원룸 폭 실측: 120×60cm와 140×80cm 규격 차이가 크므로 의자 뒤로 뺄 공간과 모니터 시청 거리(깊이 60 vs 80cm) 먼저 확인',
      '상판 마감 선택: 기본 멜라민 포일/아크릴 페인트 상판과 자작·호두나무 무늬목 상판에 따라 촉감과 가격이 달라짐'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['desker-motion-desk', 'lunarlab-motion-desk', 'ergotron-lx-arm'],
    goodLine: '62~126cm 넓은 높이 폭과 빠른 듀얼모터·배선트레이·10년 보증까지 갖춘 균형 잡힌 전동 모션데스크',
    checkLine: '무거운 셀프 조립 부담(조립 서비스 권장), 최고 스탠딩 높이 시 미세 흔들림 및 56dB 구동음 체크',
    altName: '이케아 미트손 120×60 / 140×80 (방문 기사 시공·조용한 구동을 원하면 데스커 모션데스크 비교)',
    altSearchKeyword: '이케아 미트손 모션데스크',
    reviewPulse: {
      market: '이케아 코리아 · 한국소비자원 비교시험 · 다나와',
      ratingSummary: '넓은 높이 조절·빠른 속도·배선트레이 구성 호평 vs 무거운 조립 난이도·최고 높이 미세 흔들림 지적 공존',
      praised: '내렸을 때 낮고 올렸을 때 충분히 높아 키 작은 사람부터 큰 사람까지 다 맞음, 펠트 선반 깔끔함',
      repeatedComplaint: '포장이 매우 무겁고 조립 시간이 오래 걸림, 끝까지 올렸을 때 손대면 살짝 흔들림',
      trapNote: '한국소비자원 시험에서 내구성(1만 회)과 속도·조절 폭은 최상위권을 기록했으나, 배송·조립을 직접 해야 하는 만큼 2인 조립 또는 설치 서비스 비용을 함께 계산해야 합니다'
    },
    deepSpecs: [
      { k: '높이 · 속도', v: '62 ~ 126cm (조절 폭 64cm) · 초당 약 38mm · 소음 약 56dB' },
      { k: '하중 · 모터', v: '듀얼 모터 · 최대 하중 80kg · 메모리 2개 · 충돌 방지 센서' },
      { k: '구성 · 보증', v: '펠트 배선트레이·양쪽 가방 후크 기본 포함 · 10년 품질보증' }
    ],
    tierLadder: { budget: '루나랩 싱글/보급형 모션데스크 (30만 원대)', reference: '이케아 미트손 MITTZON (40만 원대) / 데스커 모션데스크 알파 (기사 시공)' }
  },
  {
    id: 'ikea-tisken-suction-shelf',
    brand: 'IKEA',
    name: '이케아(IKEA) 티스켄(TISKEN) 흡착식 욕실 선반 · 코너선반',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '7천~1만 원대 (코너선반 기준 약 7~8천 원대)',
    chips: ['7~8천 원 무타공 설치', '물빠짐 구멍·재부착 가능', '무광·요철 타일 탈락·3kg 제한'],
    oneLiner: '벽에 구멍을 뚫지 않고 매끈한 유광 타일이나 거울에 7~8천 원대로 달아 물빠짐까지 챙길 수 있는 가성비 욕실 선반이지만, 무광·요철 타일에는 붙지 않고 최대 하중 3kg을 넘기거나 유분기가 남으면 예고 없이 떨어집니다.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '전세·월세 욕실 타일에 타공 없이 밀어 눌러 고정하고, 떼어낼 때도 플라스틱 카드를 밀어 넣어 공기를 빼면 흔적 없이 재사용할 수 있음',
      '바닥에 물빠짐 구멍이 나 있어 비누 찌꺼기와 물 고임을 줄여주며 1만 원 미만 가격으로 여러 개를 맞춰 달기 부담 없음'
    ],
    cautions: [
      '유리·거울·줄눈이 지나가지 않는 매끈한 유광 타일에만 진공 밀착되므로, 요철이 있거나 거친 무광 포세린 타일·페인트 벽면에서는 금세 떨어짐',
      '최대 하중이 3kg이라 1L 대용량 샴푸·바디워시를 여러 개 올리거나 펌프를 위에서 세게 누르면 하중을 버티지 못하고 새벽에 쿵 하고 추락할 수 있음'
    ],
    checks: [
      '부착 3단계 필수: 타일 유분기와 비눗물을 알코올 솜·마른 수건으로 완전히 닦아 말린 뒤 흡착판만 먼저 붙이고, 최소 반나절(4~12시간) 지나 선반을 걸어야 밀착력이 올라감',
      '하중·위치 확인: 타일 줄눈(메지) 선을 피해서 붙이고, 대용량 펌프 용기는 바닥에 두거나 3kg 이내 소용량 위주로만 올려둘 것'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['suction-corner-rack', 'ss304-tension-bath-rod', 'ikea-vesken-shelf'],
    goodLine: '7~8천 원대 비용으로 매끈한 유광 타일에 타공 없이 달고 물빠짐까지 해결하는 가성비 욕실 흡착 선반',
    checkLine: '무광·요철 타일·줄눈 위 부착 불가, 최대 3kg 하중 제한(펌프 세게 누름 주의) 및 유분 제거 후 반나절 대기 체크',
    altName: '이케아 티스켄 TISKEN (무광 타일이거나 무거운 샴푸통이 많다면 스테인리스 압축봉·코너 선반 권장)',
    altSearchKeyword: '이케아 티스켄 흡착 욕실선반',
    reviewPulse: {
      market: '이케아 코리아 · 쿠팡 · 오늘의집',
      ratingSummary: '유광 타일 완벽 밀착·가성비 극찬 vs 무광 타일 탈락·장기 사용 시 갑작스러운 낙하 불만 공존',
      praised: '설명서대로 닦고 말려 붙이니 몇 년째 안 떨어짐, 이사 갈 때 떼어가기 좋고 물 잘 빠짐',
      repeatedComplaint: '무광 타일에 붙였더니 바로 떨어짐, 대용량 샴푸 올리고 펌프 누르다 밤에 쿵 떨어져 놀람',
      trapNote: '타일 표면에 아주 미세한 엠보싱만 있어도 진공이 풀리므로, 먼저 욕실 타일이 매끈한 유광인지 확인하고 부착 후 선반 없이 반나절 이상 기다려야 합니다'
    },
    deepSpecs: [
      { k: '하중 · 소재', v: '최대 하중 3kg · 재생 플라스틱 프레임 + 전용 고무 흡착판' },
      { k: '부착 조건', v: '유리·거울·매끈한 유광 타일 전용 (무광·요철 타일 및 줄눈 위 불가)' },
      { k: '관리 · 분리', v: '미지근한 물 세척 후 재부착 가능 · 얇은 카드로 공기 빼며 분리' }
    ],
    tierLadder: { budget: '이케아 티스켄 TISKEN (7~8천 원대 유광 타일용)', reference: '스테인리스 304 천장·바닥 압축봉 코너 선반 (타일 재질 무관 고하중)' }
  },
  {
    id: 'keychron-b6-pro',
    brand: 'Keychron',
    name: '키크론(Keychron) B6 Pro 초슬림 풀배열 무선 키보드',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '5만~6만 원대',
    chips: ['100% 풀배열·숫자패드', '블루투스 3대+2.4GHz+유선', '높이조절 다리·백라이트 없음'],
    oneLiner: '5~6만 원대 가격에 숫자 패드까지 포함한 100% 풀배열과 맥·윈도우 전환, 800mAh 대용량 배터리, 전용 실리콘 키스킨까지 챙긴 슬림 펜타그래프 키보드지만, 물리 높이 조절 다리와 백라이트가 없어 어두운 작업 환경에서는 가독성이 떨어집니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '블루투스 최대 3대, 2.4GHz 무선 리시버, 유선 연결을 모두 지원하며 물리 스위치로 맥과 윈도우 배열을 바로 바꿀 수 있어 다중 기기 작업에 편리함',
      '약 623g 얇은 본체에 800mAh 배터리를 넣어 충전 주기가 매우 길고, 전용 웹 런처로 키 매핑이 가능하며 실리콘 키스킨을 기본 제공함'
    ],
    pairTips: [
      '얇은 구조 특성상 강하게 타이핑할 때 미세한 통울림이 느껴질 수 있으므로, 기본 동봉된 실리콘 키스킨을 덮어 쓰면 소음과 울림이 한층 차분해짐',
      '숫자 패드가 꼭 필요하지 않고 더 작은 휴대용 배열을 원한다면 같은 B 시리즈의 콤팩트 모델이나 로지텍 K380s와 크기를 비교해 고르는 편이 좋음'
    ],
    checks: [
      '각도·조명 확인: 바닥 틸트 조절 다리와 LED 백라이트가 빠져 있으므로 평평한 각도와 어두운 조명 아래 시인성이 괜찮은지 먼저 확인할 것',
      '타건감 취향: 기계식 키보드나 고가 펜타그래프의 묵직한 반발력보다 노트북처럼 가볍고 조용한 키감을 선호하는 사람에게 알맞음'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['logitech-pebble-k380s', 'logitech-lift-vertical', 'benq-screenbar-halo'],
    goodLine: '5~6만 원대에 숫자패드 풀배열·4모드 멀티연결·긴 배터리까지 담은 조용한 슬림 무선 키보드',
    checkLine: '물리 높이 조절 다리 및 백라이트 부재, 강타 시 미세 통울림(동봉 키스킨으로 완화 가능) 체크',
    altName: '키크론 B6 Pro (백라이트·묵직한 키감이 필요하면 로지텍 MX Keys 시리즈 비교)',
    altSearchKeyword: '키크론 B6 Pro 무선 키보드',
    reviewPulse: {
      market: '키크론 코리아 · 다나와 · SSG',
      ratingSummary: '풀배열 가성비·멀티페어링·배터리 호평 vs 높이조절 불가·백라이트 부재·가벼운 타건감 지적 공존',
      praised: '숫자키 있는 얇은 무선 키보드 중 가성비 최고, 맥·윈도우 전환 편하고 충전 스트레스 없음',
      repeatedComplaint: '각도 높이는 다리가 없어 평평함, 불 끄고 쓰면 각인이 안 보임, 세게 치면 얇은 울림 느낌',
      trapNote: '키크론 B6 Pro는 슬림 저소음 펜타그래프 방식이라 기계식처럼 스위치를 바꾸거나 각도를 높일 수 없으므로, 기본 각도가 손목에 맞는지 확인해야 합니다'
    },
    deepSpecs: [
      { k: '배열 · 무게', v: '100% 풀배열(숫자 패드 포함) · 약 623g · 초슬림 펜타그래프 방식' },
      { k: '연결 · 전환', v: '블루투스(최대 3대) + 2.4GHz 동글 + 유선(USB-C) · macOS/Windows 지원' },
      { k: '전원 · 구성', v: '800mAh 내장 배터리 · 키크론 웹 런처 커스텀 · 실리콘 키스킨 기본 포함' }
    ],
    tierLadder: { budget: '키크론 B6 Pro (5~6만 원대 실속 풀배열)', reference: '로지텍 MX Keys S (백라이트·묵직한 타건감 중심)' }
  },
  {
    id: 'karcher-se3-compact-spot',
    brand: 'KARCHER',
    name: '카처(KÄRCHER) SE 3 컴팩트 패브릭 스팟클리너',
    category: '집청소·세탁',
    verdict: 'WARN',
    priceTier: '20만 원대 중후반~30만 원대',
    chips: ['세탁 불가 소파·매트리스 세척', '호스 자체 세척 시스템', '건식 청소 선행·모터 소음 주의'],
    oneLiner: '세탁기에 넣지 못하는 패브릭 소파나 매트리스·러그의 얼룩을 물·세제 분사 후 바로 흡입해 씻어내고 호스 자동 세척까지 돕지만, 사용 전 건식 청소와 심야 피하기(모터 소음), 전용 세제·오수통 관리가 따릅니다.',
    specs: { dust: 2, deposit: 1, trouble: 3 },
    pros: [
      '분사와 동시에 오염수를 강하게 빨아들이는 스프레이 추출 방식으로, 세탁이 어려운 패브릭 소파·매트리스·러그 얼룩과 생활 냄새를 부분 세척할 수 있음',
      '사용 후 호스와 내부 배관을 헹궈주는 자체 시스템 세척 기능을 갖춰 습식 청소기 특유의 쉰내와 위생 번거로움을 줄여주며 본체 수납이 깔끔함'
    ],
    cautions: [
      '먼지와 머리카락을 먼저 빨아들이는 일반 청소기가 아니므로, 건식 청소 없이 바로 물을 뿌리면 오염물이 뭉쳐 흡입구 막힘이나 악취가 생길 수 있음',
      '강력한 유선 흡입 모터 특성상 작동 소음이 커서 밤늦은 시간 사용이 어렵고, 얼룩 제거용 전용 세제 추가 비용과 사용 후 오수통 건조가 필수임'
    ],
    checks: [
      '사용 순서 준수: 반드시 일반 무선청소기나 돌돌이로 머리카락·큰 먼지를 먼저 제거한 뒤 스팟클리너로 얼룩 부분만 습식 추출할 것',
      '건조·보관 관리: 작업 직후 오수통을 비워 헹구고, 호스 자체 세척 기능 실행 후 그늘에서 완전히 말려 곰팡이 냄새를 막을 것'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['karcher-sc2-steam', 'washable-short-carpet', 'briosin-kitchen-cleaner'],
    goodLine: '빨 수 없는 패브릭 소파·매트리스 얼룩을 물 분사·즉시 흡입으로 씻고 호스 자동 세척까지 챙긴 스팟클리너',
    checkLine: '건식 먼지 제거 선행 필수, 높은 흡입 모터 소음(주간 사용 권장) 및 전용 세제·오수통 건조 관리 체크',
    altName: '카처 SE 3 컴팩트 (온수·스팀 옵션이나 직구 가성비 비교 시 비쎌 스팟클린 라인업 참고)',
    altSearchKeyword: '카처 SE 3 컴팩트 스팟클리너',
    reviewPulse: {
      market: '카처 공식몰 · 쿠팡 · 해외 리뷰',
      ratingSummary: '자체 호스 세척·깔끔한 보관·흡입력 호평 vs 모터 소음·전용 세제 수급·사전 먼지제거 번거로움 지적 공존',
      praised: '사용 후 호스 내부 헹굼 기능이 위생적임, 호스·노즐을 본체에 깔끔하게 정리할 수 있고 얼룩 잘 빠짐',
      repeatedComplaint: '낮에 써야 할 만큼 소음이 큼, 전용 세제나 액세서리 구비가 제한적임, 물 채우면 무게감 있음',
      trapNote: '습식 스팟클리너는 고체 먼지 흡입용이 아니므로 사용 전 건식 청소를 생략하면 패브릭 위 먼지가 젖어 진흙처럼 뭉칠 수 있습니다'
    },
    deepSpecs: [
      { k: '방식 · 기능', v: '스프레이 분사 + 오염수 즉시 흡입(유선) · 호스 내부 시스템 세척 지원' },
      { k: '적용 대상', v: '패브릭 소파 · 매트리스 · 러그 · 카펫 · 자동차 시트 국소 얼룩' },
      { k: '관리 · 주의', v: '사전 건식 먼지 제거 필수 · 사용 후 오수통 비움 및 완전 건조' }
    ],
    tierLadder: { budget: '비쎌 스팟클린 보급형 직구/특가 (10만 원대 후반)', reference: '카처 SE 3 컴팩트 (호스 자체 세척·컴팩트 본체 수납)' }
  },
  {
    id: 'sensodyne-sensitivity-gum',
    brand: 'GSK',
    name: '센소다인(Sensodyne) 센서티비티 앤 검케어 치약 (100g)',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '1만~1.2만 원대 (100g 단품 기준)',
    chips: ['시린이+잇몸 듀얼 케어', '플루오르화석·고불소 1426ppm', '일반 치약 대비 높은 단가'],
    oneLiner: '플루오르화석(Stannous Fluoride)과 1,426ppm 고불소를 함께 담아 시린이 보호와 잇몸 플라그 관리를 한 번에 해결하는 신형 기능성 치약이지만, 100g당 1만 원대 초중반의 높은 단가가 유지비 부담이 될 수 있습니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '기존 질산칼륨 중심 시린이 치약과 달리 플루오르화석 성분으로 노출된 상아세관 틈을 막아주면서 미세 거품이 잇몸 경계 플라그까지 함께 관리함',
      '불소 함량이 1,426ppm으로 높아 별도 충치 예방 치약을 번갈아 쓰지 않아도 하루 양치 루틴 하나로 시린이·잇몸·충치 관리를 동시에 챙길 수 있음'
    ],
    pairTips: [
      '가격 부담을 줄이려면 단품 1개 구매보다 올리브영·온라인몰 기획 2입 이상 묶음 할인 시 100g당 단가를 낮춰 쟁여두는 편이 실속 있음',
      '잇몸 출혈이 잦다면 힘줘서 닦기보다 큐라프록스 5460 같은 미세모 칫솔과 함께 잇몸 경계를 부드럽게 쓸어내듯 양치하면 시너지가 큼'
    ],
    checks: [
      '맛·질감 적응: 일반 민트 치약처럼 자극적으로 맵지 않고 기능성 치약 특유의 부드럽고 묵직한 거품 질감이 있어 취향을 먼저 확인하는 편이 좋음',
      '충치·시린이 구분: 시린이 증상이 없고 개운한 쿨링감만 원한다면 일반 고불소 치약이나 기존 센소다인 후레쉬 플러스가 더 경제적임'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['sensodyne-multicare', 'curaprox-5460-brush', 'therabreath-oral-rinse'],
    goodLine: '플루오르화석과 1,426ppm 고불소로 시린이 완화와 잇몸 관리를 한 번에 챙기는 듀얼 케어 치약',
    checkLine: '100g당 1만 원대 초중반의 높은 가격대와 기능성 치약 특유의 부드러운 거품·맛 호불호 체크',
    altName: '센소다인 센서티비티 앤 검케어 100g (시린이 위주 가성비면 기존 센소다인 멀티케어 엑스 비교)',
    altSearchKeyword: '센소다인 센서티비티 앤 검케어 100g',
    reviewPulse: {
      market: '올리브영 · 다나와 · 국내 공식 유통',
      ratingSummary: '시린이·잇몸 동시 관리 편의성과 높은 불소 함량 호평 vs 일반 치약 대비 비싼 단가 지적',
      praised: '시린 것과 잇몸 붓기가 같이 신경 쓰일 때 치약 하나로 해결됨, 거품이 부드럽고 자극이 덜함',
      repeatedComplaint: '100g 한 개에 1만 원 넘어 매일 쓰기 부담스러움, 화한 청량감 좋아하는 사람에겐 밋밋할 수 있음',
      trapNote: '일반 미백 치약이나 저불소 치약과 달리 불소 1,426ppm과 플루오르화석이 들어간 의약외품이므로 시린이·잇몸 복합 고민이 있는 성인에게 맞춰져 있습니다'
    },
    deepSpecs: [
      { k: '핵심 성분', v: '플루오르화석(Stannous Fluoride) · 마이크로폼 포뮬러' },
      { k: '불소 · 용량', v: '고불소 1,426ppm · 100g 단품 / 기획 멀티팩' },
      { k: '대상 · 효능', v: '민감성 치아 시림 완화 · 잇몸 플라그 제거 · 충치 예방' }
    ],
    tierLadder: { budget: '센소다인 멀티케어 엑스 / 후레쉬 플러스 (기본 시린이 케어)', reference: '센소다인 센서티비티 앤 검케어 (시린이+잇몸 듀얼+고불소)' }
  },
  {
    id: 'xiaomi-smart-air-6',
    brand: 'XIAOMI',
    name: '샤오미(XIAOMI) 미지아 스마트 공기청정기 6 (50㎡ · 약 15평형)',
    category: '소형가전·주방',
    verdict: 'PASS',
    priceTier: '26만~27만 원대 (국내 정발 기준)',
    chips: ['15평형 443㎥/h · UVC 살균', 'PM1.0 극초미세먼지 5중 센서', '고풍량 소음·필터 유지비 체크'],
    oneLiner: '기존 4세대보다 확장된 약 15평형(50㎡) 커버리지에 PM1.0 극초미세먼지 감지와 UVC 살균, 샤오미 홈 앱 제어까지 넣은 신형 공기청정기지만, 자동·터보 고풍량 시 소음이 커지고 정기 필터 교체비가 듭니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '입자 CADR 443㎥/h·포름알데히드 CADR 218㎥/h 성능과 5중 복합 정화(프리·고성능·활성탄·UVC·음이온)를 갖춰 원룸부터 1.5룸·작은 거실까지 여유롭게 커버함',
      'PM1.0·PM2.5·PM10 및 온·습도까지 읽는 5중 센서와 전면 LCD 디스플레이, 저소음 약 26.6dB 야간 모드, 앱 원격 제어가 깔끔함'
    ],
    pairTips: [
      '외출 복귀나 요리 직후처럼 먼지 수치가 급격히 올라갈 때 앱 자동화나 터보로 빠르게 돌린 뒤 수면 시 저소음 모드로 전환하면 쾌적함',
      '샤오미 4세대·구형 필터와 호환 규격이 다를 수 있으므로 추가 필터 구매 시 반드시 미지아 스마트 공기청정기 6 전용 모델인지 확인해야 함'
    ],
    checks: [
      '평형 적합성: 50㎡(약 15평형) 단일 필터 모델이므로 더 넓은 거실 전체를 한 대로 돌리려면 듀얼 필터 구조인 6 플러스 모델과 비교할 것',
      '유지비 계획: 6~12개월 주기로 교체하는 복합 필터 가격과 전면 센서 먼지 청소를 함께 챙겨야 정화 효율이 유지됨'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['xiaomi-smart-air-4', 'carepod-stainless-humidifier', 'air-purifier-compact'],
    goodLine: 'PM1.0 극초미세먼지 센서와 UVC 살균·15평형 443㎥/h 정화력을 갖춘 깔끔한 화이트 스마트 공기청정기',
    checkLine: '고풍량 터보 운전 시 팬 소음 증가, 넓은 거실용 6 플러스 모델 구분 및 전용 필터 교체비 체크',
    altName: '샤오미 미지아 스마트 공기청정기 6 (1인 원룸 가성비 위주면 기존 4세대·컴팩트 라인과 가격 비교)',
    altSearchKeyword: '샤오미 미지아 스마트 공기청정기 6',
    reviewPulse: {
      market: '샤오미코리아 · 다나와 · 국내 전자제품몰',
      ratingSummary: '5중 센서·UVC 살균·깔끔한 화이트 타워 디자인 호평 vs 터보 소음·대형 거실 단독 커버 한계 지적',
      praised: '디자인 군더더기 없고 15평 원룸·오피스텔에 성능 충분, 앱 연동과 PM1.0 수치 확인 직관적',
      repeatedComplaint: '미세먼지 높아져 강풍 돌면 소음 커짐, 넓은 거실은 플러스 모델 필요, 필터 정기 구매 비용',
      trapNote: '샤오미 공기청정기 6 시리즈는 기본형(50㎡)과 듀얼 필터 플러스 모델로 나뉘므로, 원룸인지 투룸·거실인지 사용 면적을 먼저 맞춰 골라야 합니다'
    },
    deepSpecs: [
      { k: '면적 · 정화', v: '최대 약 50㎡(15평형) · 입자 CADR 443㎥/h · 포름알데히드 218㎥/h' },
      { k: '정화 · 센서', v: '5중 정화(프리·고성능·활성탄·UVC·음이온) · PM1.0/2.5/10 및 온·습도 5중 센서' },
      { k: '소음 · 편의', v: '저소음 모드 약 26.6dB · 전면 LCD · 샤오미 홈 앱 원격 제어' }
    ],
    tierLadder: { budget: '샤오미 스마트 공기청정기 4 라이트/컴팩트 (소형 원룸용)', reference: '샤오미 미지아 스마트 공기청정기 6 (15평형·PM1.0·UVC 살균)' }
  },
  {
    id: 'dodot-quattro-air-shelf',
    brand: 'DODOT',
    name: '두닷(DODOT) 콰트로 에어 쉘빙 시스템 선반장 (600·800mm)',
    category: '수납·행거',
    verdict: 'PASS',
    priceTier: '10만 원대 후반~30만 원대 (단수·구성별)',
    chips: ['샤트데코 LPM·ABS 엣지', '가로 바 소품 걸이 확장', '5단 무거운 2인 조립 권장'],
    oneLiner: '독일 샤트데코 LPM 상판과 ABS 엣지, 흔들림 적은 철제 프레임을 결합해 콰트로 에어 책상과 서재 톤을 맞춰 확장할 수 있는 모듈 선반장이지만, 5단 등 대형 모델은 부품이 무거워 2인 조립이나 유료 설치가 안전합니다.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '저가 PVC 시트지가 아닌 독일산 샤트데코 LPM 표면과 ABS 엣지 마감을 사용해 스크래치·수분에 강하고, 둥근 에어 프레임 디자인으로 방 안 분위기가 부드러움',
      '600·800mm 폭과 2~5단·연결형·데스크형까지 모듈 확장이 쉬우며 측면 가로 철제 기둥에 S자 고리나 행잉 소품을 걸어 입체 수납이 가능함'
    ],
    pairTips: [
      '오픈형 선반이라 2주 이상 방치하면 먼지가 보일 수 있으므로, 아래쪽 칸에는 무인양품 PP 파일박스나 불투명 수납함을 맞춰 넣으면 훨씬 단정해짐',
      '설치할 벽면의 걸레받이 두께와 콘센트 위치를 먼저 재고 하부 수평 조절발(글라이드)을 맞춰야 문 열림과 수직 수평이 깔끔히 잡힘'
    ],
    checks: [
      '조립 인력·비용: 철제 프레임과 두꺼운 목재 선반 무게가 상당하므로 5단 이상 높은 유닛을 직접 조립할 땐 반드시 2인이 함께 작업하거나 유료 설치를 고려할 것',
      '부품·배송 체크: 화물 배송 특성상 수령 직후 볼트·선반 개수를 먼저 확인하고, 지역별 추가 배송비 조건을 결제 전 점검할 것'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['dodot-quattro-air', 'muji-steel-unit-shelf', 'rareraw-system'],
    goodLine: '샤트데코 LPM·ABS 엣지 마감과 견고한 철제 프레임으로 책상과 톤을 맞춰 확장하는 모듈 선반장',
    checkLine: '부품 무게로 인한 5단 2인 조립(또는 유료 설치) 필요, 걸레받이·콘센트 실측 및 오픈형 먼지 관리 체크',
    altName: '두닷 콰트로 에어 쉘빙 600/800 (가성비 경량 철제 선반은 이케아 레르베리·스피드랙 비교)',
    altSearchKeyword: '두닷 콰트로 에어 쉘빙 시스템',
    reviewPulse: {
      market: '두닷 공식몰 · 29CM · 무신사',
      ratingSummary: '고급 마감재·흔들림 없는 내구성·모듈 확장성 호평 vs 높은 무게·조립 수고·가격대 지적 공존',
      praised: '콰트로 에어 책상이랑 두니 서재 인테리어 완성도가 올라감, 저가 선반처럼 흔들리지 않고 튼튼함',
      repeatedComplaint: '선반이 무거워 혼자 세우기 버거움, 볼트 조이는 시간 걸림, 화물 배송비 별도 부담',
      trapNote: '오픈 선반장이라 수납물 정리 없이 올리면 어수선해 보일 수 있고, 높은 단수는 안전을 위해 수평 조절발 세팅과 벽 밀착 배치가 중요합니다'
    },
    deepSpecs: [
      { k: '규격 · 구성', v: '가로 600 / 800mm · 2단·3단·5단 · 연결형/데스크형/서랍형 확장' },
      { k: '소재 · 마감', v: '독일 샤트데코 LPM 상판 + ABS 엣지 · 분체도장 라운드 스틸 프레임' },
      { k: '조립 · 관리', v: '셀프 볼트 조립(5단 2인 권장) 또는 유료 방문 설치 · 하부 수평 조절발' }
    ],
    tierLadder: { budget: '오픈 철제 4단 선반 / 스피드랙 (실속 수납)', reference: '두닷 콰트로 에어 쉘빙 (인테리어 마감·모듈 확장형)' }
  },
  {
    id: 'lumena-m3-portable-lamp',
    brand: 'LUMENA',
    name: '루메나(LUMENA) M3 멀티플 포터블 LED 무드등',
    category: '조명·거울',
    verdict: 'PASS',
    priceTier: '5만~6만 원대 (단품·기본 구성 기준)',
    chips: ['95g 초경량·최대 200시간', '쉐이드·삼각대 멀티 변형', '작은 부속 분실·단가 체크'],
    oneLiner: '95g 손바닥 크기 본체에 3,250mAh 배터리를 넣어 최소 밝기 최대 200시간·최대 300루멘을 내고 쉐이드와 삼각대로 협탁 무드등부터 걸이등까지 변신하지만, 미니 랜턴 치고 가격이 높고 작은 부속품을 잃어버리기 쉽습니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '기본 포함된 전용 쉐이드(갓)와 미니 삼각대, 스탠드 파이프 조합으로 전선 없는 협탁 단스탠드·책상 포인트등·걸이 조명까지 무타공으로 활용할 수 있음',
      'LG 3,250mAh 배터리 탑재로 한 번 충전하면 오랜 시간 무선 유지가 가능하며 IP67 방수·방진 등급이라 욕실 반신욕이나 베란다·캠핑 겸용으로도 든든함'
    ],
    pairTips: [
      '전선 콘센트가 부족한 원룸 침대 옆 협탁이나 선반 안쪽에 올려두고 쉐이드를 씌우면 눈부심 없이 아늑한 간접등 역할을 톡톡히 함',
      '풀세트나 추가 익스텐션 액세서리를 더하면 가격이 꽤 올라가므로 먼저 기본 구성품만으로 방 안 조도에 충분한지 확인하고 구입하는 편이 경제적임'
    ],
    checks: [
      '작은 부품 보관: 비너, 고무 캡, 삼각대, 쉐이드 등 액세서리가 작고 가벼워 이동하거나 분리 청소할 때 잃어버리지 않도록 전용 파우치에 모아둘 것',
      '광량 목적 구분: 방 전체를 환하게 비추는 주조명이 아니라 최대 300루멘의 국소 보조등·무드등이므로 공부·독서 메인 조명 대체용으로는 부족함'
    ],
    tones: ['white-minimal', 'oak-natural', 'walnut-vintage', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴', '감성 빈티지'],
    pairIds: ['lexon-mina-portable', 'snowman-mushroom-lamp', 'ikea-tokabo'],
    goodLine: '95g 초소형에 쉐이드·삼각대·IP67 방수까지 더해 선 없이 어디든 두는 고효율 무선 무드등',
    checkLine: '미니 조명 대비 높은 가격대, 작은 부속품 분실 주의 및 주조명 아닌 보조 무드등 광량(300lm) 체크',
    altName: '루메나 M3 (부속 결합 없이 통짜 미니 무드등을 원하면 렉슨 미나·스노우맨8 비교)',
    altSearchKeyword: '루메나 M3 멀티플 LED 랜턴',
    reviewPulse: {
      market: '다나와 · 네이버 브랜드스토어 · 아웃도어몰',
      ratingSummary: '압도적 배터리 시간·쉐이드 확장성·방수 내구성 극찬 vs 미니 사이즈 대비 가격·부품 분실 우려 지적',
      praised: '작은데 배터리 진짜 오래가고 쉐이드 씌우면 인테리어 단스탠드처럼 예쁨, 집이랑 캠핑 다 씀',
      repeatedComplaint: '본체 크기에 비해 가격이 비싼 편이고 추가 파츠 사면 더 비싸짐, 작은 부속 잃어버리기 쉬움',
      trapNote: '최대 300루멘 보조 조명 스펙이므로 책상 위 작업용 메인 스탠드보다 침대 옆 수면등·선반 포인트 조명 용도로 만족도가 높습니다'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '3.4 × 3.4 × 10.2cm · 약 95g · 최대 밝기 300루멘' },
      { k: '배터리 · 방수', v: '3,250mAh (최소 밝기 최대 200시간) · IP67 방수·방진' },
      { k: '구성 · 모드', v: '전용 쉐이드·미니 삼각대·스탠드 조합 · 집중광/확산광 모드' }
    ],
    tierLadder: { budget: '렉슨 미나 / 이케아 토카보 (1~3만 원대 단순 무드등)', reference: '루메나 M3 멀티플 LED (5~6만 원대 200시간·방수·삼각대 확장형)' }
  },
  {
    id: 'logitech-mx-master-4',
    brand: 'Logitech',
    name: '로지텍(Logitech) MX Master 4 무선 마우스',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '14만~17만 원대',
    chips: ['햅틱 피드백·액션 링', 'MagSpeed 고속 휠·무소음', '152g 무게·표면 촉감 체크'],
    oneLiner: '손끝 햅틱 피드백과 커서 위 단축키 오버레이인 액션 링을 더해 작업 속도를 끌어올린 신형 플래그십이지만, 152g의 묵직한 무게와 매끈해진 표면 촉감, 높은 출고가는 확인이 필요합니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '손목 피로를 줄이는 인체공학 그립과 저소음 클릭, 초당 최대 1,000줄 고속 스크롤(MagSpeed)에 햅틱 피드백과 액션 링이 더해져 편집·문서 작업 효율이 높음',
      '최대 8,000 DPI 유리면 트래킹과 3대 멀티 기기 전환, 완충 시 최대 70일 이상 버티는 긴 배터리 수명을 지원함'
    ],
    pairTips: [
      '액션 링과 햅틱 강도는 전용 소프트웨어(Logi Options+)에서 앱별로 맞출 수 있으며, 절전 해제 직후 연결이 끊긴다면 앱 최신 업데이트와 수신기 USB 포트 변경을 권장함',
      '152g으로 묵직해 가벼운 손놀림이 필요한 FPS 게임용보다 정밀 편집·사무 작업에 적합함'
    ],
    checks: [
      '무게·표면 촉감: 약 152g으로 전작(141g)보다 더 묵직하고 친환경 소재 적용으로 표면이 다소 매끄러워져 가벼운 마우스를 선호하면 손목 부담을 체감할 수 있음',
      '예산·연결 방식: 17만 원대 출고가 부담이 크므로 전작 MX Master 3S 할인가와 기능을 비교하고, 내장 블루투스 간섭이 잦은 환경에서는 동봉 Logi Bolt 수신기 사용이 안정적임'
    ],
    tones: ['steel-modern', 'white-minimal', 'walnut-vintage'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['keychron-k2-pro', 'caldigit-ts4-dock', 'logitech-mx-master-3s'],
    goodLine: '햅틱 피드백과 액션 링으로 작업 동선을 줄이고 저소음·고속 휠까지 갖춘 최신 플래그십 무선 마우스',
    checkLine: '152g의 묵직한 무게와 매끈해진 표면 촉감, 높은 출고가 및 소프트웨어 설정 호환 확인 필요',
    altName: '로지텍 MX Master 4 (가성비 실속이면 전작 MX Master 3S 또는 작은 손용 Lift 비교)',
    altSearchKeyword: '로지텍 MX Master 4',
    creatorPick: { source: '국내외 IT·데스크테리어 리뷰 채널 다수 실사용 검증', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '국내 공식몰 · 다나와 · 해외 IT 리뷰',
      ratingSummary: '인체공학 그립·액션 링·배터리 호평 vs 152g 무게·매끄러운 질감·높은 가격 지적 공존',
      praised: '액션 링 덕분에 단축키 작업이 빠름, 클릭이 매우 조용하고 손에 감기는 그립감이 편안함',
      repeatedComplaint: '152g 무게가 꽤 묵직함, 전작 고무 질감보다 표면이 매끄러워져 호불호 갈림, 출고가 인상 부담',
      trapNote: '게이밍 마우스처럼 가볍게 휘두르는 용도가 아니며, 절전 해제 후 드래그 풀림이나 연결 끊김을 막으려면 Logi Options+ 최신 업데이트 적용이 좋습니다'
    },
    deepSpecs: [
      { k: '센서 · 스크롤', v: '최대 8,000 DPI(유리면 추적) · MagSpeed 초고속 휠 · 저소음 클릭' },
      { k: '신규 기능', v: '햅틱 센스 패널 피드백 · 커서 오버레이 액션 링(Actions Ring)' },
      { k: '무게 · 연결', v: '약 152g · Logi Bolt 수신기 + 블루투스 최대 3대 전환 · 최대 70일+' }
    ],
    tierLadder: { budget: '로지텍 MX Master 3S 할인가 (12~14만 원대)', reference: '로지텍 MX Master 4 (14~17만 원대 햅틱·액션 링)' }
  },
  {
    id: 'karcher-oc3-foldable',
    brand: 'KARCHER',
    name: '카처(KÄRCHER) OC 3 Foldable 접이식 무선 세척기',
    category: '집청소·세탁',
    verdict: 'WARN',
    priceTier: '19만~22만 원대',
    chips: ['접이식 8L 물탱크', '무선 USB-C 자가급수', '저압 수압·8L 금방 소진 주의'],
    oneLiner: '수도꼭지나 전원선이 없는 환경에서도 8L 접이식 물탱크를 펼쳐 방충망·창틀·자전거를 씻어내고 사용 후 납작하게 접어 보관하지만, 저압 방식이라 묵은 때 제거에는 한계가 있고 물이 빠르게 소진됩니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '사용하지 않을 때 8L 소프트 물탱크를 납작하게 접어 보관할 수 있고, USB-C 충전식 무선 구조라 수도 연결 없이 어디서나 바로 씻어낼 수 있음',
      '과도한 고압이 아닌 부드러운 저압 물줄기라 방충망·창틀 먼지나 캠핑 장비, 자전거 구동계, 반려동물 발을 손상 걱정 없이 세척하기 알맞음'
    ],
    cautions: [
      '고압세척기가 아닌 저압 세척기이므로 찌든 기름때나 두껍게 굳은 오염을 수압만으로 밀어내기 어렵고, 8L 물탱크가 연속 분사 시 금방 비어 큰 청소 땐 물 보충이 잦음',
      '단일 세척 용도 대비 19만~22만 원대 가격대가 높은 편이며, 병행·해외직구 제품은 KC 인증과 국내 공식 A/S 지원에서 제외될 수 있음'
    ],
    checks: [
      '용도 구분: 방충망·창틀·자전거 물세척처럼 가벼운 헹굼 용도에 적합하며, 욕실 줄눈·주방 기름때 살균이 목적이면 유선 스팀청소기(SC 2·SC 3)를 선택할 것',
      '정품 확인: 리튬배터리 내장 무선 제품이므로 한국카처 공식 유통 정품과 KC 인증 여부를 먼저 확인할 것'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['karcher-sc2-steam', 'karcher-se3-compact-spot', '3m-scotch-dust-mop'],
    goodLine: '8L 물탱크를 납작하게 접어 보관하고 수도·전선 없이 방충망과 창틀을 씻는 무선 저압 세척기',
    checkLine: '묵은 때용 고압이 아닌 저압 수압과 빠른 물 소모(8L), 단일 용도 대비 20만 원 안팎 가격 체크',
    altName: '카처 OC 3 Foldable (실내 줄눈·기름때 살균이 목적이면 카처 SC 2·SC 3 스팀청소기 비교)',
    altSearchKeyword: '카처 OC 3 Foldable 무선 세척기',
    reviewPulse: {
      market: '한국카처 · 코스트코 · 오픈마켓 리뷰',
      ratingSummary: '접이식 수납·USB-C 무선 편의성 호평 vs 약한 수압·8L 빠른 소모·가격대 지적 공존',
      praised: '물통이 납작하게 접혀 보관이 편함, 수도 호스 연결 없이 창틀·방충망·캠핑용품 씻기 좋음',
      repeatedComplaint: '생각보다 수압이 약해 찌든 때는 솔질 필요, 물 8L가 금방 다 떨어짐, 용도 대비 비싼 편',
      trapNote: '이름 때문에 고압세척기로 착각하기 쉽지만 저압 휴대용 세척기이므로 묵은 때 제거용인지 가벼운 헹굼용인지 먼저 구분해야 합니다'
    },
    deepSpecs: [
      { k: '물탱크 · 보관', v: '접이식 8L 소프트 탱크 · 접었을 때 콤팩트 수납' },
      { k: '전원 · 충전', v: '리튬이온 배터리 무선 · USB-C 충전 방식' },
      { k: '수압 · 용도', v: '부드러운 저압 분사 · 방충망·창틀·자전거·캠핑·반려동물' }
    ],
    tierLadder: { budget: '수동 펌프 분무기 / 카처 OC Handy 핸디형', reference: '카처 OC 3 Foldable (접이식 8L 일체형 무선 세척)' }
  },
  {
    id: 'curaprox-12460-velvet',
    brand: 'CURAPROX',
    name: '큐라프로스(CURAPROX) CS 12460 벨벳 초극세모 칫솔',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '1만~1.2만 원대 (단품 기준)',
    chips: ['0.08mm 12460가닥 극세모', '민감 잇몸 출혈 자극 최소화', '색상 랜덤 발송·빠른 마모 체크'],
    oneLiner: '기존 5460 모델보다 두 배 이상 촘촘한 0.08mm Curen 미세모 12,460가닥이 민감한 잇몸 자극을 줄여주지만, 강한 세척감 선호층엔 밋밋할 수 있고 개당 1만 원 넘는 가격과 랜덤 색상 출고가 아쉽습니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '0.08mm 굵기의 초극세 Curen 모 12,460가닥이 벨벳처럼 촘촘하게 식립되어 잇몸이 자주 붓거나 양치 시 피가 나는 사람도 자극 없이 닦을 수 있음',
      '극세모 밀도가 높아 힘을 주지 않아도 치아 표면과 잇몸 경계 플라그를 꼼꼼하게 쓸어냄'
    ],
    pairTips: [
      '개당 1만 원이 넘는 프리미엄 칫솔이므로 힘을 빼고 가볍게 45도 각도로 닦아야 초극세모가 빨리 벌어지지 않고 오래 쓸 수 있음',
      '단품보다 5개입 멀티팩이나 공식몰 기획 세트를 활용하면 1개당 체감 단가를 낮출 수 있음'
    ],
    checks: [
      '강도 취향: 뻣뻣한 모로 강하게 긁히는 개운함을 좋아한다면 지나치게 부드럽게 느껴져 기존 CS 5460이나 일반 미세모가 더 맞을 수 있음',
      '구매 옵션: 국내 대다수 판매처가 색상을 임의(랜덤) 발송하며, 가느다란 초극세모 특성상 양치 힘이 세면 마모가 빠르게 진행됨'
    ],
    tones: ['white-minimal', 'butter-pastel', 'sage-terracotta'],
    styles: ['컬러 포인트', '깔끔 미니멀'],
    pairIds: ['curaprox-5460-brush', 'sensodyne-sensitivity-gum', 'sus304-toothbrush-holder'],
    goodLine: '0.08mm 초극세모 12,460가닥으로 잇몸 자극을 극소화해 부드럽게 플라그를 닦는 프리미엄 칫솔',
    checkLine: '개당 1만 원대 가격과 랜덤 색상 출고, 강한 양치질 시 빠른 모 벌어짐 및 부드러운 세정 취향 체크',
    altName: '큐라프로스 CS 12460 벨벳 (가성비·적당한 탄성을 원하면 CS 5460 또는 CS Smart 비교)',
    altSearchKeyword: '큐라프로스 12460 벨벳 칫솔',
    reviewPulse: {
      market: '큐라덴코리아 공식몰 · 29CM · 다나와',
      ratingSummary: '벨벳 같은 부드러움·잇몸 출혈 완화 극찬 vs 높은 가격·색상 선택 불가·빠른 모 마모 지적',
      praised: '잇몸이 약하고 잘 붓는데 자극이 거의 없음, 치아 사이사이가 촘촘하게 닦이는 느낌',
      repeatedComplaint: '칫솔 하나에 1만 원 넘어 비쌈, 원하는 색상을 못 고르고 랜덤 배송됨, 모가 너무 가늘어 빨리 눕는 편',
      trapNote: '강한 힘을 줘서 닦던 습관 그대로 사용하면 초극세모가 금방 망가지므로 손가락 힘만 실어 가볍게 닦는 사람에게 맞춰져 있습니다'
    },
    deepSpecs: [
      { k: '모 수 · 굵기', v: 'Curen 폴리에스테르 모 12,460가닥 · 직경 0.08mm' },
      { k: '비교 위치', v: 'CS 5460(0.10mm · 5,460모) 대비 더 얇고 고밀도 극세모' },
      { k: '권장 대상', v: '민감 잇몸 · 출혈 잦은 치주 관리 · 임산부 및 약한 양치 압력' }
    ],
    tierLadder: { budget: '큐라프로스 CS 5460 / CS Smart (6~9천 원대)', reference: '큐라프로스 CS 12460 벨벳 (1만~1.2만 원대 초고밀도)' }
  },
  {
    id: 'carepod-x50v-humidifier',
    brand: 'CAREPOD',
    name: '케어팟(CAREPOD) 스텐 큐브 X50V 저온가열 복합식 가습기',
    category: '소형가전·주방',
    verdict: 'PASS',
    priceTier: '28만~32만 원대',
    chips: ['4.2L 통스텐·70℃ 자동살균', '약 50℃ 저온가열 화상 예방', '습도 표시 부재·물소리 체크'],
    oneLiner: '통스테인리스 수조를 3개로 분리해 열탕·식기세척기 소독이 가능하고 약 50℃ 저온 가열로 화상 위험까지 낮췄지만, 30만 원 안팎 가격대와 본체 습도 표시·자동 조절 기능 부재는 아쉽습니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '포스코 스테인리스 304/340 수조를 포함한 3단 단순 구조라 플라스틱 물때 걱정 없이 주방세제 설거지·식기세척기·인덕션 열탕 소독이 모두 가능함',
      '100℃ 고온 가열식의 화상 위험을 피해 약 40~50℃ 저온 가열과 70℃ 자동 살균을 적용했고, 4.2L 수조로 최대 시간당 440ml 분무와 최대 150W 저전력 운전을 지원함'
    ],
    pairTips: [
      '본체에 현재 습도 숫자 표시나 목표 습도 자동 제어 기능이 없으므로, 작은 디지털 온습도계를 함께 두고 타이머로 과습을 조절하는 것이 좋음',
      '진동자 스틱 부품은 위생 유지와 분무 효율을 위해 사용 설명서 주기에 맞춰 세척·교체하면 오래 쾌적하게 쓸 수 있음'
    ],
    checks: [
      '소음 민감도: 구조상 물이 떨어지며 나는 작은 물소리가 들릴 수 있어 소리에 아주 예민하다면 수면 위치와 약간 거리를 두고 배치할 것',
      '비용 계획: 기존 초음파형(X31S 등)보다 가격대가 28만~32만 원대로 높고, 주기적인 진동자 스틱 소모품 교체 비용이 따름'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['carepod-stainless-humidifier', 'xiaomi-smart-air-6', 'air-purifier-compact'],
    goodLine: '3피스 통스텐 수조와 약 50℃ 저온 가열·70℃ 자동 살균으로 위생과 화상 안전을 동시에 잡은 가습기',
    checkLine: '30만 원 안팎 높은 가격, 본체 습도 표시·자동 습도 조절 부재(별도 습도계 권장) 및 물 떨어지는 소리 체크',
    altName: '케어팟 스텐 큐브 X50V (가열 기능 없이 가성비를 원하면 케어팟 X31S 초음파형 비교)',
    altSearchKeyword: '케어팟 스텐 큐브 X50V 가습기',
    creatorPick: { source: '국내 살림·가전 비교 채널 위생·안전 가습기 다수 추천', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '다나와 · 무신사 · 가전 비교 채널',
      ratingSummary: '통스텐 세척·화상 안전성·저전력 호평 vs 습도계 미탑재·물소리·높은 가격 지적 공존',
      praised: '수조를 식기세척기나 인덕션으로 바로 소독할 수 있어 안심됨, 뜨거운 김 화상 걱정이 없고 4.2L 용량이 넉넉함',
      repeatedComplaint: '현재 습도가 표시되지 않아 과습 우려, 조용한 밤엔 물 떨어지는 소리가 들림, 일반 가습기보다 비싼 편',
      trapNote: '완전 100℃ 가열식과 달리 초음파+저온가열 복합식이므로 정수물 사용과 주기적 세척·환기 습관이 여전히 중요합니다'
    },
    deepSpecs: [
      { k: '방식 · 수조', v: '저온가열(40~50℃) 복합식 · 포스코 304/340 스테인리스 4.2L' },
      { k: '가습 · 소비전력', v: '최대 440ml/h · 연속 최대 30시간 · 일반 29W / 가열·살균 최대 150W' },
      { k: '크기 · 살균', v: '250 × 250 × 300mm · 종료·예약 시 약 70℃ 자동 살균' }
    ],
    tierLadder: { budget: '케어팟 초음파 스텐 가습기 (12~19만 원대)', reference: '케어팟 X50V 저온가열 복합식 (28~32만 원대 · 화상안전·70℃ 살균)' }
  },
  {
    id: 'ikea-nissafors-trolley',
    brand: 'IKEA',
    name: '이케아 니사포르스(NISSAFORS) 3단 직사각 스틸 카트',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '3만 원대 중반~4만 원대',
    chips: ['30cm 슬림 직각 틈새', '네모 수납함 각 맞춤', '바퀴 고정 없음·모서리 주의'],
    oneLiner: '폭 30cm·가로 50.5cm 직사각 구조라 냉장고나 책상 옆 좁은 틈새에 네모난 수납함을 빈틈없이 맞추기 좋지만, 각진 철제 모서리 부딪힘과 바퀴 잠금장치 부재·구름 소음이 아쉽습니다.',
    specs: { dust: 3, deposit: 1, trouble: 2 },
    pros: [
      '폭 30cm 슬림 직사각형과 83cm 높이로 둥근 라스크호그보다 좁고 긴 틈새 공간에 밀어 넣기 좋고, 사각 수납함을 낭비 없이 꽉 채워 넣기 편함',
      '통기성 있는 메쉬 바닥과 모던한 직선 철제 프레임 덕분에 3만 원대 가성비로 주방·서재·드레스룸 이동 수납에 두루 활용됨'
    ],
    cautions: [
      '바퀴가 플라스틱 재질이고 고정 잠금장치(스토퍼)가 없어 경사진 바닥에서는 밀릴 수 있고 이동 시 구르는 소음이 다소 큼',
      '90도 직각 스틸 모서리가 뾰족하고 선반 턱이 낮아 좁은 동선에서 정강이를 부딪히기 쉬우며, 셀프 조립 시 나사 체결이 뻑뻑해 손 힘이 꽤 듦'
    ],
    checks: [
      '동선·안전 체크: 아이가 있거나 침대 바로 옆 좁은 통로라면 둥근 모서리와 깊은 바구니 턱을 가진 라스크호그(RÅSKOG)가 더 안전함',
      '바퀴·바닥 관리: 장판이나 마루 위를 자주 굴린다면 하부 청소와 이물질 제거를 챙기고, 작은 소품은 메쉬 구멍 빠짐 방지를 위해 트레이를 깔아둘 것'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['ikea-raskog', 'muji-pp-drawer', 'desker-desk'],
    goodLine: '폭 30cm 직사각 스틸 구조로 좁은 틈새에 네모 수납함을 빈틈없이 맞추는 3만 원대 트롤리',
    checkLine: '바퀴 고정 잠금 부재와 구름 소음, 날카로운 직각 모서리 부딪힘 및 뻑뻑한 나사 조립 체크',
    altName: '이케아 니사포르스 (둥근 안전 모서리와 깊은 바구니 턱이 필요하면 이케아 라스크호그 비교)',
    altSearchKeyword: '이케아 니사포르스 카트',
    reviewPulse: {
      market: '이케아 코리아 · 다나와 · 생활용품 리뷰',
      ratingSummary: '직사각 틈새 효율·가성비 호평 vs 바퀴 소음·스토퍼 부재·직각 모서리 지적 공존',
      praised: '폭 30cm라 냉장고 옆 틈새에 딱 맞음, 각진 모양이라 리빙박스나 책 정리할 때 공간 낭비가 적음',
      repeatedComplaint: '바퀴 잠금장치가 없어 고정이 안 되고 굴릴 때 플라스틱 소리가 큼, 직각 모서리에 부딪히면 아픔',
      trapNote: '같은 이케아 3단 카트라도 라스크호그(35×45×78cm·둥근형)와 치수·턱 깊이·모서리 형태가 다르므로 설치할 틈새 폭을 먼저 재야 합니다'
    },
    deepSpecs: [
      { k: '규격 · 높이', v: '가로 50.5 × 폭 30 × 높이 83cm (직사각 3단)' },
      { k: '소재 · 선반', v: '분체도장 스틸 프레임 · 통풍 메쉬 바닥 · 낮은 테두리 턱' },
      { k: '이동 · 조립', v: '4개 플라스틱 회전 바퀴(잠금 없음) · 셀프 나사 조립' }
    ],
    tierLadder: { budget: '이케아 니사포르스 (3만 원대 직사각 실속형)', reference: '이케아 라스크호그 (4만 원대 둥근 모서리·깊은 바구니형)' }
  },
  {
    id: 'ikea-harte-led-lamp',
    brand: 'IKEA',
    name: '이케아 호르테(HÅRTE) 초슬림 USB LED 작업등',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '1만 원대 후반~2만 원대',
    chips: ['초슬림 메탈 파이프', 'USB·보조배터리 전원', '2700K 노란빛·어댑터 별매'],
    oneLiner: '구부린 금속 파이프 모양의 극도로 얇은 디자인으로 좁은 책상이나 노트북 옆에 쏙 들어가고 보조배터리로도 켜지지만, 전구색(2700K)이라 학습용 주광색으로는 어둡고 콘센트 어댑터는 별도 준비해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '바닥 차지 면적이 매우 작은 미니멀 메탈 파이프 구조라 노트북·모니터 옆 좁은 책상 구석에도 거치 부담이 없음',
      'USB 단자 전원 방식을 사용해 콘센트가 먼 자리에서도 노트북 USB 포트나 보조배터리에 꽂아 선 제약 없이 쓸 수 있음'
    ],
    cautions: [
      '내장형 LED가 약 2700K 전구색으로 꽤 노란빛이 강해, 하얀 빛 아래 집중 공부나 세밀한 색 구분 작업용으로는 시야가 답답할 수 있음',
      '벽면 콘센트에 바로 꽂을 USB 전원 어댑터가 기본 동봉되지 않는 경우가 많고, 일체형 LED라 수명 종료 시 전구만 단독 교체하기 어려움'
    ],
    checks: [
      '용도 적합성: 맑은 주광색 공부용 메인 스탠드가 아니라 저녁 무드등·간단한 노트북 보조 조명으로 생각하고 고를 것',
      '전원 준비: 콘센트에 연결해 쓰려면 집에 남는 5V USB 충전 어댑터 유무를 먼저 확인할 것'
    ],
    tones: ['white-minimal', 'steel-modern', 'walnut-vintage'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['ikea-forsa-clamp', 'ikea-tertial', 'desker-desk'],
    goodLine: '좁은 책상에도 자리를 안 차지하고 노트북·보조배터리 USB로 바로 켜지는 초슬림 메탈 작업등',
    checkLine: '2700K 노란 전구색 고정(공부용 하얀빛 아님)과 USB 어댑터 별도 준비·일체형 LED 체크',
    altName: '이케아 호르테 (하얀 작업광·각도 조절이 필요하면 포르소(FORSÅ) 또는 테르티알 비교)',
    altSearchKeyword: '이케아 호르테 LED 작업등',
    reviewPulse: {
      market: '이케아 코리아 · 국내 블로그 리뷰',
      ratingSummary: '슬림한 디자인·USB 전원 편의성 호평 vs 노란 색온도·어댑터 미포함 지적 공존',
      praised: '자리를 거의 안 차지해서 좁은 책상에 딱 맞음, 보조배터리로 켤 수 있어 침대 옆·캠핑에서도 편함',
      repeatedComplaint: '생각보다 노란빛이 강해 공부용으론 어두움, 콘센트 꽂을 어댑터가 따로 없어 번거로움',
      trapNote: '작업등 이름이지만 2700K 따뜻한 전구색 고정 조명이므로 주광색 학습 스탠드를 찾던 사용자는 색온도 차이를 꼭 확인해야 합니다'
    },
    deepSpecs: [
      { k: '색온도 · 광원', v: '약 2700K 전구색 · 내장 일체형 LED (전구 교체 불가)' },
      { k: '전원 · 호환', v: 'USB 단자 전원 (노트북·보조배터리 연결 · 벽면 어댑터 별매)' },
      { k: '형태 · 배치', v: '초슬림 메탈 스탠드 · 좁은 책상·침대 협탁 보조 조명' }
    ],
    tierLadder: { budget: '이케아 호르테 / 람판 (1~2만 원대 초경량 보조등)', reference: '이케아 포르소 / 테르티알 (전구 교체·각도 조절 작업등)' }
  },
  {
    id: 'benq-screenbar-pro',
    brand: 'BenQ',
    name: '벤큐(BenQ) 스크린바 프로(ScreenBar Pro) 모니터 조명',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '21만~22만 원대',
    chips: ['3세대 비대칭 광학', '초음파 자동 점·소등', '중앙 웹캠 간섭·단가 체크'],
    oneLiner: '초음파 모션 센서로 자리에 앉으면 자동 점등되고 화면 눈부심 없이 책상 85×50cm를 고르게 비추지만, 21만 원대 가격과 모니터 정중앙 웹캠 거치 간섭 여부는 확인해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '3세대 ASYM-Light 비대칭 광학 설계로 모니터 화면 빛 반사를 억제하면서 키보드와 작업 영역(500lux 기준 85×50cm)을 균일하게 비춤',
      '약 60cm 이내 움직임을 읽는 초음파 센서(5분 후 자동 소등)와 0.43~6.5cm 두께 클램프(1000R~1800R 커브드 대응)로 호환 폭이 넓음'
    ],
    pairTips: [
      '조명 본체 상단 중앙에 웹캠을 얹어야 한다면 전용 웹캠 어댑터 포함 여부나 측면 삼각대 거치 동선을 먼저 확인하는 것이 안전함',
      'USB-C 전원(최대 8.5W, 5V/1.7A) 안정 동작을 위해 모니터 저출력 포트보다 권장 규격 전원 어댑터 연결이 유리함'
    ],
    checks: [
      '웹캠 호환: 모니터 상단 정중앙에 외장 웹캠을 달아야 하는 화상회의 환경에서는 본체 폭(50cm)과 클램프 간섭을 미리 점검할 것',
      '조작 방식: 무선 다이얼 리모컨 없이 조명 본체 상단 터치 버튼 방식이므로 무선 다이얼을 원하면 스크린바 헤일로 모델과 비교할 것'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['benq-screenbar-halo', 'ergotron-lx-pro-arm', 'logitech-mx-master-4'],
    goodLine: '화면 반사 없는 3세대 비대칭 광학과 착석 감지 자동 점·소등을 갖춘 고성능 모니터 조명',
    checkLine: '21만 원대 가격과 무선 다이얼 미지원, 모니터 상단 정중앙 웹캠 거치 간섭 여부 체크',
    altName: '벤큐 스크린바 프로 (무선 다이얼이 필요하면 스크린바 헤일로, 실속형은 샤오미 라이트바 비교)',
    altSearchKeyword: '벤큐 스크린바 프로',
    creatorPick: { source: '국내외 IT·데스크테리어 채널 다수 실사용 비교 언급', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '다나와 · 벤큐 공식몰 · 해외 IT 리뷰',
      ratingSummary: '자동 점소등 센서·눈 편안함·넓은 조명 범위 호평 vs 높은 가격·웹캠 간섭 지적 공존',
      praised: '자리 앉으면 알아서 켜지고 떠나면 꺼져서 편함, 모니터 화면 비침 없이 책상만 환해져 눈 피로가 줄어듦',
      repeatedComplaint: '조명 하나에 20만 원 넘는 가격이 부담됨, 모니터 상단 중앙에 웹캠 같이 달기 까다로움',
      trapNote: '최대 5V/1.7A 전력이 필요하므로 오래된 모니터 저전력 USB 포트에 연결 시 깜빡임이 생길 수 있어 전원 사양을 확인해야 합니다'
    },
    deepSpecs: [
      { k: '광학 · 조도', v: '3세대 ASYM-Light 비대칭 배광 · Ra≥95 · 2,700~6,500K' },
      { k: '센서 · 호환', v: '초음파 자동 점·소등 · 두께 0.43~6.5cm · 곡률 1000R~1800R' },
      { k: '크기 · 전원', v: '50 × 13.5 × 9.2cm · 0.62kg · USB-C 5V/1.7A (8.5W)' }
    ],
    tierLadder: { budget: '샤오미 미지아 모니터 라이트바 1S (4만~5만 원대)', reference: '벤큐 스크린바 프로 (21만~22만 원대 초음파 센서·광범위 조도)' }
  },
  {
    id: 'xiaomi-robot-vacuum-h50',
    brand: 'XIAOMI',
    name: '샤오미(XIAOMI) 로봇청소기 H50 올인원 물걸레',
    category: '집청소·세탁',
    verdict: 'WARN',
    priceTier: '45만~60만 원대 (일반·Pro 모델별)',
    chips: ['10,000Pa·자동 먼지비움', '물걸레 자동세척·온풍건조', '벽면 확장 암 부재·물통 직접 관리'],
    oneLiner: '10,000Pa 흡입력에 자동 먼지 비움·물걸레 냉수 세척·온풍 건조 스테이션을 50만 원 안팎으로 담았지만, 기본 H50은 모서리 확장 암이 빠졌고 물통 급배수를 직접 챙겨야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '10,000Pa 흡입력과 분당 180회 듀얼 회전 물걸레, 카펫 인식 자동 물걸레 리프팅 및 머리카락 엉킴 방지 브러시를 한 번에 갖춤',
      '자동 먼지 비움과 물걸레 세척·온풍 건조 올인원 스테이션을 국내 정발 A/S 기준으로 합리적인 가격대에 들일 수 있음'
    ],
    cautions: [
      '기본 H50 모델은 벽면 모서리까지 패드가 뻗어 나오는 확장형 로봇 암 기능이 빠져 구석 사각지대가 남음 (모서리 밀착을 원하면 H50 Pro 구분 필요)',
      '자동 직배수 키트가 없는 수동 물통 관리형이므로 정수통과 오수통을 주기적으로 직접 비우고 채워야 하며 스테이션 설치 부피도 큼'
    ],
    checks: [
      '모델 구분: 일반 H50(10,000Pa)과 모서리 확장 암이 들어간 H50 Pro(15,000Pa)의 스펙·가격 차이를 구매 전 반드시 비교할 것',
      '진입 높이·문턱: 본체 높이 약 9.3cm·등반 문턱 최대 2cm이므로 낮은 침대·소파 밑 진입 가능 높이와 문턱 단차를 실측할 것'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['xiaomi-smart-air-6', 'karcher-sc2-steam', '3m-scotch-dust-mop'],
    goodLine: '10,000Pa 흡입과 자동 먼지 비움·물걸레 세척·온풍 건조를 합리적 가격에 담은 올인원 로봇청소기',
    checkLine: '일반 H50의 모서리 확장 암 미지원과 직배수 없는 물통 직접 관리·큰 스테이션 부피 체크',
    altName: '샤오미 로봇청소기 H50 (구석 물걸레 밀착이 중요하면 확장 암 탑재 H50 Pro 비교)',
    altSearchKeyword: '샤오미 로봇청소기 H50',
    reviewPulse: {
      market: '샤오미코리아 공식몰 · 다나와 · 커뮤니티',
      ratingSummary: '올인원 가격 경쟁력·엉킴 방지·카펫 리프팅 호평 vs 모서리 사각·직배수 부재·부피 지적 공존',
      praised: '이 가격에 자동 먼지비움과 물걸레 온풍건조가 다 됨, 머리카락 엉킴이 적고 카펫 위에서 걸레를 들어 올려 편함',
      repeatedComplaint: '기본형은 벽 끝 모서리 틈이 남음, 정수·오수통을 직접 갈아줘야 하고 스테이션이 생각보다 자리 차지를 함',
      trapNote: '해외 직구판은 국내 A/S와 전원 플러그·앱 지역 제한 이슈가 따를 수 있어 샤오미코리아 정식 출시분인지 확인해야 합니다'
    },
    deepSpecs: [
      { k: '흡입 · 물걸레', v: '10,000Pa (H50 Pro 15,000Pa) · 분당 180회 듀얼 회전 · 카펫 리프팅' },
      { k: '스테이션 기능', v: '자동 먼지 비움 · 냉수 물걸레 세척 · 온풍 건조 (수동 물통 급배수)' },
      { k: '주행 · 규격', v: 'LDS 내비게이션 · 본체 높이 약 9.3cm · 문턱 2cm 통과' }
    ],
    tierLadder: { budget: '샤오미 H50 기본형 (40만~50만 원대 · 실속 올인원)', reference: '샤오미 H50 Pro (60만 원 초반 · 15,000Pa·모서리 확장 암)' }
  },
  {
    id: 'curaprox-hydrosonic-pro',
    brand: 'CURAPROX',
    name: '큐라프로스(CURAPROX) 하이드로소닉 프로 음파전동칫솔',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '29만~30만 원대 (공식몰 298,000원)',
    chips: ['분당 42,000회 저자극 음파', 'Curen 3종 헤드·7단계 모드', '본체 단가·리필모 유지비 체크'],
    oneLiner: 'Curen 극세모 기술과 분당 최대 42,000회 음파 진동을 결합해 교정 중이거나 예민한 잇몸도 자극 없이 닦지만, 29만 원대 본체 가격과 2개입 2~3만 원대 리필모 유지비가 높습니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '분당 최대 42,000회 음파 진동과 7단계 강도 조절, 부드러운 Curen 섬유 헤드(파워·센시티브·싱글 3종 기본 제공)로 민감한 잇몸과 교정기·임플란트 주변까지 섬세하게 세정함',
      'IPX7 방수 등급과 전용 트래블 케이스·USB 거치 충전 구성에 큐라덴코리아 공식 판매처 기준 3년 품질 보증을 지원함'
    ],
    pairTips: [
      '진동이 강한 편이므로 처음에는 낮은 단계(스타트·소프트 구간)부터 적응하고, 힘을 줘서 문지르지 말고 치아 면에 가볍게 대기만 해야 잇몸 마모를 막을 수 있음',
      '기본 포함된 싱글 헤드는 어금니 안쪽이나 교정 브라켓 주변 마무리 세정용으로 분리해 쓰면 리필모 교체 주기를 효율적으로 관리할 수 있음'
    ],
    checks: [
      '초기·유지 비용: 본체 정가 298,000원에 교체용 리필모 2개입이 2만~3만 원대로 일반 전동칫솔 대비 장기 유지비 부담이 큼',
      '정품 보증 확인: 고가 구강 가전이므로 공식 보증(3년 A/S) 적용이 가능한 공식 수입 판매처 출고분인지 확인할 것'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['curaprox-5460-brush', 'curaprox-12460-velvet', 'sensodyne-sensitivity-gum'],
    goodLine: 'Curen 극세모 3종 헤드와 7단계 음파 진동으로 민감 잇몸·교정 치아까지 저자극 세정하는 전동칫솔',
    checkLine: '298,000원 본체 가격과 2개입 2~3만 원대 전용 리필모 유지비, 공식 3년 보증 판매처 여부 체크',
    altName: '큐라프로스 하이드로소닉 프로 (실속형 음파전동칫솔은 필립스 소닉케어 3100·오랄비 iO3 비교)',
    altSearchKeyword: '큐라프로스 하이드로소닉 프로',
    reviewPulse: {
      market: '큐라덴코리아 공식몰 · 다나와 · 치과 구강케어 리뷰',
      ratingSummary: '잇몸 자극 최소화·3종 헤드 구성·교정 케어 극찬 vs 높은 가격·리필모 유지비·투박한 디자인 지적',
      praised: '일반 전동칫솔 쓰다 잇몸 아팠는데 부드럽게 닦임, 싱글모가 교정기랑 어금니 뒤까지 잘 닿아 개운함',
      repeatedComplaint: '본체도 30만 원 가까이 하고 리필모 가격도 비쌈, 버튼 디자인이 다소 투박한 편',
      trapNote: '병행 직구 물량은 국내 공식 3년 A/S와 전압·플러그 조건이 다를 수 있으므로 구매 전 공식 수입원 확인이 중요합니다'
    },
    deepSpecs: [
      { k: '음파 · 모드', v: '분당 최대 42,000회 진동 · 7단계 강도 모드' },
      { k: '헤드 · 방수', v: 'Curen 파워·센시티브·싱글 3종 포함 · IPX7 방수' },
      { k: '충전 · 보증', v: 'USB 거치 충전 · 트래블 케이스 · 공식 판매처 3년 보증' }
    ],
    tierLadder: { budget: '필립스 소닉케어 3100 / 오랄비 PRO 3 (5만~9만 원대)', reference: '큐라프로스 하이드로소닉 프로 (29만~30만 원대 · Curen 3종 헤드)' }
  },
  {
    id: 'ninja-blast-blender',
    brand: 'NINJA',
    name: '닌자(Ninja) 블라스트 포터블 무선 블렌더 BC151KR',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '6만~9만 원대 (할인가 기준)',
    chips: ['100W 6중날·USB-C 무선', '최대 470ml 텀블러 겸용', '칼날 분리 불가·패킹 세척 주의'],
    oneLiner: '100W 스테인리스 6중날과 USB-C 무선 구조로 셰이크나 과일 스무디를 어디서든 30초 만에 갈아 마실 수 있지만, 칼날이 본체와 일체형이라 분리가 안 돼 패킹 틈새 세척이 까다롭습니다.',
    specs: { dust: 1, deposit: 1, trouble: 3 },
    pros: [
      '100W 모터와 스테인리스 6중날을 적용해 기존 소형 휴대용 믹서기보다 단백질 셰이크와 작은 얼음·냉동 과일 분쇄력이 안정적임',
      '전체 530ml(최대 블렌딩 470ml) 용량의 뚜껑형 텀블러와 이동 손잡이, USB-C 완충 최대 15회 작동으로 콘센트 제약 없이 1인분 음료를 만들 수 있음'
    ],
    cautions: [
      '칼날이 모터 하단 본체와 일체형이라 분리 세척이 불가능하며, 칼날 주변 고무 패킹 틈새에 잔여물이나 물기가 남으면 곰팡이가 생기기 쉽고 세척 시 손 베임 주의가 필요함',
      '큰 각얼음이나 단단한 냉동 과일을 액체 없이 많이 넣으면 칼날이 걸려 멈출 수 있으며, 약 890g 무게로 빈 텀블러보다 묵직함'
    ],
    checks: [
      '세척·충전 루틴: 사용 직후 미지근한 물과 세제를 넣고 30초 자동 세척을 돌린 뒤 틈새 물기를 완전히 말리고, 하단 모터 본체는 물에 담그거나 식기세척기에 넣지 말 것',
      '충전 어댑터: 동봉 USB-C 케이블과 일반 5V 어댑터 사용이 권장되며 충전 중에는 안전상 작동하지 않음'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '컬러 포인트'],
    pairIds: ['brita-marella-pitcher', 'nespresso-essenza-mini-c30', 'de-longhi-stainless-kettle'],
    goodLine: '100W 6중날과 USB-C 무선 텀블러 구조로 1인분 셰이크와 스무디를 간편하게 갈아 마시는 블렌더',
    checkLine: '칼날 본체 일체형으로 분리 세척 불가(패킹 틈새 위생·손 베임 주의)와 890g 무게·단단한 얼음 한계 체크',
    altName: '닌자 블라스트 BC151KR (대용량 얼음 분쇄와 완전 분리 세척이 필요하면 유선 믹서기 비교)',
    altSearchKeyword: '닌자 블라스트 무선 블렌더 BC151KR',
    creatorPick: { source: '국내 살림·홈카페 리뷰 채널 다수 실사용 검증', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '샤크닌자 공식몰 · 다나와 · 컬리',
      ratingSummary: '무선 편의성·6중날 분쇄력·디자인 호평 vs 칼날 분리 불가·패킹 세척 불편·무게 지적 공존',
      praised: '선 없이 30초 만에 단백질 셰이크랑 스무디가 부드럽게 갈림, 들고 다니기 좋은 손잡이 디자인이 편함',
      repeatedComplaint: '칼날이 분리되지 않아 바닥 틈새 닦기 무섭고 물때 관리가 신경 쓰임, 생각보다 890g이 묵직함',
      trapNote: '유선 믹서기처럼 얼음만 단독으로 분쇄하기보다 우유나 물 등 액체를 먼저 채운 뒤 재료를 넣어야 칼날 걸림을 줄일 수 있습니다'
    },
    deepSpecs: [
      { k: '용량 · 출력', v: '용기 530ml (최대 블렌딩 470ml) · 100W 모터 · 스테인리스 6중날' },
      { k: '배터리 · 충전', v: 'USB-C 충전 · 완충 시 최대 15회 · 원터치 30초 작동' },
      { k: '크기 · 무게', v: '90 × 272 × 90mm · 약 890g · BPA-free 용기' }
    ],
    tierLadder: { budget: '저가 휴대용 USB 미니 믹서기 (2만~3만 원대 · 분쇄력 한계)', reference: '닌자 블라스트 BC151KR (6만~9만 원대 · 100W 6중날)' }
  },
  {
    id: 'ikea-valevag-mattress',
    brand: 'IKEA',
    name: '이케아 발레보그(VALEVÅG) 포켓스프링 매트리스',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '31만~49만 원대 (규격별 · SS 319,000원)',
    chips: ['5존 포켓스프링·가장 단단함', '두께 24cm 독립 지지', '120×200 규격·옆잠 배김 체크'],
    oneLiner: '5존 독립 포켓스프링과 한국 선호도를 반영한 가장 단단함 옵션으로 허리 지지력이 탄탄하지만, 이케아 슈퍼싱글(120×200cm) 규격 차이로 국내 프레임(110×200cm)과 맞지 않으며 단단함 호불호가 큽니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '어깨와 엉덩이를 구분해 받치는 5존 포켓스프링과 두꺼운 24cm 구조로 30만 원대 예산에서 흔들림 없는 독립 스프링 지지력을 제공함',
      '가장 단단함(Extra Firm)과 단단함(Firm) 강도를 고를 수 있어 푹 꺼지는 폼 매트리스보다 탄탄한 바닥감을 선호하는 사용자에게 맞음'
    ],
    cautions: [
      '이케아 슈퍼싱글은 폭 120 × 길이 200cm로 국내 일반 슈퍼싱글 침대 프레임(110 × 200cm)보다 가로가 10cm 넓어 기존 한국 규격 프레임에 들어가지 않음',
      '가장 단단함 옵션은 옆으로 누워 자거나 체중이 가벼운 사용자에게 어깨·골반 배김이나 뻐근함을 줄 수 있어 매장 시착 후 강도 선택이 안전함'
    ],
    checks: [
      '규격 호환: 국내 110×200cm 침대 프레임이나 시트를 그대로 쓰려면 맞지 않으므로, 이케아 120×200cm 프레임·침구 또는 바닥 깔판 사용 여부를 먼저 확인할 것',
      '교환 정책·복원: 롤팩 압축 배송 특성상 개봉 후 완전 복원까지 최대 72시간 환기를 두고, 강도가 안 맞을 때를 대비해 이케아 매트리스 교환 조건을 확인할 것'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['ikea-neiden-bed', 'zinus-smartbase-frame', 'silent-waterproof-cover'],
    goodLine: '5존 포켓스프링과 24cm 두께로 흔들림 없이 허리를 단단하게 받쳐주는 가성비 독립 스프링 매트리스',
    checkLine: '국내 슈퍼싱글(110cm)보다 10cm 넓은 120×200cm 규격 차이 및 가장 단단함 강도의 옆잠 배김 체크',
    altName: '이케아 발레보그 (국내 110×200cm 프레임 호환이 필요하면 지누스·에몬스·슬로우 슈퍼싱글 비교)',
    altSearchKeyword: '이케아 발레보그 포켓스프링 매트리스',
    reviewPulse: {
      market: '이케아 코리아 · 수면 커뮤니티 · 오늘의집',
      ratingSummary: '30만 원대 허리 지지력·독립 스프링 흔들림 적음 호평 vs 규격 불일치·너무 단단한 착와감 지적',
      praised: '가장 단단함 모델이 허리를 꽉 잡아줘서 푹 꺼지는 느낌이 없음, 롤팩이라 원룸 계단·엘리베이터 반입이 편함',
      repeatedComplaint: '생각보다 너무 딱딱해 옆으로 자면 어깨가 아픔, 국내 슈퍼싱글 프레임이랑 폭 10cm가 안 맞아 당황함',
      trapNote: '커버 분리 세탁이 불가한 일체형 매트리스이므로 방수 커버와 매트리스 프로텍터를 처음부터 씌워 관리하는 것이 좋습니다'
    },
    deepSpecs: [
      { k: '규격 · 두께', v: '슈퍼싱글 120 × 200cm (국내 110cm와 상이) · 두께 24cm' },
      { k: '구조 · 강도', v: '5존 독립 포켓스프링 + 폼 레이어 · 단단함 / 가장 단단함' },
      { k: '반입 · 관리', v: '롤팩 압축 포장 · 커버 비분리(방수 프로텍터 필수)' }
    ],
    tierLadder: { budget: '지누스·슬로우 폼/하이브리드 110×200 (15만~25만 원대)', reference: '이케아 발레보그 24cm 5존 포켓스프링 (31.9만 원 · SS 120×200)' }
  },
  {
    id: 'ikea-nymane-floor-lamp',
    brand: 'IKEA',
    name: '이케아 뉘모네(NYMÅNE) 플로어스탠드/독서등',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '4.9만~6만 원대 (전구 별매)',
    chips: ['상·하단 듀얼 스폿 무드', '49,900원 모던 스틸 디자인', 'E26·GU10 전구 별매·관절 유격 체크'],
    oneLiner: '천장을 비추는 상단 간접등과 각도를 돌리는 하단 독서등 조합으로 소파·침대 옆 분위기를 살리기 좋지만, E26과 GU10 두 종류 전구를 따로 사야 하고 잦은 각도 조절 시 관절 헐거움이 생길 수 있습니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '49,900원 본체 가격에 매트한 무채색 스틸 디자인과 상·하단 2개 광원 조합을 갖춰 1인가구 거실·침실 분위기를 깔끔하게 잡아줌',
      '묵직한 원형 받침대(지름 약 32cm)로 전도 안정감이 있고, 하단 독서등 암을 돌려 원하는 책·침대 방향만 집중 조명할 수 있음'
    ],
    cautions: [
      '상단 메인등(E26)과 하단 독서등(GU10)의 소켓 규격이 서로 다르고 전구가 모두 미포함이라 두 규격 전구를 따로 맞춰 구매해야 함',
      '갓과 연결 관절을 자주 꺾고 돌리면 시간이 지나며 결합부 유격·덜그럭거림이 생길 수 있고, 지향성 갓 구조라 방 전체를 환하게 밝히는 주조명 대체로는 어두움'
    ],
    checks: [
      '전구 규격: 구매 시 E26 LED 전구 1개 + GU10 스폿 LED 전구 1개를 각각 전구색(2700~3000K)으로 함께 챙겨야 바로 점등 가능함',
      '공간 배치: 갓 지름(약 37cm)과 받침대 지름(32cm)이 생각보다 존재감이 있어 협소한 원룸 침대 틈새보다 소파 옆이나 여유 코너에 알맞음'
    ],
    tones: ['white-minimal', 'steel-modern', 'walnut-vintage'],
    styles: ['모던·스틸', '깔끔 미니멀', '감성 빈티지'],
    pairIds: ['ikea-lersta', 'ikea-lauters', 'ikea-tokabo'],
    goodLine: '상향 간접등과 하단 독서등을 한 기둥에 담아 49,900원에 거실·침실 분위기를 잡아주는 플로어스탠드',
    checkLine: 'E26·GU10 서로 다른 전구 2개 별도 구매 필요, 관절 반복 조절 시 유격 및 넓은 갓(37cm) 공간 차지 체크',
    altName: '이케아 뉘모네 플로어/독서등 (초슬림 1구 독서등만 필요하면 레르스타, 따뜻한 패브릭 갓은 라우테르스 비교)',
    altSearchKeyword: '이케아 뉘모네 플로어스탠드 독서등',
    reviewPulse: {
      market: '이케아 코리아 · 인테리어 블로그 · 오늘의집',
      ratingSummary: '모던한 스틸 디자인·듀얼 광원 분위기 호평 vs 전구 2종 별매·관절 유격·넓은 갓 크기 지적 공존',
      praised: '소파 옆에 두기만 해도 인테리어가 살아남, 받침대가 무거워 안정적이고 위아래 따로 비출 수 있어 실용적',
      repeatedComplaint: '전구 규격이 E26이랑 GU10으로 달라 따로 사야 해서 번거로움, 각도 조절 부위가 쓰다 보면 살짝 헐거워짐',
      trapNote: '이케아 뉘모네 시리즈 중 3등 스폿 모델은 GU10 3개를 쓰므로, 구입하려는 플로어스탠드·독서등(E26+GU10)과 모델 구성을 구분해 전구를 주문해야 합니다'
    },
    deepSpecs: [
      { k: '소켓 · 전구', v: '메인 상단 E26 1개 + 하단 독서등 GU10 1개 (전구 모두 별매)' },
      { k: '크기 · 코드', v: '받침 지름 약 32cm · 갓 지름 약 37cm · 코드 길이 약 2.0m' },
      { k: '조명 성격', v: '상향 간접광 + 하향 지향성 독서 보조광 (주조명 대체 불가)' }
    ],
    tierLadder: { budget: '이케아 레르스타 (2만 원대 1구 슬림 플로어 독서등)', reference: '이케아 뉘모네 플로어스탠드/독서등 (49,900원 · 상하 듀얼 광원)' }
  },
  {
    id: 'keychron-k2-he',
    brand: 'Keychron',
    name: '키크론(Keychron) K2 HE 무선 자석축(홀 이펙트) 키보드',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '22만~30만 원대 (할인·에디션별)',
    chips: ['75% 84키·게이트론 자석축', '2.4GHz·블루투스 3모드 무선', '무선 RGB 배터리·무게 체크'],
    oneLiner: '게이트론 더블레일 자석축의 래피드 트리거 반응성과 우드·콘크리트 포인트 디자인, 2.4GHz 무선을 모두 갖췄지만, 백라이트를 켜고 무선으로 쓰면 4,000mAh 배터리가 빠르게 닳고 무게가 묵직합니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '게이트론 마그네틱 자석축과 웹 기반 Keychron Launcher로 입력 지점(0.2~3.8mm)과 래피드 트리거를 세밀하게 조절할 수 있으며 흡음 구조로 타건감이 정갈함',
      '유선 USB-C·블루투스 5.1·전용 2.4GHz 무선 리시버를 모두 지원하고 측면 우드 패널·콘크리트 에디션 등 데스크테리어 어울림이 뛰어남'
    ],
    pairTips: [
      '무선 사용 시 RGB 백라이트를 끄거나 밝기를 낮추면 4,000mAh 배터리 충전 주기를 크게 늘릴 수 있음',
      '직구판과 달리 국내 정발본은 전파인증·1년 보증 A/S와 2.4GHz 동글 구성이 명확하므로 구매 전 유통 구분을 확인하는 편이 유리함'
    ],
    checks: [
      '무선 배터리 소모: 자석축 센서와 RGB 조명을 동시에 켜두고 무선으로 쓰면 일반 무선 기계식보다 충전 주기가 짧아짐',
      '설정·휴대성: 웹 기반 Launcher 작동 지점 설정이 낯설 수 있고 콘크리트 에디션 기준 약 1.74kg으로 휴대용보다 책상 고정형에 맞음'
    ],
    tones: ['walnut-vintage', 'steel-modern', 'oak-natural'],
    styles: ['모던·스틸', '감성 빈티지', '깔끔 미니멀'],
    pairIds: ['ergotron-lx-pro-arm', 'benq-screenbar-pro', 'logitech-mx-master-4'],
    goodLine: '정갈한 타건감과 2.4GHz 무선을 갖춘 우드·콘크리트 포인트 75% 자석축 키보드',
    checkLine: '무선 RGB 사용 시 빠른 배터리 소모와 20만 원대 중후반 가격·묵직한 무게 체크',
    altName: '키크론 K2 HE (초슬림 펜타그래프 풀배열은 B6 Pro, 일반 기계식 75%는 K2 Pro 비교)',
    altSearchKeyword: '키크론 K2 HE 무선 키보드',
    creatorPick: { source: '국내외 데스크테리어·키보드 리뷰 채널 다수 실사용 검증', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '키크론 공식스토어 · 다나와 · 해외 키보드 커뮤니티',
      ratingSummary: '자석축 반응성·무선 지원·디자인 호평 vs 무선 배터리 소모·높은 가격·무게 지적 공존',
      praised: '선 없는 자석축인데 타건감이 부드럽고 소리가 정갈함, 우드 측면 패널과 PBT 키캡 마감이 책상 분위기를 살려줌',
      repeatedComplaint: '무선으로 백라이트 켜두면 배터리가 금방 닳음, 정가 기준 가격 부담이 크고 무게가 무거워 들고 다니기 어려움',
      trapNote: '일반 기계식 스위치와 달리 호환되는 마그네틱 스위치 규격이 다르므로 스위치 교체 계획이 있다면 호환 목록을 먼저 확인해야 합니다'
    },
    deepSpecs: [
      { k: '배열 · 스위치', v: '75% 84키 · 게이트론 더블레일 자석축(핫스왑) · PBT 이중사출 키캡' },
      { k: '연결 · 기능', v: 'USB-C 유선 · 블루투스 5.1 · 2.4GHz 무선 · 래피드 트리거(0.2~3.8mm)' },
      { k: '배터리 · 설정', v: '4,000mAh 내장 배터리 · 웹 Keychron Launcher 지원' }
    ],
    tierLadder: { budget: '키크론 B6 Pro / K2 Pro (5만~10만 원대)', reference: '키크론 K2 HE (22만~30만 원대 · 무선 자석축)' }
  },
  {
    id: 'karcher-sc1-multi-up',
    brand: 'KARCHER',
    name: '카처(KÄRCHER) SC 1 멀티 앤 업 4-in-1 스팀청소기',
    category: '집청소·세탁',
    verdict: 'WARN',
    priceTier: '15만 원대 (코스트코·공식몰 기준)',
    chips: ['30초 예열·핸디/밀대 4-in-1', '셀프 스탠딩·1.2~1.5kg 경량', '200ml 물통·유선·마루 코팅 주의'],
    oneLiner: '30초 만에 예열되는 4-in-1 구조로 주방 찌든 때부터 바닥 살균까지 가볍게 꺼내 쓰기 좋지만, 200ml 작은 물통과 5m 유선 제약·열에 약한 원목마루 변형 주의가 필요합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '약 30초 초고속 예열과 핸디형·바닥 밀대 겸용 4-in-1 구성(3단 무게중심 조절)으로 주방·욕실 틈새와 바닥 살균을 한 대로 처리함',
      '약 1.2~1.5kg 가벼운 본체에 셀프 스탠딩 자립과 분리형 물통(사용 중 물 보충·석회 제거 카트리지)이 들어가 보관이 간편함'
    ],
    cautions: [
      '물탱크 용량이 200ml로 작아 넓은 거실과 방 전체를 한 번에 밀려면 중간에 1~2회 이상 물을 채워야 하고, 5m 유선 코드라 콘센트 이동이 필요함',
      '스팀 버튼을 계속 누르는 구조라 장시간 사용 시 손가락 피로가 쌓일 수 있으며, 열과 습기에 약한 원목·코팅 마루에는 변형 위험이 있어 재질 확인이 필수임'
    ],
    checks: [
      '바닥재 호환: 강화마루·타일·베란다 위주 활용에 알맞으며 왁스 코팅이나 무른 원목 마루는 고온 스팀으로 들뜰 수 있으니 제조사 안내를 먼저 확인할 것',
      '용도 구분: 30평대 이상 전체 바닥을 한 번에 닦는 용도라면 대용량 1L 물탱크를 갖춘 캐니스터형 스팀청소기(SC 2·SC 3)와 비교할 것'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['karcher-sc2-steam', 'karcher-se3-compact-spot', '3m-scotch-dust-mop'],
    goodLine: '30초 예열과 4-in-1 핸디·밀대 겸용, 셀프 스탠딩으로 필요할 때 바로 꺼내 쓰는 스팀청소기',
    checkLine: '200ml 작은 물통 용량과 5m 유선 코드 이동, 원목·코팅 마루 고온 스팀 변형 주의 체크',
    altName: '카처 SC 1 멀티 앤 업 (대용량 바닥 연속 청소가 많으면 카처 SC 2·SC 3 비교)',
    altSearchKeyword: '카처 SC 1 멀티 앤 업 스팀청소기',
    reviewPulse: {
      market: '한국카처 공식몰 · 코스트코 · 다나와',
      ratingSummary: '30초 빠른 예열·가벼운 무게·자립 보관 호평 vs 200ml 짧은 사용시간·손가락 피로·유선 불편 지적',
      praised: '예열이 30초라 기다리지 않고 바로 주방 후드랑 욕실 타일을 닦아냄, 세워둘 수 있고 가벼워 손목 부담이 적음',
      repeatedComplaint: '물통이 200ml라 집 전체를 밀면 물을 자주 보충해야 함, 버튼을 계속 잡고 있어야 해 오래 쓰면 손가락이 뻐근함',
      trapNote: '세제 없이 고온 스팀으로 살균하는 방식이지만 찌든 기름때나 석회 물때가 두껍다면 먼저 불린 뒤 닦아야 바닥 코팅 손상을 줄일 수 있습니다'
    },
    deepSpecs: [
      { k: '예열 · 출력', v: '약 30초 초고속 예열 · 1,300W · 3단 하중 조절 · 셀프 스탠딩' },
      { k: '물통 · 전선', v: '200ml 분리형 물통(사용 중 보충 가능) · 전선 길이 5m' },
      { k: '무게 · 관리', v: '본체 약 1.2~1.5kg · 석회 제거 카트리지 탑재' }
    ],
    tierLadder: { budget: '카처 SC 1 멀티 앤 업 (15만 원대 · 30초 예열 4-in-1)', reference: '카처 SC 2 / SC 3 디럭스 (1L 대용량 바닥 연속 스팀)' }
  },
  {
    id: 'parodontax-daily-gumcare',
    brand: 'GSK',
    name: 'GSK 파로돈탁스 데일리 검케어 · 쿨링 민트 치약 (1,400ppm)',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '개당 5천~7천 원대 (6개입 2만 후반~3만 대)',
    chips: ['1,400ppm 고불소 리뉴얼', '탄산수소나트륨 플라그 관리', '짭조름한 맛·적은 거품 호불호'],
    oneLiner: '탄산수소나트륨 포뮬러와 1,400ppm 고불소 리뉴얼로 잇몸 출혈 완화와 충치 예방을 함께 잡았지만, 특유의 짭조름한 맛과 적은 거품 때문에 처음 쓸 때 적응이 필요합니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '탄산수소나트륨 성분이 잇몸 경계 플라그 결합 구조를 느슨하게 풀어 칫솔질로 잇몸 붓기·출혈 관리를 돕고 양치 후 치아 표면이 개운함',
      '기존 923ppm에서 1,400ppm 고불소(플루오르화나트륨)로 개편돼 잇몸 케어와 충치 예방을 하나의 치약으로 해결할 수 있음'
    ],
    pairTips: [
      '특유의 짠맛이 부담스럽다면 허브·스파이시 향이 강한 오리지널 계열보다 청량감을 높인 쿨링 민트 검케어부터 시작하는 편이 적응하기 쉬움',
      '부드러운 Curen 극세모 칫솔과 함께 쓰면 출혈이 잦은 잇몸을 문지르며 자극하는 부담을 한층 줄일 수 있음'
    ],
    checks: [
      '맛·거품 적응: 달콤하고 풍성한 거품이 나는 일반 치약과 달리 짭조름하고 거품이 적어 초기 사용감 호불호가 뚜렷함',
      '고불소 주의: 1,400ppm 고불소 제품이므로 12세 미만 어린이는 전문가 상담이 필요하며 성인도 양치 후 잔여물을 충분히 헹궈야 함'
    ],
    tones: ['white-minimal', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['curaprox-5460-brush', 'sensodyne-sensitivity-gum', 'waterpik-cordless-flosser'],
    goodLine: '탄산수소나트륨 플라그 제거와 1,400ppm 고불소를 함께 담은 잇몸·충치 겸용 치약',
    checkLine: '특유의 짭조름한 소금·약품 맛과 적은 거품, 일반 치약 대비 높은 개당 단가 체크',
    altName: 'GSK 파로돈탁스 데일리 검케어 (시린이 동시 완화가 우선이면 센소다인 센서티비티 앤 검케어 비교)',
    altSearchKeyword: '파로돈탁스 데일리 검케어 1400ppm',
    reviewPulse: {
      market: '헤일리온 공식몰 · 다나와 · 뷰티/구강 리뷰',
      ratingSummary: '잇몸 피 멈춤·뽀득한 개운함 호평 vs 짭조름한 맛·적은 거품·가격대 지적 공존',
      praised: '양치할 때마다 잇몸에서 피가 났는데 꾸준히 쓰니 확연히 줄어듦, 1400ppm 고불소로 바뀌어 충치 치약 따로 안 써도 돼서 좋음',
      repeatedComplaint: '처음 쓸 때 짜고 약 같은 맛이 낯설어 적응하는 데 며칠 걸림, 거품이 적어 양치한 느낌이 덜하고 묶음 사야 단가가 맞음',
      trapNote: '과거 재고나 직구 구형은 불소 923ppm 표기인 경우가 있으므로 충치 예방 고불소 사양을 원한다면 1,400ppm 리뉴얼 표시를 확인해야 합니다'
    },
    deepSpecs: [
      { k: '유효 성분', v: '탄산수소나트륨(소디움 바이카보네이트) · 플루오르화나트륨(불소 1,400ppm)' },
      { k: '라인업 구분', v: '데일리 검케어(담백 민트·스파이시) / 쿨링 민트 검케어(강한 청량감)' },
      { k: '사용 주의', v: '12세 미만 어린이 전문가 상담 · 6개입 묶음 구매 시 단가 절감' }
    ],
    tierLadder: { budget: '일반 마트 불소 치약 (2천~3천 원대 · 잇몸 플라그 특화 아님)', reference: '파로돈탁스 데일리·쿨링 민트 검케어 (개당 5천~7천 원대 · 1,400ppm)' }
  },
  {
    id: 'carepod-x55v-cube-pro',
    brand: 'CAREPOD',
    name: '케어팟(CAREPOD) 큐브 프로 X55V 스마트 IoT 저온가열 복합식 가습기',
    category: '소형가전·주방',
    verdict: 'PASS',
    priceTier: '27만~29만 원대 (스탠드 세트 35만~37만 대)',
    chips: ['4.2L 포스코 304 통스텐', '40℃ 저온가열·앱 IoT 제어', '본체 습도 미표시·저수위 잔수 체크'],
    oneLiner: '3초 분리 4.2L 포스코 304 스텐 수조와 화상 걱정 없는 약 40℃ 저온가열에 스마트폰 IoT 원격 제어까지 더했지만, 본체에 현재 습도 숫자가 뜨지 않고 약 1L 미만 잔수를 남기고 멈춥니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '4.2L 포스코 304 전해연마 스테인리스 수조가 통째로 분리돼 식기세척기·열탕 소독이 가능하며 70~75℃ 자동 살균과 약 40℃ 안전 저온가열을 지원함',
      '기존 X50V에 스마트폰 앱 IoT 연동이 추가돼 외출 중 실내 습도 확인, 귀가 전 원격 가습 및 살균 예약이 편리하고 최대 소비전력도 약 150W 수준으로 낮음'
    ],
    pairTips: [
      '본체 디스플레이에 현재 습도 숫자가 직접 표시되지 않으므로 침대나 책상 옆에 작은 디지털 온습도계를 함께 두면 습도 확인이 훨씬 수월함',
      '바닥 분무 젖음이 신경 쓰인다면 전용 스탠드 높이로 올려 바닥과 가습 영역을 띄워 사용하는 편이 안정적임'
    ],
    checks: [
      '체감 용량·표시: 과열 방지 안전상 약 1L 미만 잔수가 남으면 먼저 멈춰 4.2L 전부 분무되지는 않으며, 본체 자체 숫자 습도 표시는 없음',
      '소음·연동: 초음파 복합 구조라 침실에 따라 미세한 물방울 소리가 들릴 수 있고 와이파이 초기 연동·연결 끊김 후기가 일부 보고됨'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['carepod-x50v-humidifier', 'carepod-stainless-humidifier', 'xiaomi-smart-air-6'],
    goodLine: '통스텐 열탕 세척과 약 40℃ 안전 저온가열, 스마트폰 앱 IoT 원격 제어를 갖춘 복합식 가습기',
    checkLine: '본체 습도 숫자 미표시와 안전상 잔수 남김 차단, 미세 물방울 소리·와이파이 연결 체크',
    altName: '케어팟 큐브 프로 X55V (앱 연동이 필요 없으면 실속형 X50V 비교)',
    altSearchKeyword: '케어팟 큐브 프로 X55V',
    creatorPick: { source: '국내 살림·육아 가전 비교 채널 다수 실사용 검증', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '케어팟 공식몰 · 네이버 브랜드스토어 · 노써치',
      ratingSummary: '통스텐 세척·화상 예방 저온가열·앱 제어 호평 vs 습도 숫자 미표시·잔수 차단·미세 소음 지적',
      praised: '밥솥 솥처럼 스텐 수조만 쏙 빼서 닦으니 물때 스트레스가 사라짐, 집에 가기 전에 앱으로 미리 틀고 살균까지 돌릴 수 있어 편함',
      repeatedComplaint: '본체에 현재 습도 숫자가 안 나와서 답답함, 물이 꽤 남았는데도 저수위 차단으로 멈추고 간혹 와이파이 연동이 풀림',
      trapNote: '100℃ 고온 끓임 가습기와 달리 초음파+저온가열 복합 방식이므로 완전히 물소리 없는 무소음을 기대하면 체감 소음이 다를 수 있습니다'
    },
    deepSpecs: [
      { k: '용량 · 소재', v: '4.2L 수조 · 포스코 304 전해연마 스테인리스 · 최대 분무량 440cc' },
      { k: '가습 · 살균', v: '초음파 29W + 저온가열(약 40℃ 미스트) · 70~75℃ 자동 살균(최대 150W)' },
      { k: '제어 · 구성', v: '스마트폰 앱 IoT 원격 제어 · 단품 / 전용 스탠드 세트 구분' }
    ],
    tierLadder: { budget: '케어팟 X50V (20만 후반~30만 초 · 앱 미지원 저온가열)', reference: '케어팟 큐브 프로 X55V (27만~29만 원대 · IoT 앱 제어)' }
  },
  {
    id: 'ikea-listerby-coffee-table',
    brand: 'IKEA',
    name: '이케아 리스테르뷔(LISTERBY) 원목 무늬목 커피테이블',
    category: '식탁·주방·생활',
    verdict: 'WARN',
    priceTier: '24만~29만 원대 (직사각 249,000원)',
    chips: ['참나무 무늬목+원목 다리', '하단 살대 선반 수납', '물컵 자국·무늬목 찍힘 주의'],
    oneLiner: '허니콤 종이 심재인 라크 테이블의 확실한 상위 대안으로 둥근 모서리와 원목 다리·하단 살대 선반이 탄탄하지만, 상판은 무늬목 마감이라 물기·열기 방치 시 자국이 남고 선반 틈새 유격 체크가 필요합니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '속이 빈 라크 테이블과 달리 파티클보드 위 천연 참나무·너도밤나무 무늬목 상판과 원목 다리를 써서 묵직하고 내구성과 인테리어 완성도가 높음',
      '모서리가 둥글게 마감돼 좁은 동선에서도 부딪힘 부담이 적고, 하단 살대형 선반에 리모컨·책·트레이를 깔끔하게 수납할 수 있음'
    ],
    cautions: [
      '원목 다리와 달리 상판 표면은 무늬목(Veneer) 마감이라 뜨거운 냄비나 물기 맺힌 찬 컵을 그대로 올려두면 얼룩·변색이 남기 쉽고 날카로운 충격에 찍힐 수 있음',
      '하단 살대 선반 틈새로 스마트폰이나 얇은 리플렛이 빠지기 쉽고, 조립 체결 상태에 따라 하단 선반이나 프레임 유격·접합부 이음새가 눈에 띌 수 있음'
    ],
    checks: [
      '치수·형태 선택: 직사각형(140×60×45cm)과 원형(지름 90×37cm) 간 소파 앞 통로 여유폭(최소 45cm 이상)을 먼저 재고 고를 것',
      '표면 보호: 식사나 홈카페 겸용으로 쓸 계획이라면 코스터(컵받침)와 테이블 매트 사용을 습관화할 것'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'white-minimal'],
    styles: ['포근 내추럴', '감성 빈티지', '깔끔 미니멀'],
    pairIds: ['ikea-lack-table', 'ikea-ekedalen', 'washable-short-carpet'],
    goodLine: '라크의 종이 심재 아쉬움을 채워주는 둥근 모서리 무늬목 상판·원목 다리·하단 선반 커피테이블',
    checkLine: '상판 무늬목 물컵·열기 자국 주의(코스터 필수)와 하단 살대 틈새·조립 유격 체크',
    altName: '이케아 리스테르뷔 (1~2만 원대 초경량 임시 테이블은 라크 비교)',
    altSearchKeyword: '이케아 리스테르뷔 커피테이블',
    reviewPulse: {
      market: '이케아 코리아 · 해외 인테리어 리뷰 · 유튜브',
      ratingSummary: '고급스러운 북유럽 우드 감성·튼튼한 하중 호평 vs 무늬목 얼룩 민감·하단 선반 틈새 지적 공존',
      praised: '라크 쓰다가 넘어오니 무게감과 마감 분위기가 완전히 다름, 모서리가 둥글어 부딪혀도 덜 아프고 하단 선반이 실용적',
      repeatedComplaint: '물기 있는 컵을 받침 없이 뒀다가 자국이 남음, 하단 선반 살대 간격이 넓어 작은 물건이 빠지거나 조립 후 살짝 흔들림',
      trapNote: '겉보기에 전체 원목처럼 보여도 상판은 천연 무늬목 마감 제품이므로 물걸레 방치나 뜨거운 그릇 직올림을 피해야 오래 씁니다'
    },
    deepSpecs: [
      { k: '규격 · 형태', v: '직사각 140 × 60 × 45cm (249,000원) / 원형 지름 90 × 37cm' },
      { k: '소재 · 구조', v: '천연 참나무·너도밤나무 무늬목 상판 + 원목 다리 + 하단 살대 선반' },
      { k: '관리 · 주의', v: '코스터·매트 사용 권장 · 접합부 이음새·조립 수평 확인' }
    ],
    tierLadder: { budget: '이케아 라크 보조테이블 (1만~3만 원대 · 종이 벌집 심재)', reference: '이케아 리스테르뷔 커피테이블 (24만~29만 원대 · 무늬목+원목 다리)' }
  },
  {
    id: 'muji-wall-mounted-shelf',
    brand: 'MUJI',
    name: '무인양품(MUJI) 벽에 붙이는 가구 선반 (44cm · 88cm)',
    category: '수납·행거',
    verdict: 'WARN',
    priceTier: '2.5만~5.5만 원대 (44cm·88cm 및 수종별)',
    chips: ['석고보드 핀 무타공급 흉터', '브래킷 숨김 미니멀 디자인', '3kg 하중 제한·콘크리트 불가'],
    oneLiner: '나사 타공 없이 전용 핀으로 석고보드 벽에 브래킷 없이 깔끔하게 걸 수 있어 전월세에 인기지만, 내하중이 3kg으로 엄격히 제한되고 콘크리트 벽에는 기본 핀 설치가 불가능합니다.',
    specs: { dust: 2, deposit: 2, trouble: 2 },
    pros: [
      '전용 핀을 교차 고정해 벽지 손상이 압정 구멍 수준으로 작고, 동봉된 종이 가이드 덕분에 혼자서도 약 20~30분 안에 위치 맞춤이 가능함',
      '선반 받침 훅이 선반 뒤로 숨겨지는 구조에 오크재·월넛재 천연목 무늬 마감(천판 19mm)이라 벽면 포인트 연출이 깔끔함'
    ],
    cautions: [
      '44cm·88cm 규격 모두 내하중이 최대 3kg으로 제한되어 책이나 무거운 화분을 올리면 처지거나 벽에서 핀이 빠질 위험이 큼 (소품·향수·가벼운 액자 전용)',
      '석고보드 벽 전용 설계라 콘크리트 벽이나 석고보드 바로 뒤가 합판·콘크리트로 막힌 벽면에서는 기본 핀이 들어가지 않아 설치할 수 없음'
    ],
    checks: [
      '벽 재질 확인: 설치할 벽을 두드려 텅 빈 석고보드인지 먼저 확인하고, 콘크리트 벽이라면 별도 나사 타공이나 스탠드형 선반으로 선회할 것',
      '1회 위치 확정: 핀을 잘못 박아 빼내면 석고보드 구멍이 커져 재고정력이 떨어지므로 스마트폰 수평계로 종이 가이드를 정확히 붙인 뒤 작업할 것'
    ],
    tones: ['oak-natural', 'walnut-vintage', 'white-minimal'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['muji-pp-drawer', 'muji-steel-unit-shelf', 'daiso-kkokkopin'],
    goodLine: '석고보드 벽에 작은 핀 구멍만으로 받침대 없이 깔끔하게 거는 오크·월넛 벽선반',
    checkLine: '최대 3kg 소품 전용 하중 제한과 콘크리트 벽 설치 불가, 핀 재설치 어려움 체크',
    altName: '무인양품 벽에 붙이는 가구 선반 (책·무거운 수납이 필요하면 바닥형 스틸 유닛 선반 비교)',
    altSearchKeyword: '무인양품 벽에 붙이는 가구 선반',
    creatorPick: { source: '자취·원룸 인테리어 채널 다수 추천', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '무인양품 코리아 · 블로그 · 인테리어 커뮤니티',
      ratingSummary: '전세 벽 훼손 최소화·군더더기 없는 마감 호평 vs 3kg 낮은 내하중·벽 재질 제약 지적 공존',
      praised: '선반 지지대가 겉에 안 보여서 공중에 뜬 것처럼 깔끔함, 압정 구멍 정도라 이사할 때 부담이 적고 종이 가이드가 편함',
      repeatedComplaint: '콘크리트 벽인 줄 모르고 샀다가 핀이 안 들어가 낭패를 봄, 하중이 3kg이라 가벼운 소품만 올려야 함',
      trapNote: '이케아 모스란다 벽선반처럼 무거운 액자 여러 개나 책을 올리는 용도가 아니므로, 실물 벽 재질과 3kg 제한을 꼭 먼저 확인해야 합니다'
    },
    deepSpecs: [
      { k: '규격 · 무게', v: '폭 44 × 깊이 12 × 높이 10cm (약 1.2kg) / 폭 88cm (약 2.4kg) · 천판 19mm' },
      { k: '내하중 · 소재', v: '최대 3kg (소품 전용) · 천연목 화장 섬유판(오크재·월넛재 등)' },
      { k: '설치 조건', v: '석고보드 벽 전용 핀 고정 방식 (콘크리트·합판 밀착 벽 불가)' }
    ],
    tierLadder: { budget: '무인양품 벽선반 44cm (약 2.5만~3.5만 원대 · 3kg)', reference: '무인양품 벽선반 88cm / 스틸 유닛 선반 (4.5만~5.5만 대 / 30kg 바닥형)' }
  },
  {
    id: 'logitech-mx-keys-mini',
    brand: 'Logitech',
    name: '로지텍(Logitech) MX Keys Mini 무선 팬터그래프 키보드',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '11만~13만 원대 (정가 149,000원)',
    chips: ['506g 메탈·296mm 미니', '근접감지 스마트 백라이트', '높이조절 다리·볼트 동글 별매'],
    oneLiner: '296mm 콤팩트 폭과 506g 메탈 바디, 손가락 끝이 감기는 오목한 팬터그래프 키감에 최대 3대 멀티페어링을 지원하지만, 각도 조절 다리와 Logi Bolt 수신기가 빠졌고 방향키 상하 크기가 절반으로 작습니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '가로 295.99mm 텐키리스 구조라 마우스 이동 폭이 넓어져 어깨 부담이 적고, 506g 메탈 프레임이 타이핑 시 책상 위에서 밀리지 않고 단단히 받쳐줌',
      '손이 다가가면 켜지는 스마트 백라이트와 최대 3대 이지스위치, USB-C 충전을 지원하며 국내 정발본은 한글 정각 인쇄와 1년 A/S가 제공됨'
    ],
    pairTips: [
      '백라이트를 켜두면 완충 후 약 10일, 백라이트를 끄면 최대 5개월까지 사용할 수 있어 낮에는 조명을 끄고 쓰면 충전 빈도가 크게 줄어듦',
      '기본 구성에 Logi Bolt 수신기가 빠져 있으므로 블루투스 간섭이 잦은 데스크톱 환경에서는 수신기 별도 구매나 기존 호환 동글 연결을 고려할 것'
    ],
    checks: [
      '배열·각도 적응: 상하 방향키 크기가 절반이라 문서 이동이 많은 작업은 적응이 필요하고, 바닥 높이 조절 다리가 없어 경사를 높이려면 별도 팜레스트가 편함',
      '버전 선택: 맥 전용(Mac)과 윈도우·맥 겸용 공용 모델이 나뉘어 판매되므로 사용 기기 OS와 한글 각인 정발 여부를 먼저 확인할 것'
    ],
    tones: ['white-minimal', 'steel-modern', 'butter-pastel'],
    styles: ['깔끔 미니멀', '모던·스틸', '컬러 포인트'],
    pairIds: ['logitech-mx-master-3s', 'logitech-mx-master-4', 'logitech-pebble-k380s'],
    goodLine: '묵직한 506g 메탈 바디와 조용한 팬터그래프 키감, 스마트 백라이트를 갖춘 296mm 미니 무선 키보드',
    checkLine: '각도 조절 다리와 Logi Bolt 수신기 미포함, 작은 상하 방향키 크기 및 맥·공용 버전 구분 체크',
    altName: '로지텍 MX Keys Mini (가성비 경량 모델은 K380s, 숫자패드 포함은 키크론 B6 Pro 비교)',
    altSearchKeyword: '로지텍 MX Keys Mini 정발',
    creatorPick: { source: '국내외 IT·데스크테리어 유튜브 채널(주연 등) 실사용 리뷰 검증', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '로지텍 공식몰 · 다나와 · 쿠팡',
      ratingSummary: '쫀득한 팬터그래프 타건감·공간 절약 호평 vs 작은 방향키·높이조절 부재·가격대 지적',
      praised: '오목한 키캡에 손끝이 착 감기고 타건 소음이 적어 사무실·밤 작업에 좋음, 506g 무게감 덕분에 타이핑이 안정적임',
      repeatedComplaint: '상하 방향키가 반쪽이라 오타가 자주 남, 각도 조절 받침대가 없고 Logi Bolt 수신기까지 별매라 정가가 비싸게 느껴짐',
      trapNote: '유니파잉(Unifying) 구형 수신기와는 호환되지 않는 Logi Bolt 규격이며, 병행 직구 제품은 한글 각인과 국내 1년 보증에서 제외됩니다'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '295.99 × 131.95 × 20.97mm · 약 506g · 텐키리스 팬터그래프' },
      { k: '배터리 · 백라이트', v: 'USB-C 충전 · 백라이트 켜면 최대 10일 / 끄면 최대 5개월' },
      { k: '연결 · 옵션', v: '블루투스 LE(3대 멀티페어링) · Logi Bolt 수신기 별매 · 맥/공용 구분' }
    ],
    tierLadder: { budget: '로지텍 페블 키즈 2 K380s (3만~4만 원대 · 경량 실속형)', reference: '로지텍 MX Keys Mini (11만~13만 원대 · 메탈 바디·스마트 백라이트)' }
  },
  {
    id: 'philips-sth3020-steamer',
    brand: 'PHILIPS',
    name: '필립스(PHILIPS) 3000 시리즈 접이식 핸디형 스팀다리미 (STH3010 · STH3020)',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '3만 원대 후반~4만 원대',
    chips: ['접이식·약 30초 예열', '분리형 120ml·금속 열판', '버튼 고정 없음·1~2벌용 체크'],
    oneLiner: '손잡이가 접혀 서랍에 쏙 들어가고 30초 만에 예열돼 출근 전 셔츠 1~2벌 구김을 빠르게 펴기 좋지만, 120ml 물통 용량과 버튼 연속 누름 구조·셀프 스탠딩 불가 점은 참고해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '접이식 손잡이와 약 700g대 가벼운 무게 덕분에 좁은 옷장이나 여행 가방에 넣기 쉽고, 약 30초 예열과 항온 금속 열판으로 얇은 셔츠·블라우스를 태울 걱정 없이 다림질함',
      '120ml 물탱크가 본체에서 완전히 분리되어 급수·배수와 내부 물기 건조 관리가 간편함'
    ],
    pairTips: [
      '전용 보관 파우치는 주로 STH3020 구성에 포함되고 STH3010은 기본 본체 위주인 경우가 많으므로 구매 전 옵션 구성품을 확인하는 편이 좋음',
      '수돗물 석회질이 신경 쓰인다면 사용 후 남은 물을 꼭 비우고 가끔 정제수를 섞어 쓰면 스팀 구멍 막힘을 예방할 수 있음'
    ],
    checks: [
      '스팀 용량·체력: 1000W·분당 최대 20g 출력과 120ml 물통은 1~2벌 데일리 케어에 맞으며, 두꺼운 겨울 코트나 리넨 깊은 주름에는 스팀 파워가 부족함',
      '사용 편의성: 연속 스팀 버튼 잠금 기능과 바닥에 바로 세워두는 셀프 스탠딩이 없어 중간에 내려놓을 땐 열판 방향을 피해 뉘어 두어야 함'
    ],
    tones: ['white-minimal', 'butter-pastel'],
    styles: ['깔끔 미니멀', '컬러 포인트'],
    pairIds: ['karcher-sc1-multi-up', 'downy-indoor-dry-softener', 'fiji-power-sheet'],
    goodLine: '접이식 휴대성과 30초 예열, 분리형 물통으로 외출 전 셔츠 1~2벌을 간편하게 다리는 핸디 스팀다리미',
    checkLine: '120ml 작은 물통과 연속 분사 버튼 고정 부재, 셀프 스탠딩 불가 및 두꺼운 의류 주름 한계 체크',
    altName: '필립스 3000 시리즈 STH3020 (두꺼운 아우터·다량 다림질은 스탠드형·고출력 스팀다리미 비교)',
    altSearchKeyword: '필립스 STH3020 핸디 스팀다리미',
    creatorPick: { source: '노써치 가성비 핸디형 스팀다리미 추천 및 실사용 리뷰', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '필립스 공식몰 · 쿠팡 · 노써치',
      ratingSummary: '빠른 30초 예열·접이식 보관·금속 열판 호평 vs 작은 물통·버튼 피로·자립 불가 지적',
      praised: '아침에 코드 꽂고 30초면 바로 쓸 수 있어 출근 준비가 빨라짐, 접으면 작아져서 자취방 서랍 보관이 편함',
      repeatedComplaint: '물통이 120ml라 옷 두 벌만 다려도 물이 떨어짐, 버튼을 계속 누르고 있어야 하고 바닥에 세워둘 수 없어 불편함',
      trapNote: '1000W 출력의 휴대·경량 특화 모델이므로 여러 벌 몰아 다림질하거나 정장 바지 칼주름을 잡는 용도에는 맞지 않습니다'
    },
    deepSpecs: [
      { k: '출력 · 예열', v: '1,000W · 약 30초 예열 · 연속 스팀 분당 최대 20g' },
      { k: '물통 · 무게', v: '120ml 분리형 물통 · 약 700g대 · 접이식 손잡이' },
      { k: '열판 · 구분', v: '항온 금속 열판 · STH3020(파우치 포함 구성 다수) / STH3010(기본형)' }
    ],
    tierLadder: { budget: '필립스 STH3010/STH3020 (3만 후반~4만 원대 · 접이식 경량)', reference: '1800~2000W 고출력 핸디·스탠드형 (8만 원대 이상 · 대용량 연속 다림질)' }
  },
  {
    id: 'kent-original-ultrasoft-brush',
    brand: 'KENT',
    name: '켄트(KENT) 오리지널 · 컴팩트 초극세모 칫솔',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '개당 2천~3천 원대 (6개입 1.7만~1.9만 대)',
    chips: ['0.01mm PBT 초극세모', '오리지널·컴팩트 헤드 선택', '강한 양치 시 모 빠른 벌어짐 체크'],
    oneLiner: '0.01mm 가느다란 초극세모가 잇몸 자극을 줄이면서 치아 사이 틈새를 부드럽게 닦아주지만, 모가 부드러운 만큼 강한 힘으로 양치하면 1~2주 만에 모가 벌어지고 빳빳한 개운함은 덜합니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '끝이 0.01mm로 가늘게 가공된 PBT 초극세모가 잇몸을 찌르지 않아 양치 시 피가 나거나 시린 잇몸을 가진 사람도 부담 없이 쓸 수 있음',
      '치아를 넓게 감싸는 오리지널(클래식)과 어금니 안쪽까지 세밀하게 닿는 컴팩트 헤드 두 가지로 구강 크기에 맞춰 선택 가능함'
    ],
    pairTips: [
      '초극세모는 힘을 빼고 연필 잡듯 가볍게 쥐어 잇몸에서 치아 방향으로 쓸어내려야 칫솔모가 쉽게 눕지 않음',
      '단품보다 쿠팡·올리브영·컬리 등의 6개입 또는 12개입 멀티 세트를 활용하면 개당 1,500~2,500원대까지 단가를 낮출 수 있음'
    ],
    checks: [
      '모 벌어짐 주기: 미세모 특성상 좌우로 세게 문지르는 습관이 있으면 수명이 급격히 짧아지므로 3~4주 주기의 정기 교체가 필수임',
      '세정 취향: 빳빳한 모로 강하게 닦이는 개운함을 원한다면 너무 부드러워 밋밋하게 느껴질 수 있음'
    ],
    tones: ['white-minimal', 'oak-natural', 'butter-pastel'],
    styles: ['깔끔 미니멀', '포근 내추럴', '컬러 포인트'],
    pairIds: ['curaprox-5460-brush', 'parodontax-daily-gumcare', 'sus304-toothbrush-holder'],
    goodLine: '0.01mm 초극세모로 민감한 잇몸 자극을 줄이고 오리지널·컴팩트 헤드를 고르는 가성비 프리미엄 칫솔',
    checkLine: '부드러운 모 특성상 강한 양치질 시 빠른 벌어짐(3~4주 교체)과 빳빳한 세정감 부족 체크',
    altName: '켄트 초극세모 칫솔 (더 촘촘한 벨벳 탄성은 큐라프로스 CS 5460 · CS 12460 비교)',
    altSearchKeyword: '켄트 오리지널 초극세모 칫솔',
    reviewPulse: {
      market: '올리브영 · 마켓컬리 · 쿠팡',
      ratingSummary: '부드러운 잇몸 마사지감·치간 침투력 호평 vs 빠른 모 벌어짐·약한 세정감 호불호',
      praised: '잇몸이 약해 일반 칫솔 쓰면 아팠는데 피가 덜 나고 부드러움, 컴팩트 헤드가 어금니 구석까지 잘 들어감',
      repeatedComplaint: '조금만 세게 닦아도 칫솔모가 금방 벌어져 교체 주기가 빠름, 뻣뻣하게 박박 닦이는 느낌은 부족함',
      trapNote: '같은 초극세모라도 오리지널은 헤드가 커서 작은 입엔 어금니 끝이 불편할 수 있으니 구강이 작다면 컴팩트 헤드를 고르는 편이 좋습니다'
    },
    deepSpecs: [
      { k: '모 굵기 · 소재', v: '0.01mm 초극세 이중미세모 · PBT 소재' },
      { k: '헤드 옵션', v: '오리지널(넓은 기본 헤드) / 컴팩트(작은 세밀 헤드)' },
      { k: '권장 교체', v: '힘 빼고 회전법 양치 권장 · 약 3~4주마다 교체' }
    ],
    tierLadder: { budget: '켄트 초극세모 6개입 세트 (개당 2천~3천 원대)', reference: '큐라프로스 CS 5460 / CS 12460 벨벳 (개당 7천~1.2만 원대 · 고밀도 Curen 모)' }
  },
  {
    id: 'ikea-tillreda-induction',
    brand: 'IKEA',
    name: '이케아 틸레다(TILLREDA) 휴대용 1구 인덕션레인지',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '5만~6만 원대 (공식몰 59,900원 기준)',
    chips: ['5.9만 원 2000W 1구', '폭 27cm·2.4kg 걸이 보관', '쿨링팬 소음·고주파·단독 콘센트 필수'],
    oneLiner: '59,900원 가격에 2,000W 고화력과 폭 27cm·2.4kg 콤팩트 크기로 좁은 주방 화구를 늘리기 좋지만, 작동 중과 종료 후 쿨링팬 소음이 크고 2,000W 고출력이라 벽면 단독 콘센트 연결이 안전합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '폭 27 × 깊이 30.5 × 높이 6.2cm, 무게 2.4kg으로 작고 뒷면 걸이 핸들이 있어 안 쓸 때 벽이나 수납장 안에 치워 주방 조리대를 넓게 쓸 수 있음',
      '최대 2,000W 출력으로 물 끓이기와 볶음 조리가 빠르고 일반 가구와 달리 이케아 소형가전 2년 품질보증이 적용됨'
    ],
    cautions: [
      '내부 열을 식히는 쿨링팬 소음이 조용한 원룸에선 꽤 크게 들리며, 조리를 끄고 나서도 팬이 한동안 돌기 때문에 바로 플러그를 뽑으면 열 방출이 안 됨',
      '2,000W 고전력 제품이라 일반 멀티탭에 다른 가전과 함께 꽂으면 차단기가 내려가거나 과열 위험이 있어 벽면 콘센트에 단독으로 연결해야 함'
    ],
    checks: [
      '용기·터치 확인: 자석이 붙는 인덕션 전용 냄비·팬만 작동하며 바닥 두께에 따라 고주파 소리가 날 수 있고, 상판에 물기가 튀면 터치 버튼이 오작동함',
      '화이트 관리: 밝은 화이트 외관은 깔끔하지만 국물 넘침과 기름때가 남으면 변색되기 쉬우므로 조리 직후 바로 닦아낼 것'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['de-longhi-stainless-kettle', 'cuckoo-cr0375-rice-cooker', 'inic-all-stainless-airfryer-16l'],
    goodLine: '5만 원대 2,000W 화력과 폭 27cm·2.4kg의 가벼운 무게로 안 쓸 땐 세워 보관하는 1구 인덕션',
    checkLine: '작동·식힘 중 쿨링팬 소음과 2,000W 벽면 단독 콘센트 필수, 물기 터치 오작동 및 화이트 오염 관리 체크',
    altName: '이케아 틸레다 1구 인덕션 (화구가 2개 필요하면 틸레다 2구 또는 빌트인 인덕션 비교)',
    altSearchKeyword: '이케아 틸레다 휴대용 1구 인덕션',
    reviewPulse: {
      market: '이케아 코리아 · 다나와 · 자취 커뮤니티',
      ratingSummary: '화이트 미니멀 디자인·2000W 화력·보관성 호평 vs 쿨링팬 소음·미세 약불 한계·터치 민감 지적',
      praised: '자취방 하이라이트가 느려서 샀는데 물이 금방 끓음, 디자인이 깔끔하고 가벼워서 안 쓸 땐 세워두기 좋음',
      repeatedComplaint: '팬 돌아가는 소리가 꽤 크고 끄고 나서도 한참 돌아감, 약불 미세 조절이 아쉽고 물 튀면 터치가 잘 안 눌림',
      trapNote: '가스레인지용 알루미늄·유리 냄비는 인식되지 않으며, 저가 멀티탭 연결 시 과부하가 걸릴 수 있으니 반드시 벽 콘센트를 확인해야 합니다'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '27 × 30.5 × 6.2cm · 2.40kg · 코드 길이 약 140cm' },
      { k: '출력 · 보증', v: '최대 2,000W (벽면 단독 콘센트 권장) · 이케아 가전 2년 보증' },
      { k: '호환 · 관리', v: '자성 인덕션 전용 용기 필수 · 사용 직후 팬 정지 후 전원 분리' }
    ],
    tierLadder: { budget: '이케아 틸레다 1구 (5.9만 원 · 세워 보관하는 2,000W 보조 화구)', reference: '이케아 틸레다 2구 / 쿠쿠·SK매직 1구 프리미엄 (12만~15만 원대 · 미세 화력·저소음)' }
  },
  {
    id: 'ikea-schottis-blind',
    brand: 'IKEA',
    name: '이케아 쇼티스(SCHOTTIS) 무타공 주름식 블라인드 (일반 · 암막)',
    category: '무타공·욕실',
    verdict: 'WARN',
    priceTier: '5천~9천 원대 (일반 5,000원 · 암막 8,000원 안팎)',
    chips: ['5천~8천 원 가위 재단', '부직포 무타공 접착식', '결로·습기 테이프 탈락 주의'],
    oneLiner: '못이나 타공 없이 상단 테이프로 붙이고 가위로 창문 폭에 맞춰 잘라 쓰는 초저가 무타공 블라인드지만, 부직포 소재라 습기·결로에 약하고 시간이 지나면 테이프 접착력이 떨어져 내려앉을 수 있습니다.',
    specs: { dust: 2, deposit: 2, trouble: 3 },
    pros: [
      '일반형(90×190cm) 5,000원·암막형(100×190cm) 8,000원대 초저가라 단기 거주 자취방이나 임시 가림막으로 부담 없이 달 수 있음',
      '가위로 플라스틱 상단 바와 부직포 주름 원단을 직접 재단해 좁은 창문에도 딱 맞출 수 있음'
    ],
    cautions: [
      '상단 양면테이프만으로 버티는 구조라 여름철 고온다습·겨울철 창문 결로가 생기면 접착력이 풀려 툭 떨어지기 쉽고, 떼어낼 때 낡은 도배지·페인트 칠이 벗겨질 수 있음',
      '폴리에스테르 부직포 원단이라 물세탁이 불가능하고 물이 튀는 욕실·싱크대 옆에 두면 주름이 풀리거나 찢어지며 바람 부는 창문에선 소리가 남'
    ],
    checks: [
      '대체 고정 팁: 접착 테이프 탈락이나 창틀 자국이 걱정된다면 창틀 안에 무타공 압축봉을 먼저 걸고 블라인드 상단에 구멍·고리를 만들어 끼우는 방식이 안전함',
      '높이 조절 불편: 줄을 당겨 멈추는 일반 블라인드가 아니라 매번 동봉 플라스틱 클립이나 벨크로로 접어 고정해야 하므로 자주 여닫는 창문엔 번거로움'
    ],
    tones: ['white-minimal', 'steel-modern', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['tension-curtain-rod-black', 'blackout-curtain', 'alumi-slim-blind'],
    goodLine: '가위로 폭을 잘라 못 없이 붙이는 5천~8천 원대 초저가 원룸 무타공 주름 블라인드',
    checkLine: '결로·습기 환경에서 상단 테이프 탈락 위험과 부직포 물세탁 불가, 매번 클립으로 접어 올리는 불편함 체크',
    altName: '이케아 쇼티스 블라인드 (자주 여닫고 오래 쓸 창문은 알루미늄 블라인드·압축봉 커튼 비교)',
    altSearchKeyword: '이케아 쇼티스 주름 블라인드',
    reviewPulse: {
      market: '이케아 코리아 · 오늘의집 · 자취 커뮤니티',
      ratingSummary: '압도적 가성비·가위 재단 간편함 호평 vs 테이프 떨어짐·클립 조절 불편·내구성 지적',
      praised: '자취방 잠깐 살 때 커튼 사기 아까웠는데 1만 원도 안 되는 돈으로 햇빛과 시선을 깔끔하게 가림, 가위로 자르기 쉬움',
      repeatedComplaint: '창문 결로 생기니까 접착 테이프가 떨어져 내려앉음, 올리고 내릴 때마다 클립 끼우기 귀찮고 창문 열면 팔랑거림',
      trapNote: '도배지나 페인트 마감 위에 테이프를 직접 붙이면 퇴실 시 뜯김 위험이 있으므로 반드시 유리·알루미늄·PVC 창틀 프레임 위나 압축봉과 병행해야 합니다'
    },
    deepSpecs: [
      { k: '규격 · 옵션', v: '일반(화이트) 90 × 190cm / 암막(다크그레이) 100 × 190cm · 가위 재단 가능' },
      { k: '소재 · 고정', v: '폴리에스테르 부직포 원단 · 상단 양면테이프 부착 + 하단 클립/벨크로' },
      { k: '사용 환경', v: '욕실·습기·결로 많은 창가 비추천 · 단기/서브 창문 가림용' }
    ],
    tierLadder: { budget: '이케아 쇼티스 주름 블라인드 (5천~8천 원대 · 단기 무타공)', reference: '알루미늄 슬림 블라인드 / 암막 커튼+압축봉 (3만~6만 원대 · 장기 여닫이용)' }
  },
  {
    id: 'ikea-millberget-chair',
    brand: 'IKEA',
    name: '이케아 밀베리에트(MILLBERGET) 회전의자',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '14만~17만 원대 (공식몰 149,000원 전후)',
    chips: ['70×70cm 폭신한 쿠션', '천공 인조가죽·안전 바퀴', '1~2년 후 PU 벗겨짐·틸팅 뻣뻣함 주의'],
    oneLiner: '원룸 책상에 두기 부담 없는 70×70cm 크기와 푹신한 쿠션·패딩 팔걸이가 장점이지만, 인조가죽(PU) 특성상 1~2년 사용 후 표면 갈라짐·벗겨짐이 잦고 뒤로 젖히는 틸팅 강도가 뻣뻣합니다.',
    specs: { dust: 2, deposit: 2, trouble: 3 },
    pros: [
      '등받이와 좌판 쿠션이 넉넉해 착좌감이 포근하고, 팔걸이 상단까지 패딩이 들어가 있어 팔꿈치 배김이 적음',
      '의자에 앉아 체중이 실릴 때만 바퀴 잠금이 풀리는 압력 감지 안전 캐스터와 높낮이 조절(시트 45~58cm)을 지원함'
    ],
    cautions: [
      '표면이 천연가죽이 아닌 합성피혁(PU) 마감이라 땀·열기·마찰이 쌓이는 좌판 앞쪽과 팔걸이부터 1~2년 내 가루처럼 벗겨지거나 갈라지기 쉬움',
      '등받이 각도를 따로 고정하는 락킹 기능 없이 틸팅 장력 조절만 가능하고 스프링이 강해 체중이 가벼우면 뒤로 기대어 젖히기 뻣뻣함'
    ],
    checks: [
      '수명·바닥 관리: 인조가죽 마모를 늦추려면 얇은 방석이나 커버를 깔아 쓰고, 장판·강마루 바닥에서는 바퀴 찍힘과 미세 스크래치를 막기 위해 체어매트를 깔아둘 것',
      '유지·소음: 사용하면서 중심부와 팔걸이 나사가 풀려 삐걱거릴 수 있으므로 반년에 한 번 정도 육각렌치로 재조임이 필요함'
    ],
    tones: ['white-minimal', 'walnut-vintage', 'steel-modern'],
    styles: ['깔끔 미니멀', '감성 빈티지', '모던·스틸'],
    pairIds: ['ikea-micke-desk', 'dodot-quattro-air', 'sidiz-t20'],
    goodLine: '70×70cm 적당한 부피와 푹신한 패딩 팔걸이, 안전 캐스터를 갖춘 깔끔한 디자인의 홈오피스 회전의자',
    checkLine: '1~2년 사용 시 인조가죽(PU) 갈라짐·벗겨짐과 뻣뻣한 틸팅 장력, 등받이 각도 고정 부재 체크',
    altName: '이케아 밀베리에트 (여름 땀 차고 가죽 벗겨짐이 싫다면 메쉬 의자 시디즈 T20·이케아 마르쿠스 비교)',
    altSearchKeyword: '이케아 밀베리에트 회전의자',
    reviewPulse: {
      market: '이케아 코리아 · 다나와 · 유튜브 데스크테리어 리뷰',
      ratingSummary: '모던한 가죽 감성·포근한 쿠션감 호평 vs PU 인조가죽 벗겨짐·뻣뻣한 틸팅·등받이 고정 부재 지적',
      praised: '집 책상에 둬도 사무실 의자처럼 투박하지 않고 방이랑 잘 어울림, 쿠션이 도톰해 앉았을 때 포근함',
      repeatedComplaint: '2년쯤 쓰니 팔걸이와 좌판 인조가죽이 갈라지고 벗겨짐, 뒤로 젖히는 기능이 너무 뻑뻑해 편히 기대기 힘듦',
      trapNote: '무룸 베이지·블랙 등 표면이 인조가죽 마감이며 여름철 반바지 착용 시 땀이 차고 노화가 빨라지므로 장시간 작업자라면 메쉬 의자와 비교해야 합니다'
    },
    deepSpecs: [
      { k: '전체 · 좌석 치수', v: '폭 70 × 깊이 70 × 최대 높이 123cm · 시트 폭 50~52 × 깊이 45~46cm' },
      { k: '높이 · 하중', v: '시트 높이 45~58cm · 시험 중량 110kg · 압력 감지 안전 바퀴' },
      { k: '소재 · 조절', v: '합성피혁(PU) 천공 마감 · 높이/틸트 장력 조절(등받이 개별 각도 고정 없음)' }
    ],
    tierLadder: { budget: '이케아 밀베리에트 (14만~17만 원대 · 쿠션형 인조가죽)', reference: '시디즈 T20 탭플러스 / 이케아 마르쿠스 (20만 원대 · 통풍 메쉬·장기 내구성)' }
  },
  {
    id: 'benq-screenbar-halo-2',
    brand: 'BenQ',
    name: '벤큐(BenQ) 스크린바 헤일로 2(ScreenBar Halo 2) 모니터 조명',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '20만 원대 후반~30만 원대',
    chips: ['전·후면 듀얼 배광', '숫자 터치 무선 다이얼', '심한 곡률·가격대 체크'],
    oneLiner: '전면 비대칭 배광과 후면 간접등에 최저 밝기를 약 64% 낮춘 야간 조도와 숫자형 무선 다이얼을 더했지만, 20만 원 후반대 이상 가격과 1000R~1500R 심한 커브드 모니터 호환 여부는 미리 살펴야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '전면 비대칭 배광이 모니터 화면 반사를 막고 후면 엠비언트 라이트가 모니터 뒤 벽면을 비춰 어두운 방에서 명암 대비로 오는 눈 피로를 줄여줌',
      '전작 대비 최저 밝기를 약 64% 낮춰 새벽 작업 시 눈부심이 덜하고, 숫자형 터치 패널이 들어간 무선 다이얼과 동작 감지 자동 점·소등을 지원함'
    ],
    pairTips: [
      '모니터 두께 0.43~6cm 구간과 1800R 일반 커브드 환경에 맞춰 설계됐으므로 장착 전 모니터 후면 굴곡과 상단 베젤 간섭을 확인하면 안전함',
      '무선 다이얼 컨트롤러는 별도 전원을 사용하므로 책상 손 닿는 위치에 두고 주기적으로 배터리 상태를 점검해 두면 편리함'
    ],
    checks: [
      '커브드 곡률 호환: 전작보다 커브드 장착성은 개선됐으나 1000R~1500R처럼 곡률이 심한 모니터는 클립 밀착과 빛 퍼짐 차이가 날 수 있음',
      '가격과 전원 관리: 국내 출시 기준 20만 원대 후반~30만 원대 가격대와 무선 다이얼 배터리 교체·충전 관리가 필요함'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['benq-screenbar-halo', 'benq-screenbar-pro', 'ergotron-lx-pro-arm'],
    goodLine: '전·후면 동시 조명과 낮춘 최저 밝기, 숫자 터치 무선 다이얼로 야간 눈 피로를 줄이는 모니터 조명',
    checkLine: '20만 원 후반~30만 원대 가격대와 1000R~1500R 심한 커브드 호환, 무선 다이얼 전원 관리 체크',
    altName: '벤큐 스크린바 헤일로 2 (후면등·무선 다이얼 없이 실속형을 원하면 샤오미 라이트바 1S 비교)',
    altSearchKeyword: '벤큐 스크린바 헤일로 2',
    reviewPulse: {
      market: '벤큐 공식몰 · 다나와 · 11번가',
      ratingSummary: '커브드 호환 개선·최저 밝기·무선 다이얼 호평 vs 높은 가격·곡률 제한·다이얼 배터리 관리 지적',
      praised: '새벽에 가장 어둡게 켜도 눈이 편안하고 후면 조명 덕분에 방 전체 분위기가 아늑해짐, 무선 다이얼 숫자 표시가 직관적임',
      repeatedComplaint: '모니터 조명치고 30만 원 안팎 가격 부담이 큼, 무선 다이얼 배터리 관리와 심한 곡률 모니터 호환 확인이 번거로움',
      trapNote: '커브드 모니터라도 1000R~1500R 고곡률이나 상단 베젤이 극단적으로 얇은 모델은 클립 고정 안정성을 먼저 확인해야 합니다'
    },
    deepSpecs: [
      { k: '조명 · 색온도', v: '전면 비대칭 배광 + 후면 간접등 · 2,700~6,500K 무단 조절 · 최저 밝기 약 64% 개선' },
      { k: '제어 · 기능', v: '숫자 터치 무선 다이얼 컨트롤러 · 동작 감지 자동 점·소등 · 타이머' },
      { k: '호환 · 전원', v: '모니터 두께 약 0.43~6cm · 1800R 등 커브드 대응 강화 · USB 전원' }
    ],
    tierLadder: { budget: '샤오미 미지아 모니터 라이트바 1S (4만~5만 원대 · 전면 비대칭 기본)', reference: '벤큐 스크린바 헤일로 2 (20만 후반~30만 원대 · 전후면 조명·무선 다이얼)' }
  },
  {
    id: 'xiaomi-p30-cordless-vacuum',
    brand: 'XIAOMI',
    name: '샤오미(XIAOMI) 초경량 무선청소기 P30',
    category: '집청소·세탁',
    verdict: 'WARN',
    priceTier: '9만 원대 (국내 정식 출시가 94,800원)',
    chips: ['본체 860g 초경량', '최대 50AW·USB-C 충전', '물걸레 없음·터보 10분 주의'],
    oneLiner: '본체 860g의 가벼운 무게와 USB-C 충전·9만 원대 정식 출시가로 원룸 가벼운 먼지 정리에 잘 맞지만, 물걸레 기능이 없고 터보 모드 사용 시간이 10분 내외로 짧아 메인 대형 청소기 대용으로는 한계가 있습니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '본체 약 860g(전체 결합 시 약 1.4kg대)의 초경량 설계라 손목 부담이 적고 커튼·선반 위·틈새 청소까지 한 손으로 쉽게 들 수 있음',
      '9만 원대 가격에 최대 50AW(약 22,000Pa) 흡입력과 USB-C 충전, 5단계 필터 및 틈새·솔 브러시를 기본 제공함'
    ],
    cautions: [
      '흡입 전용 모델이라 물걸레 동시 청소 기능과 자동 먼지비움 스테이션이 없어 200ml 먼지통을 직접 비우고 바닥 물닦기는 따로 해야 함',
      '에코 모드 최대 40분 대비 터보(강력) 모드 연속 사용 시간은 최대 10분 수준이라 카펫 깊은 먼지나 넓은 집 전체를 강하게 밀기엔 배터리가 짧음'
    ],
    checks: [
      '용도 구분: 머리카락과 일상 먼지를 수시로 흡입하는 원룸용 또는 거실 서브 청소기로 적합하며 무거운 이물질·넓은 공간 메인용으론 부족함',
      '필터 관리: 200ml 소형 먼지통이 금방 차므로 청소 후 바로 비우고 필터 먼지를 털어줘야 흡입력 저하를 막을 수 있음'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['3m-scotch-dust-mop', 'xiaomi-robot-vacuum-h50', 'cordless-stick-vacuum'],
    goodLine: '본체 860g 초경량과 USB-C 충전, 9만 원대 가격으로 원룸 먼지와 머리카락을 가볍게 치우는 무선청소기',
    checkLine: '물걸레 기능·자동 비움 부재와 터보 모드 10분 내외 짧은 배터리, 200ml 작은 먼지통 체크',
    altName: '샤오미 무선청소기 P30 (물걸레 청소까지 한 번에 해결하려면 로봇청소기 H50 또는 스팀청소기 비교)',
    altSearchKeyword: '샤오미 무선청소기 P30',
    reviewPulse: {
      market: '샤오미 공식몰 · 다나와 · 국내 가전 리뷰',
      ratingSummary: '860g 가벼운 무게·9만 원대 가격·USB-C 충전 호평 vs 터보 10분 배터리·물걸레 미지원 지적',
      praised: '정말 가벼워서 손목이 편하고 원룸 바닥 머리카락 돌리기에 딱 적당함, C타입으로 충전할 수 있어 전용 거치대 부담이 덜함',
      repeatedComplaint: '터보 모드로 켜면 10분 남짓이라 금방 충전해야 함, 먼지통이 200ml로 작고 물걸레 기능이 없어 따로 닦아야 함',
      trapNote: '넓은 평수 메인 청소기나 카펫 위주의 강력한 흡입을 기대하기보다 1인 가구 일상 청소·서브용으로 맞추는 편이 만족도가 높습니다'
    },
    deepSpecs: [
      { k: '무게 · 흡입력', v: '본체 약 860g (결합 시 약 1.4kg대) · 최대 50AW (약 22,000Pa) · 110,000rpm 모터' },
      { k: '배터리 · 시간', v: '2,000mAh × 4셀 · 에코 최대 40분 / 터보 최대 10분 · USB-C 충전' },
      { k: '먼지통 · 구성', v: '200ml 먼지통 · 5단계 필터 · 틈새/솔 브러시 기본 포함 (물걸레 미지원)' }
    ],
    tierLadder: { budget: '샤오미 무선청소기 P30 (9만 원대 · 본체 860g 경량 흡입 전용)', reference: '올인원 스테이션 로봇청소기 / 20만~30만 원대 무선청소기 (대용량·물걸레 겸용)' }
  },
  {
    id: 'parodontax-active-gum-repair',
    brand: 'GSK',
    name: 'GSK 파로돈탁스 액티브 검 리페어 치약 (1,400ppm)',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '약국 전용 개당 6천 원대~1만 원대 (100g 기준)',
    chips: ['소다 67% 최대 함량', '1,400ppm 고불소', '약국 유통·짠맛 호불호 체크'],
    oneLiner: '국내 출시 제품 중 최대치인 탄산수소나트륨 67% 함량과 1,400ppm 고불소로 잇몸 출혈과 충치를 함께 관리하지만, 약국 전용 유통이라 구매처가 제한되고 고함량 소다 특유의 짠맛과 적은 거품은 호불호가 갈립니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '탄산수소나트륨(소디움 바이카보네이트) 67%와 ActivMIN 기술로 잇몸선 주변 플라그 결합을 느슨하게 풀어 붓기·출혈 관리를 집중적으로 도와줌',
      '1,400ppm 고불소를 함께 담아 충치 예방까지 한 번에 챙길 수 있고, 기존 제품보다 부드러운 크리미 퓨어 민트향을 더해 잔향이 한결 순해짐'
    ],
    pairTips: [
      '일반 마트보다 온·오프라인 약국 유통 중심이므로 평소 가는 약국 재고나 약국 전용몰 가격을 미리 비교한 뒤 구매하는 편이 좋음',
      '잇몸 출혈이 잦은 시기에는 거친 칫솔모 대신 0.08~0.1mm 부드러운 미세모 칫솔과 함께 써야 잇몸선 자극을 줄일 수 있음'
    ],
    checks: [
      '맛·거품 적응: 민트향을 보완했어도 소다 67% 특성상 일반 달콤한 민트 치약보다 짭조름하고 거품이 적게 나므로 개운함 취향에 따라 적응이 필요함',
      '구매·연령 체크: 100g 기준 일반 마트 치약보다 단가가 높고 약국 전용 제품이며, 1,400ppm 고불소 제품이므로 12세 미만 사용 전 전문가 상담이 필요함'
    ],
    tones: ['white-minimal', 'sage-terracotta'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['parodontax-daily-gumcare', 'sensodyne-sensitivity-gum', 'curaprox-5460-brush'],
    goodLine: '탄산수소나트륨 67% 최대 함량과 1,400ppm 고불소로 잇몸 출혈·플라그와 충치를 함께 잡는 약국용 치약',
    checkLine: '약국 전용 구매처와 100g당 높은 단가, 고함량 소다 특유의 짠맛 및 적은 거품 호불호 체크',
    altName: '파로돈탁스 액티브 검 리페어 (마트에서 쉽게 사려면 데일리 검케어, 시린이 중심이면 센소다인 비교)',
    altSearchKeyword: '파로돈탁스 액티브 검 리페어',
    reviewPulse: {
      market: '헤일리온 공식 안내 · 약국 유통 리뷰',
      ratingSummary: '잇몸 붓기·피 감소 체감과 개선된 민트향 호평 vs 특유의 짠맛·적은 거품·약국 가격대 지적',
      praised: '기존 파로돈탁스보다 민트향이 부드러워 쓰기 수월해졌고 꾸준히 쓰니 양치할 때 잇몸 피 나는 횟수가 줄어듦, 1400ppm 불소가 든든함',
      repeatedComplaint: '여전히 일반 치약처럼 거품이 풍성하지 않고 소다 특유의 짭조름한 맛이 느껴짐, 약국 전용이라 가격이 비싼 편임',
      trapNote: '일반 대형마트 진열대에 없는 약국 전용 라인이므로 기존 파로돈탁스 데일리 검케어와 제품명을 구분해 구매해야 합니다'
    },
    deepSpecs: [
      { k: '핵심 성분', v: '탄산수소나트륨(소디움 바이카보네이트) 67% · 플루오르화나트륨(불소 1,400ppm)' },
      { k: '제형 · 향', v: 'ActivMIN 플라그 분해 포뮬러 · 크리미 퓨어 민트향 (저발포 특성)' },
      { k: '유통 · 용량', v: '약국 전용 프리미엄 라인 · 100g 기준 6,500~11,000원대' }
    ],
    tierLadder: { budget: '파로돈탁스 데일리 검케어 (개당 5천~7천 원대 · 마트·온라인 보급)', reference: '파로돈탁스 액티브 검 리페어 (약국 전용 · 소다 67% 최대 함량·1,400ppm)' }
  },
  {
    id: 'xiaomi-s1301-capsule-coffee',
    brand: 'XIAOMI',
    name: '샤오미(XIAOMI) 미지아 캡슐 커피머신 S1301',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '7만~9만 원대 (해외직구·오픈마켓 기준)',
    chips: ['20bar 고압 추출·35초 예열', '네스프레소 오리지널 호환', '0.6L 물통·직구 AS 한계 주의'],
    oneLiner: '7만~9만 원대 가격에 20bar 펌프와 35초 예열로 네스프레소 오리지널 호환 캡슐을 깔끔하게 추출하지만, 0.6L 작은 물통·5~6개 캡슐함과 긴 텀블러 직추출 불가, 직구 유통 시 국내 AS 한계를 감안해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '20bar 고압 펌프와 약 35초 예열로 크레마가 안정적으로 나오고, 스타벅스·일리 등 다양한 네스프레소 오리지널 규격 호환 캡슐을 쓸 수 있음',
      '에스프레소(약 40ml)·아메리카노(약 110ml) 2가지 추출량 기본 설정과 사용자 맞춤량 기억, 2단 컵받침 높이 조절, 자동 전원 꺼짐을 지원함'
    ],
    cautions: [
      '주로 해외직구나 병행수입으로 유통돼 220V 변환 플러그(돼지코) 필요 여부를 확인해야 하고 국내 대기업 수준의 무상 수리·교환이 어렵음',
      '물탱크가 0.6L(약 5잔 분량)이고 캡슐 수거함이 5~6개 용량이라 자주 비워야 하며, 컵받침 간격이 좁아 키 큰 텀블러를 바로 대고 추출하기 불편함'
    ],
    checks: [
      '캡슐·진동 체크: 네스프레소 버추오 캡슐은 호환되지 않으며 오리지널 규격만 지원하고, 추출 시 펌프 진동으로 가벼운 종이컵이 밀릴 수 있음',
      '위생 관리: 사용 후 캡슐 수거함과 물받이 트레이를 비우고 주기적으로 빈 추출 헹굼·물통 세척을 해야 물때와 곰팡이를 막을 수 있음'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['nespresso-essenza-mini-c30', 'brita-marella-pitcher', 'cafe-machine-shelf'],
    goodLine: '20bar 고압 추출과 35초 예열, 깔끔한 화이트 본체로 오리지널 호환 캡슐을 즐기는 가성비 커피머신',
    checkLine: '0.6L 작은 물통·캡슐함, 긴 텀블러 직추출 불가, 추출 진동 및 해외직구 AS 한계 체크',
    altName: '샤오미 미지아 S1301 (국내 정식 2년 보증과 더 작은 폭을 원하면 네스프레소 에센자 미니 C30 비교)',
    altSearchKeyword: '샤오미 미지아 캡슐 커피머신 S1301',
    creatorPick: { source: '노써치 캡슐 커피머신 추천·비교 및 실사용 리뷰', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '다나와 · 노써치 · 오픈마켓 직구 리뷰',
      ratingSummary: '7만~9만 원대 가성비·화이트 디자인·크레마 호평 vs 작은 물통·텀블러 제약·진동·직구 AS 지적',
      praised: '가격이 저렴한데도 20bar라 크레마가 쫀쫀하게 잘 나오고 화이트 인테리어 주방이나 홈카페 선반에 두기 예쁨',
      repeatedComplaint: '물통이 600ml라 금방 비고 긴 머그·텀블러는 받침대를 빼도 잘 안 들어감, 추출할 때 펌프 소음과 진동이 있음',
      trapNote: '네스프레소 오리지널 캡슐 전용이며 버추오 캡슐은 들어가지 않으므로 평소 마시는 캡슐 규격과 직구 플러그·AS 조건을 꼭 확인해야 합니다'
    },
    deepSpecs: [
      { k: '압력 · 예열', v: '20bar 고압 펌프 · 약 35초 예열 · 자동 전원 차단' },
      { k: '용량 · 추출', v: '물통 0.6L · 캡슐 수거함 5~6개 · 기본 40ml / 110ml 및 맞춤 추출량 설정' },
      { k: '호환 · 제약', v: '네스프레소 오리지널 규격 호환 (버추오 불가) · 2단 컵받침 (고형 텀블러 제한)' }
    ],
    tierLadder: { budget: '샤오미 미지아 S1301 (7만~9만 원대 · 직구 실속형)', reference: '네스프레소 에센자 미니 C30 (11만~14만 원대 · 국내 정식 AS·초슬림 8.4cm)' }
  },
  {
    id: 'dodot-quattro-motion-desk',
    brand: 'DODOT',
    name: '두닷(DODOT) 콰트로 모션데스크 (2단 · 3단)',
    category: '책상·의자',
    verdict: 'PASS',
    priceTier: '42만~60만 원대 (폭 1200·1400·1600 / 2단·3단 상이)',
    chips: ['최대 120kg·50dB 듀얼모터', '깊이 800mm·23mm E0 상판', '본체 무게·고높이 흔들림 체크'],
    oneLiner: '50dB 이하 듀얼모터와 최대 120kg 하중, 800mm 넓은 상판 깊이로 튼튼한 작업 환경을 만들 수 있지만, 본체가 매우 무거워 직접 조립·이동 부담이 크고 서서 쓰는 최고 높이에서는 미세 흔들림이 생깁니다.',
    specs: { dust: 1, deposit: 2, trouble: 2 },
    pros: [
      '두닷 콰트로 특유의 단단한 프레임과 23mm E0 등급 상판, 50dB 이하 저소음 듀얼모터(초당 40mm 승하강)로 높낮이 이동이 안정적임',
      '3단 모델 기준 최저 628mm까지 내려와 키 작은 사용자도 발이 뜬 채로 앉지 않고, 깊이 800mm 옵션 덕분에 모니터암 설치 후 작업 면적이 넉넉함'
    ],
    pairTips: [
      '멀티탭 내장형이나 65W C타입 노트북 충전형 등 옵션에 따라 상판 배선 구성이 달라지므로 사용하는 기기 수에 맞춰 고르는 편이 깔끔함',
      '원룸이나 좁은 방이라면 깊이 800mm가 동선을 많이 차지하므로 방문 개폐 반경과 의자 뒤로 빼는 폭(최소 70cm 이상)을 먼저 재야 함'
    ],
    checks: [
      '무게·설치 현실: 듀얼모터 프레임과 두꺼운 상판 무게가 상당해 혼자 조립하거나 옮기기 버거우므로 2인 조립 또는 설치 환경(엘리베이터) 확인이 필요함',
      '고높이 흔들림: 스탠딩 최고 높이(1200mm 이상)까지 올리면 구조상 미세한 좌우 흔들림이 느껴질 수 있어 강한 타건 시 모니터암 무게 배분에 신경 써야 함'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸', '포근 내추럴'],
    pairIds: ['dodot-quattro', 'desker-motion-desk', 'ergotron-lx-pro-arm'],
    goodLine: '50dB 이하 듀얼모터와 23mm E0 상판, 800mm 넓은 작업 깊이를 갖춘 견고한 전동 모션데스크',
    checkLine: '무거운 프레임·상판의 직접 조립 부담과 깊이 800mm 공간 차지, 최고 높이 미세 흔들림 체크',
    altName: '두닷 콰트로 모션데스크 (700mm 깊이·2중 충돌방지와 방문시공 중심이면 데스커 모션데스크 알파 2.0 비교)',
    altSearchKeyword: '두닷 콰트로 모션데스크',
    reviewPulse: {
      market: '두닷 공식몰 · 다나와 · 컴퓨존',
      ratingSummary: '튼튼한 프레임·800mm 넓은 깊이·저소음 듀얼모터 호평 vs 무거운 무게·공간 차지·최고 높이 미세 흔들림 지적',
      praised: '기존 콰트로처럼 묵직하고 튼튼하며 800mm 깊이라 모니터암 달고 키보드·노트 펼치기 여유로움, 모터 소음이 조용하고 3단은 낮게 내려와 편함',
      repeatedComplaint: '상판과 다리 프레임이 엄청 무거워 혼자 세우고 조립하기 힘듦, 1200mm 이상 높게 올리면 미세한 흔들림이 느껴짐',
      trapNote: '2단(약 715~1205mm)과 3단(약 628~1278mm) 높이 범위가 다르므로 앉은 자세 최저 높이와 서는 키에 맞는 단수를 꼭 구분해야 합니다'
    },
    deepSpecs: [
      { k: '높이 · 모터', v: '3단 628~1,278mm / 2단 약 715~1,205mm · 듀얼모터 40mm/s · 50dB 이하' },
      { k: '하중 · 상판', v: '최대 하중 120kg (권장 약 80kg) · 23mm E0 등급 상판 · 깊이 800mm 모델 제공' },
      { k: '부가 · 옵션', v: '높이 메모리 저장 · 충돌 방지 센서 · 멀티탭형 / 65W C타입 노트북형 선택' }
    ],
    tierLadder: { budget: '두닷 콰트로 일반 고정형 (10만 원대 · 높이 고정)', reference: '두닷 콰트로 모션데스크 2단·3단 (42만~60만 원대 · 듀얼모터 전동)' }
  },
  {
    id: 'ikea-gompyssling-sensor-light',
    brand: 'IKEA',
    name: '이케아 옘퓌슬링(GÖMPYSSLING) LED 무선 모션 센서조명',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '5,900~6,000원대 (공식몰 기준)',
    chips: ['지름 7cm 초소형·10초 소등', '젤 패드 무타공 부착', 'AA 별매·보조광 한계 주의'],
    oneLiner: '허브나 배선 없이 지름 7cm 원형 본체를 동봉 젤 패드로 옷장·찬장 안에 붙여 문을 열면 켜지고 10초 뒤 꺼져 편리하지만, AA 건전지 1개가 별매이고 좁은 수납공간 보조용 광량이라 메인·작업등 용도에는 부족합니다.',
    specs: { dust: 1, deposit: 2, trouble: 2 },
    pros: [
      '지름 약 7cm·두께 약 19mm 초소형 크기에 스마트 홈 허브나 전선 없이 동작 감지 10초 자동 소등이 작동해 어두운 옷장·싱크대 하부·서랍 안쪽에 알맞음',
      '약 2700K 따뜻한 색감과 동봉 젤 패드(양면 부착) 덕분에 공구 없이 붙일 수 있고 가격이 6천 원 안팎으로 부담이 적음'
    ],
    cautions: [
      'AA 건전지 1개가 기본 미포함이라 별도 구매해야 하며, 젤 패드로 벽지나 약한 시트지 가구 안쪽에 강하게 붙였다 뗄 때 표면 손상 위험이 있음',
      '밝기 단계 조절이나 10초 자동 소등 시간 변경이 불가능하고, AA 1개 기반 소형 LED라 방 전체나 책상 작업을 비추기엔 광량이 약함'
    ],
    checks: [
      '부착·교체 동선: 건전지 교체 시 본체를 떼어야 하므로 접착면이 약한 도배지보다 가구 내부 코팅면·타일·선반 하단에 붙이고 교체 여분을 고려할 것',
      '방수 한계: 물기가 직접 닿는 욕실 샤워부스 내부보다 건조한 현관 신발장, 옷장, 주방 찬장 내부 보조등으로 쓰는 편이 안전함'
    ],
    tones: ['white-minimal', 'oak-natural'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['battery-motion-sensor-light', 'ikea-skubb-box', 'ikea-harte-led-lamp'],
    goodLine: '허브·전선 없이 지름 7cm 본체를 옷장·찬장에 붙여 10초 자동 점소등으로 쓰는 6천 원대 무선 센서등',
    checkLine: 'AA 건전지 별매와 밝기·10초 고정 설정, 좁은 수납공간 보조용 광량 및 젤 패드 탈부착 번거로움 체크',
    altName: '이케아 옘퓌슬링 센서조명 (충전식과 긴 바 형태·밝기 조절이 필요하면 자석형 바 센서등 비교)',
    altSearchKeyword: '이케아 옘퓌슬링 LED 센서조명',
    reviewPulse: {
      market: '이케아 코리아 · 해외 가젯 리뷰',
      ratingSummary: '6천 원대 초소형 무선 편의성·2700K 색감 호평 vs AA 건전지 별매·짧은 10초 고정·보조광 광량 한계 지적',
      praised: '허브 연결이나 선 정리 없이 붙이기만 하면 어두운 팬트리·옷장 열 때마다 알아서 켜져 가성비가 뛰어남',
      repeatedComplaint: '건전지 별매라 바로 못 켜고 10초면 꺼져서 오래 비추기 아쉬움, 배터리 갈 때 젤 패드 떼고 다시 붙이기 번거로움',
      trapNote: '복도나 욕실 메인 조명 대용이 아니라 지름 7cm 크기의 좁은 수납장 내부 확인용 보조 센서등으로 용도를 한정해야 실망이 적습니다'
    },
    deepSpecs: [
      { k: '크기 · 색온도', v: '지름 약 7cm × 두께 약 19mm · 2700K 따뜻한 빛 · 재활용 플라스틱 50%+' },
      { k: '센서 · 전원', v: '모션 감지 후 10초 무동작 시 자동 소등 · AA 건전지 1개 (별매)' },
      { k: '설치 · 제약', v: '동봉 젤 패드 무타공 부착 · 밝기·점등시간 조절 및 스마트 허브 연동 미지원' }
    ],
    tierLadder: { budget: '이케아 옘퓌슬링 (5,900~6,000원대 · AA 1개·초소형)', reference: 'USB-C 충전 자석 바형 모션 센서등 (1만 원대 · 밝기조절·탈착 충전)' }
  },
  {
    id: 'logitech-pebble-m350s',
    brand: 'Logitech',
    name: '로지텍(Logitech) 페블 마우스 2 M350s',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '2만 원대 중후반~3만 원대 초반 (정품 기준)',
    chips: ['76g·27mm 초슬림', '저소음 클릭·3대 전환', '납작한 그립 호불호 체크'],
    oneLiner: '76g 무게와 27mm 얇은 두께에 최대 3대 블루투스 전환·저소음 클릭·AA 배터리 최대 24개월을 갖춰 이동 작업과 깔끔한 책상 정리에 알맞지만, 납작한 형태라 큰 손이나 장시간 작업엔 손목 받침이 허전할 수 있습니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '107 × 59 × 27mm 크기와 76g 무게로 노트북 파우치에 쏙 들어가고 클릭 소음을 줄인 저소음 스위치라 도서관이나 밤 시간대 작업에 부담이 적음',
      '바닥 이지스위치 버튼으로 노트북·태블릿·스마트폰 최대 3대를 오가고 AA 건전지 1개로 최대 24개월 동작하며 Logi Options+로 가운데 버튼 단축키를 지정할 수 있음'
    ],
    cautions: [
      '높이 27mm의 납작한 대칭형 쉘이라 손바닥을 채워주는 높이가 부족해 손이 크거나 하루 종일 마우스를 쥐는 작업에는 손목·손바닥 피로가 쌓일 수 있음',
      'Logi Bolt 무선 수신기를 지원하는 모델이지만 패키지 구성에 따라 동글이 미포함인 경우가 있어 USB-A 직결이 필요하면 동봉 여부를 확인해야 함'
    ],
    checks: [
      '작업 패턴 구분: 가벼운 문서·웹 서핑·휴대 겸용으로 알맞으며, 장시간 정밀 작업이나 손목 통증이 있다면 로지텍 리프트나 MX Master 계열이 편함',
      '휠 촉감 확인: 클릭 버튼은 매우 조용하지만 휠 회전 시 미세한 걸림 소리나 뻑뻑함이 느껴질 수 있어 무소음 휠 기대치는 조절하는 편이 좋음'
    ],
    tones: ['white-minimal', 'butter-pastel', 'steel-modern'],
    styles: ['깔끔 미니멀', '컬러 포인트', '모던·스틸'],
    pairIds: ['logitech-pebble-k380s', 'logitech-mx-keys-mini', 'desk-mat-felt-vs-pu'],
    goodLine: '76g·27mm 초슬림 크기와 저소음 클릭, 3대 기기 전환·AA 24개월 배터리를 갖춘 휴대형 무선 마우스',
    checkLine: '높이 27mm의 납작한 그립감으로 장시간 사용 시 손목 피로 가능성과 Logi Bolt 수신기 포함 여부 체크',
    altName: '로지텍 페블 M350s (장시간 손목 편안함과 높은 그립이 우선이면 로지텍 리프트 버티컬 비교)',
    altSearchKeyword: '로지텍 페블 마우스 2 M350s',
    reviewPulse: {
      market: '쿠팡 · 네이버 쇼핑 · 국내 데스크테리어 리뷰',
      ratingSummary: '조용한 클릭·파우치 휴대성·깔끔한 색감 호평 vs 납작한 그립 피로감·수신기 별매 지적',
      praised: '독서실·카페에서 눈치 안 보고 쓰기 좋고 페블 키보드와 톤을 맞추면 책상이 단정해 보임, 건전지가 정말 오래감',
      repeatedComplaint: '손이 크거나 몇 시간씩 연속으로 쓰면 손목과 손가락이 뻐근함, 블루투스 외 USB 수신기가 기본 안 들어 있는 구성이 있음',
      trapNote: '생긴 게 예뻐서 메인 데스크톱 장시간 작업용으로 샀다가 그립감이 낮아 버티컬이나 하이쉘 마우스로 바꾸는 사례가 잦습니다'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '106.7 × 58.7 × 26.62mm · 약 76g (AA 배터리 포함 기준)' },
      { k: '연결 · 센서', v: '블루투스 Low Energy / Logi Bolt 지원(구성별 동글 별매 확인) · 3대 이지스위치 · 최대 4,000 DPI' },
      { k: '전원 · 소음', v: 'AA 건전지 1개 최대 24개월 · 저소음 클릭 (기존 대비 클릭 소음 약 90% 감소)' }
    ],
    tierLadder: { budget: '로지텍 페블 M350s (2만~3만 원대 · 초슬림 휴대용)', reference: '로지텍 리프트 / MX Master 3S (7만~13만 원대 · 인체공학 장시간 작업용)' }
  },
  {
    id: 'philips-gc026-lint-remover',
    brand: 'PHILIPS',
    name: '필립스(PHILIPS) 보풀제거기 GC026',
    category: '집청소·세탁',
    verdict: 'PASS',
    priceTier: '8천 원대~1만 원대 초반 (할인가 기준)',
    chips: ['분당 8,800회 회전', '보호 캡 포함·196g', '얇은 니트·배터리 체크'],
    oneLiner: '분당 최대 8,800회 회전 3중날과 3종 크기 메쉬 망, 높이 조절 보호 캡으로 니트·코트 보풀을 가볍게 정리하기 좋지만, AA 건전지 2개 교체 방식이라 대량 작업 시 출력 저하와 얇은 원단 씹힘을 주의해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '약 196g의 가벼운 무게에 3가지 크기 구멍의 메쉬 망과 분당 최대 8,800회 회전 3중날이 조합돼 다양한 크기의 보풀을 고르게 깎아냄',
      '1만 원 안팎 가격대에 얇은 니트·섬세 소재용 높이 조절 보호 캡과 분리형 보풀함, 청소용 브러시가 기본 포함됨'
    ],
    cautions: [
      '충전식이 아닌 AA 건전지 2개 방식이라 여러 벌을 연속으로 밀거나 건전지 잔량이 떨어지면 회전 힘이 약해지고 건전지 교체비가 생김',
      '울·캐시미어 등 얇거나 성긴 니트에 보호 캡 없이 강하게 누르거나 봉제선·실 풀림 부위를 지나가면 원단이 씹혀 구멍이 날 수 있음'
    ],
    checks: [
      '사용 전 펴기: 옷감을 평평한 바닥에 주름 없이 펼치고 힘을 빼고 스치듯 움직여야 원단 손상을 막을 수 있음',
      '그립·보풀함: 손잡이 위쪽 전원 스위치에 손가락이 닿아 꺼질 수 있고 보풀함이 작아 두꺼운 니트 작업 중 중간 비움이 필요함'
    ],
    tones: ['white-minimal', 'butter-pastel'],
    styles: ['깔끔 미니멀', '컬러 포인트'],
    pairIds: ['philips-sth3020-steamer', '3m-scotch-lint-roller', 'fiji-power-sheet'],
    goodLine: '분당 8,800회 회전 3중날과 높이 조절 보호 캡을 1만 원 안팎에 담아 니트·외투 관리에 쓰기 좋은 보풀제거기',
    checkLine: 'AA 건전지 2개 방식의 잔량 저하와 얇은 니트 보호 캡 미착용 시 원단 씹힘·작은 보풀통 체크',
    altName: '필립스 GC026 보풀제거기 (대량 의류 관리와 USB-C 충전식이 필요하면 충전식 고속 모델 비교)',
    altSearchKeyword: '필립스 보풀제거기 GC026',
    reviewPulse: {
      market: '쿠팡 · 네이버 쇼핑 · 올리브영',
      ratingSummary: '1만 원 안팎 가성비·니트 정돈 효과 호평 vs 건전지 소모·작은 보풀통·얇은 옷 주의 지적',
      praised: '가격이 저렴한데 니트랑 코트 소매 보풀이 깔끔하게 정리되고 보호 캡과 솔까지 다 들어 있어 하나 두기 좋음',
      repeatedComplaint: '건전지 닳으면 칼날 힘이 금방 약해짐, 보풀통이 작아서 니트 두세 벌 밀면 중간에 비워줘야 하고 얇은 니트는 조심해야 함',
      trapNote: '튀어나온 보풀이 아니라 올이 풀린 실을 그대로 밀면 옷에 구멍이 나므로 실 풀림은 먼저 가위나 코바늘로 정리해야 합니다'
    },
    deepSpecs: [
      { k: '크기 · 무게', v: '약 80 × 123 × 58mm · 약 196g' },
      { k: '칼날 · 회전', v: '3중날 스테인리스 블레이드 · 분당 최대 8,800회 회전 · 3종 크기 메쉬 망' },
      { k: '전원 · 구성', v: 'AA 건전지 2개 (충전식 아님) · 높이 조절 보호 캡 · 청소용 브러시' }
    ],
    tierLadder: { budget: '필립스 GC026 (8천~1만 원대 · AA 2개 가성비)', reference: 'USB-C 충전식 대형 헤드 보풀제거기 (2만~3만 원대 · 겨울 외투 다량 관리)' }
  },
  {
    id: 'listerine-coolmint-mild',
    brand: 'Listerine',
    name: '리스테린(Listerine) 쿨민트 마일드 무알코올 구강청결제',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '5천~9천 원대 (500~750ml · 대용량 1만 원대)',
    chips: ['무알코올 에센셜 오일', '저자극 구취·프라그 케어', '보존제·약한 타격감 체크'],
    oneLiner: '유칼립톨·티몰·멘톨 등 4가지 에센셜 오일 기반 플라그·구취 관리 기능은 유지하면서 에탄올을 빼 입안 따가움을 크게 낮췄지만, 오리지널의 강한 화끈함을 원하면 밋밋할 수 있고 보존제 성분과 6세 이하 사용 금지를 확인해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '유칼립톨·레보멘톨·살리실산메틸·티몰 에센셜 오일 성분이 양치만으로 닿기 어려운 입속 유해균과 프라그·구취 관리를 도와줌',
      '에탄올(알코올)을 제외한 무알코올 처방이라 오리지널의 타는 듯한 따가움과 가글 후 입안 건조함이 훨씬 덜함'
    ],
    cautions: [
      '알코올 특유의 강렬한 타격감과 화끈한 청량감을 기대하고 고르면 마일드 버전은 상대적으로 자극이 약해 심심하게 느껴질 수 있음',
      '무알코올 안정화를 위해 벤조산·벤조산나트륨 등 보존제가 포함되며, 만 6세 이하 어린이 사용 금지 및 점막 과민 시 중단이 필요함'
    ],
    checks: [
      '사용법 유지: 1회 20ml로 약 30초 가글 후 뱉어내며 직후 물로 헹구지 않아도 되고 삼키지 않도록 주의할 것',
      '용량별 단가: 500ml는 다이소 등에서 5천 원대 소용량 테스트용으로 좋고, 매일 쓴다면 750ml~1L 묶음 용량이 100ml당 단가가 낮음'
    ],
    tones: ['white-minimal', 'butter-pastel'],
    styles: ['깔끔 미니멀', '컬러 포인트'],
    pairIds: ['therabreath-oral-rinse', 'curaprox-5460-brush', 'sus304-toothbrush-holder'],
    goodLine: '4종 에센셜 오일의 구취·프라그 관리와 무알코올 저자극을 함께 챙긴 데일리 가글',
    checkLine: '오리지널 대비 약한 화끈함과 보존제(벤조산류) 포함, 만 6세 이하 사용 금지 체크',
    altName: '리스테린 쿨민트 마일드 (더 순한 약알칼리 저자극 구취 케어는 테라브레스 오랄린스 비교)',
    altSearchKeyword: '리스테린 쿨민트 마일드',
    reviewPulse: {
      market: '올리브영 · 쿠팡 · 다이소',
      ratingSummary: '무알코올이라 안 따갑고 상쾌함 호평 vs 오리지널 대비 밋밋한 개운함·향 호불호',
      praised: '기존 리스테린은 눈물 날 만큼 매워서 못 썼는데 마일드는 30초 채우기 편하고 아침 입냄새 잡는 데 무난함',
      repeatedComplaint: '강한 화한 맛을 좋아하는 사람에겐 개운함이 살짝 아쉽고 파스향 같은 특유 민트향 호불호는 여전히 있음',
      trapNote: '마일드라는 이름만 보고 무맛·무향으로 오해하기 쉬우나 에센셜 오일 특유의 민트·허브향은 살아 있어 500ml로 먼저 맞추는 편이 안전합니다'
    },
    deepSpecs: [
      { k: '유효 성분', v: '유칼립톨 · 레보멘톨 · 살리실산메틸 · 티몰 (에센셜 오일 복합)' },
      { k: '자극 · 보존', v: '무알코올(에탄올 미함유) · 벤조산/벤조산나트륨 포함 · 만 6세 이하 금지' },
      { k: '사용법 · 용량', v: '1회 20ml · 30초 가글 후 뱉기 · 500ml / 750ml / 1L 유통' }
    ],
    tierLadder: { budget: '리스테린 쿨민트 마일드 500ml~1L (100ml당 700~1,000원대)', reference: '테라브레스 오랄린스 473ml~1L (100ml당 1천~2천 원대 · 무색소 구취특화)' }
  },
  {
    id: 'winix-pposong-12l',
    brand: 'WINIX',
    name: '위닉스(WINIX) 뽀송 12L 제습기 (DXAE120 계열)',
    category: '소형가전·주방',
    verdict: 'WARN',
    priceTier: '20만 원대 초중반 (출고가 299,000원 기준)',
    chips: ['일일 12L·53㎡ 커버', '360도 바퀴·내부 자동건조', '만수 2.2L·정속형 소음 체크'],
    oneLiner: '하루 12L 제습량과 53㎡(약 16평형) 커버 범위, 내부 자동건조·바퀴 이동으로 장마철 원룸·드레스룸 습기 잡기에 탄탄하지만, 물통 만수 정지 용량이 약 2.2L로 작고 정속형 컴프레셔 소음과 16.3kg 무게를 미리 체크해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '정격 12L대 제습 능력과 약 53㎡(16평형) 제습 면적으로 원룸 실내 건조와 좁은 드레스룸 결로·곰팡이 예방에 실용적임',
      '종료 후 내부 잔여 습기를 말려주는 자동건조 기능과 360도 회전 바퀴·히든 손잡이, 연속 배수 연결(호스 별매)을 지원함'
    ],
    cautions: [
      '물통 전체 3.0L 대비 실제 만수 정지 용량은 약 2.2L라 장마철 연속 가동 시 물통을 자주 비워야 하며(장시간 사용 시 호스 연결 권장), 무게가 약 16.3kg으로 계단 이동엔 무거움',
      '인버터가 아닌 정속형 컴프레셔(315W · 효율 3~4등급대)라 작동 시 일정한 기계음이 발생해 예민한 수면 환경엔 저소음 모드 전환이나 취침 전 가동이 필요함'
    ],
    checks: [
      '스마트 기능 제외: Wi-Fi 앱 원격제어, 버튼 잠금(차일드락), UV 살균 등 부가 기능을 뺀 기본 제습기이므로 외출 원격 제어가 꼭 필요한지 확인',
      '배치 여유: 흡입구·토출구 막힘 시 제습 효율이 떨어지고 더운 바람이 나오므로 벽과 최소 간격을 두고 문·창문을 닫고 가동해야 체감이 큼'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['thermoelectric-mini-dehumidifier', 'xiaomi-smart-air-6', 'dehumidifier-mini-closet'],
    goodLine: '하루 12L 제습량과 내부 자동건조, 360도 회전 바퀴를 20만 원대 초중반에 담은 원룸·작은방 제습기',
    checkLine: '약 2.2L의 작은 만수 용량과 16.3kg 무게, 정속형 컴프레셔 소음 및 앱 제어 부재 체크',
    altName: '위닉스 뽀송 12L (더 넓은 물통과 저소음·앱 제어가 필요하면 인버터 16~20L 모델 비교)',
    altSearchKeyword: '위닉스 뽀송 제습기 12L DXAE120',
    reviewPulse: {
      market: '다나와 · 쿠팡 · 오늘의집',
      ratingSummary: '확실한 제습력·빨래 건조·바퀴 이동성 호평 vs 2.2L 잦은 물 비움·정속형 소음 지적',
      praised: '장마철 원룸 눅눅함이 바로 잡히고 실내 빨래 말릴 때 효과가 확실함, 자동건조 기능 덕에 꿉꿉한 냄새 관리가 수월함',
      repeatedComplaint: '습한 날엔 물통이 반나절도 안 돼 가득 차서 자주 비워야 함, 정속형이라 조용한 밤에 틀고 자기엔 소리 존재감이 있음',
      trapNote: '펠티어 소자 방식 미니 제습기와 달리 실제 냉매 컴프레셔 제습기라 성능은 확실하지만 더운 바람 배출과 만수 용량을 감안해 써야 합니다'
    },
    deepSpecs: [
      { k: '성능 · 소비전력', v: '일일 제습량 12L (약 53㎡ · 16평형) · 소비전력 315W · 정속형 컴프레셔' },
      { k: '크기 · 무게', v: '345 × 257 × 530mm · 약 16.3kg · 360도 바퀴 및 측면 히든 손잡이' },
      { k: '물통 · 기능', v: '전체 3.0L (만수 정지 약 2.2L) · 내부 자동건조 · 연속배수 지원(호스 별매) · Wi-Fi 미지원' }
    ],
    tierLadder: { budget: '위닉스 뽀송 12L (20만 원대 초중반 · 원룸 실속 컴프레셔)', reference: '인버터 17~21L 스마트 제습기 (40만~60만 원대 · 저소음·대용량 물통)' }
  },
  {
    id: 'ikea-arstid-table-lamp',
    brand: 'IKEA',
    name: '이케아 오르스티드(ÅRSTID) 패브릭 탁상 스탠드',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '29,900원 (공식몰 기준)',
    chips: ['황동·니켈 스틸 베이스', '패브릭 갓·풀 스위치', 'E26 전구 별매·먼지 체크'],
    oneLiner: '29,900원 가격에 황동/니켈 스틸 기둥과 패브릭 갓·당김 줄 스위치로 침실 무드를 부드럽게 잡아주지만, E26 전구가 별매이고 높이 55cm·지름 22cm 부피가 커서 좁은 협탁에선 공간 확인과 패브릭 먼지 관리가 필요합니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '폴리에스테르 패브릭 전등갓이 눈부심을 걸러 부드러운 간접광을 만들고 당겨서 켜고 끄는 풀 스위치가 침대 옆 조작에 직관적임',
      '지름 15cm 스틸 받침대가 묵직해 쉽게 넘어지지 않고 국민 규격 E26 소켓(최대 75W 지원)이라 스마트 전구로 교체 확장하기 좋음'
    ],
    cautions: [
      '전구가 기본 미포함(별매)이라 E26 LED 전구를 함께 사지 않으면 바로 켤 수 없고, 온라인 구매 시 배송·대행비가 붙으면 체감가가 올라감',
      '높이 55cm·갓 지름 22cm로 미니 단스탠드보다 훨씬 크며 패브릭 갓 특성상 물세탁이 어렵고 먼지·반려동물 발톱 스크래치에 취약함'
    ],
    checks: [
      '협탁 공간 실측: 받침 지름 15cm 외에 상단 갓 지름이 22cm이므로 벽에 너무 바짝 붙이거나 좁은 선반·작은 협탁 위엔 갓이 닿지 않는지 체크',
      '전구 색온도: 아늑한 무드등 용도라면 E26 오팔 화이트 구형 2700K~3000K 전구색 LED와 맞추는 편이 갓 내부 비침이 고름'
    ],
    tones: ['walnut-vintage', 'oak-natural', 'white-minimal'],
    styles: ['감성 빈티지', '포근 내추럴', '깔끔 미니멀'],
    pairIds: ['ikea-lauters', 'ikea-grono-table-lamp', 'smart-bulb-wifi'],
    goodLine: '29,900원에 황동/니켈 스틸 기둥과 패브릭 갓, 당김 줄 스위치를 갖춘 클래식 탁상 무드 스탠드',
    checkLine: 'E26 전구 별매와 높이 55cm·갓 지름 22cm의 큰 부피, 패브릭 갓 먼지·반려동물 훼손 주의 체크',
    altName: '이케아 오르스티드 탁상 스탠드 (좁은 협탁에 두는 초소형 유리 조명은 이케아 그뢰노 비교)',
    altSearchKeyword: '이케아 오르스티드 탁상스탠드',
    reviewPulse: {
      market: '이케아 코리아 · 오늘의집',
      ratingSummary: '호텔식 클래식 무드·당김 스위치·안정적 무게감 호평 vs 전구 별매·생각보다 큰 높이·갓 먼지 관리 지적',
      praised: '불 켜면 방 분위기가 확 따뜻해지고 풀 스위치를 딸깍 당기는 손맛이 편함, 황동 도금이 가격 대비 깔끔함',
      repeatedComplaint: '사진만 보고 샀다가 55cm 높이가 생각보다 커서 깜짝 놀람, 전구가 별매인 걸 놓쳐서 따로 주문하는 경우가 많음',
      trapNote: '좁은 30cm 협탁이나 책상 모니터 옆에 두면 22cm 갓이 시야와 자리를 많이 차지하므로 높이·지름 실측이 먼저입니다'
    },
    deepSpecs: [
      { k: '크기 · 코드', v: '높이 55cm · 갓 지름 22cm · 받침 지름 15cm · 코드 길이 203cm' },
      { k: '소재 · 조작', v: '스틸 베이스(황동/니켈 도금) + 폴리에스테르·PET 갓 · 줄 당김 풀 스위치' },
      { k: '소켓 · 전구', v: 'E26 소켓 최대 75W · 전구 별매 (E26 오팔 LED 권장)' }
    ],
    tierLadder: { budget: '이케아 오르스티드 (29,900원 · 전구 별매 · E26 확장)', reference: '이케아 라우테르스 / 프리미엄 원목·세라믹 단스탠드 (6만~10만 원대)' }
  },
  {
    id: 'ikea-slattum-bed',
    brand: 'IKEA',
    name: '이케아 슬라툼(SLATTUM) 쿠션형 패브릭 침대프레임',
    category: '소파·침대·매트',
    verdict: 'WARN',
    priceTier: '179,000~229,000원 (SS~Q 공식몰 기준)',
    chips: ['갈빗살 포함 일체형', '쿠션형 패브릭 헤드', 'SS 120cm 규격·세탁 불가 체크'],
    oneLiner: '갈빗살과 미드빔이 기본 포함된 17만~22만 원대 가성비에 쿠션형 패브릭 헤드보드가 기대기 편하지만, 커버 분리 세탁이 안 되고 이케아 슈퍼싱글(120×200cm)과 국내 110cm 매트리스 규격 차이·직접 조립 수고를 반드시 확인해야 합니다.',
    specs: { dust: 3, deposit: 1, trouble: 3 },
    pros: [
      '별도 깔판 추가 구매 없이 갈빗살(슬랫 베이스)과 중앙 지지대(미드빔)가 기본 포함돼 초기 세팅 비용이 투명함',
      '크니사 라이트그레이 등 부드러운 패딩 처리 패브릭 헤드보드(높이 약 85cm)가 있어 벽에 기대어 독서·영상을 볼 때 편안함'
    ],
    cautions: [
      '프레임 전체 패브릭이 일체형 고정이라 커피·음료 오염 시 커버 분리 세탁이 불가능하며, 먼지 달라붙음과 반려동물 발톱 뜯김에 취약함',
      '이케아 슈퍼싱글 프레임 기준이 매트리스 120×200cm(외형 약 124×206cm)라 국내 110×200cm 매트리스를 올리면 양옆 10cm 유격이 남음'
    ],
    checks: [
      '조립·소음 예방: 부품 수가 많아 1~2인 직접 조립에 1~2시간가량 걸리며 체결 볼트를 끝까지 단단히 조여야 추후 삐걱거림을 줄일 수 있음',
      '배치·하부 공간: 쿠션형 헤드 특성상 벽에 밀착 배치해야 흔들리지 않으며 침대 밑 수납공간이 넉넉하지 않아 대형 리빙박스 높이를 실측해야 함'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴'],
    pairIds: ['ikea-valevag-mattress', 'zinus-mattress', 'underbed-sealed-box'],
    goodLine: '갈빗살 포함 일체 구성과 쿠션형 패브릭 헤드보드를 17만~22만 원대에 갖춘 가성비 침대프레임',
    checkLine: '패브릭 분리 세탁 불가와 국내 SS(110cm) 매트리스 간 10cm 폭 차이, 직접 조립 소음 관리 체크',
    altName: '이케아 슬라툼 침대프레임 (오염 관리가 쉽고 하부 수납이 우선이면 원목·수납형 프레임 비교)',
    altSearchKeyword: '이케아 슬라툼 패브릭 침대프레임',
    reviewPulse: {
      market: '이케아 코리아 · 오늘의집 · 레딧',
      ratingSummary: '깔끔한 패브릭 감성·갈빗살 포함 가격 호평 vs 패브릭 오염/먼지·SS 규격 차이·조립 시간 지적',
      praised: '갈빗살 따로 안 사도 되고 헤드에 기대어 폰 보기 편함, 가격 대비 마감이 단정해서 작은 방에도 무난하게 어울림',
      repeatedComplaint: '패브릭에 먼지나 반려동물 털이 잘 붙고 닦아내기만 해야 해 아쉽다, 나사 조립이 덜 되면 삐걱소리가 나고 110cm 매트리스는 옆이 남음',
      trapNote: '슈퍼싱글 110×200cm 국산 매트리스를 그대로 쓰려다 120cm 프레임과 폭이 안 맞아 틈이 생기는 실수가 잦으니 120cm 매트리스 여부를 먼저 맞춰야 합니다'
    },
    deepSpecs: [
      { k: 'SS · Q 규격', v: 'SS(120×200cm 매트리스용 · 외형 약 124×206cm) / Q(150×200cm용 · 외형 약 154×206cm) · 헤드 높이 약 85cm' },
      { k: '구성 · 소재', v: '폴리에스테르 패브릭(크니사 그레이 계열) · 갈빗살 및 미드빔 기본 포함 · 커버 세탁 불가' },
      { k: '조립 · 관리', v: '셀프 조립(약 1~2시간) · 볼트 재조임 및 테이프 클리너 먼지 관리 필요 · 벽 밀착 권장' }
    ],
    tierLadder: { budget: '이케아 슬라툼 (17.9만~22.9만 원 · 갈빗살 포함 패브릭 기본형)', reference: '국내 수납형 원목 프레임 / 40만~60만 원대 방오 패브릭 프레임' }
  },
  {
    id: 'caldigit-element-5-hub',
    brand: 'CalDigit',
    name: '칼디짓(CalDigit) 엘리먼트 5(Element 5) 썬더볼트 5 허브',
    category: '데스크테리어',
    verdict: 'PASS',
    priceTier: '30만 원대 후반~40만 원대 초반 (정가 $249.99 기준)',
    chips: ['썬더볼트 5 최대 120Gbps', '9포트 컴팩트 방열 바디', 'LAN·HDMI 부재·발열 체크'],
    oneLiner: '썬더볼트 5 다운스트림 3포트와 USB-A·C 5포트를 손바닥 크기 알루미늄 바디에 담아 초고속 외장SSD·다중 모니터 연결에 강하지만, 유선랜·HDMI·SD 슬롯이 없고 고부하 시 표면이 뜨거워지는 점을 확인해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '기본 80Gbps·대역폭 부스트 최대 120Gbps 썬더볼트 5를 지원해 초고속 외장SSD(6,200MB/s 이상)와 고해상도 다중 모니터 구동 성능이 뛰어남',
      '크기 25.5×70×114mm·무게 200g의 작은 본체에 썬더볼트 5 3개·USB-C 2개·USB-A 3개(10Gbps)와 최대 90W 호스트 충전을 갖춰 책상 위 자리 차지가 적음'
    ],
    cautions: [
      '풀사이즈 독과 달리 유선랜(이더넷)·HDMI·DisplayPort·SD카드·오디오 단자가 모두 빠져 있어 모니터나 유선랜 연결 시 별도 C타입 케이블·어댑터가 필요함',
      '팬 없는 통알루미늄 방열 구조라 고성능 SSD·모니터를 동시에 물리면 본체 표면이 꽤 뜨거워지며, 180W 외장 전원 어댑터 배선 공간과 90W 충전 상한을 확인해야 함'
    ],
    checks: [
      '호스트 규격 확인: 최대 속도는 macOS 15 이상 또는 Windows 11 썬더볼트 5·USB4 v2 지원 기기에서 나오며, 구형 포트에서는 하위 호환 속도로 동작함',
      '펌웨어 점검: 외부 모니터 깜박임이나 USB 연결 끊김을 줄이기 위해 공식 썬더볼트 펌웨어 v71.71 적용 여부와 macOS 액세서리 연결 허용 설정을 함께 살펴볼 것'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['caldigit-ts4-dock', 'desker-desk', 'ergotron-lx-pro-arm'],
    goodLine: '썬더볼트 5 최대 120Gbps 대역폭과 USB-A·C 9포트를 200g 컴팩트 바디에 담은 고속 확장 허브',
    checkLine: '유선랜·HDMI·SD 슬롯 부재와 180W 외장 어댑터 배선, 무팬 알루미늄 방열 발열감 체크',
    altName: '칼디짓 엘리먼트 5 허브 (유선랜·SD카드·오디오 단자까지 한 번에 필요하면 칼디짓 TS4 또는 TS5 비교)',
    altSearchKeyword: '칼디짓 엘리먼트 5 썬더볼트5 허브',
    creatorPick: { source: '해외·국내 테크 리뷰어 썬더볼트 5 SSD·맥북 벤치마크 다수 검증', sponsored: false, crossCount: 4 },
    reviewPulse: {
      market: '아마존 · 국내 정식수입 · 테크 리뷰',
      ratingSummary: '작은 크기·풍부한 USB 포트·압도적 전송 속도 호평 vs 유선랜·영상단자 부재·표면 열감 지적',
      praised: 'TS 시리즈보다 작고 가벼운데도 USB-A가 3개나 있어 기존 주변기기와 외장SSD를 한 줄로 묶기 편함, 동봉 고무 레일로 좌우 배치 전환이 깔끔함',
      repeatedComplaint: '이더넷과 SD 슬롯이 없어 결국 추가 동글을 물려야 하는 경우가 있음, 무부하 대비 다중 디스플레이·SSD 작업 시 알루미늄 겉면이 꽤 뜨겁게 느껴짐',
      trapNote: '노트북 모니터 1대·간단한 충전만 쓰는 환경에는 과한 사양이므로 본인 기기의 썬더볼트 5 지원 여부와 필요한 단자 구성을 먼저 따져야 합니다'
    },
    deepSpecs: [
      { k: '대역폭 · 호스트', v: 'Thunderbolt 5 · 양방향 80Gbps (최대 120Gbps 부스트) · 최대 90W PD 충전 (180W DC 어댑터)' },
      { k: '포트 구성 (9포트)', v: 'TB5 호스트 1 · TB5 다운스트림 3(15W) · USB-C 2(10Gbps/7.5W) · USB-A 3(10Gbps/7.5W)' },
      { k: '크기 · 호환', v: '25.5 × 70 × 114mm · 약 200g · macOS 15+ / Windows 11 · 펌웨어 v71.71 지원' }
    ],
    tierLadder: { budget: '칼디짓 엘리먼트 5 (30만 후반~40만 초 · 컴팩트 허브)', reference: '칼디짓 TS4 / TS5 Plus (50만~70만 원대 · 유선랜·SD·고전력 풀독)' }
  },
  {
    id: 'karcher-wv2-window-vac',
    brand: 'KARCHER',
    name: '카처(KÄRCHER) 무선 유리창 · 결로 청소기 WV 2 (플러스 N)',
    category: '집청소·세탁',
    verdict: 'WARN',
    priceTier: '13만~15만 원대 (블랙 에디션 · 플러스 N 기준)',
    chips: ['600g 무선 물기 흡입', '겨울 결로·거울 물자국 제거', '사전 세척 필수·100ml 물통 체크'],
    oneLiner: '겨울철 창문 결로 물방울과 유리·거울 세정 후 물기를 흘림 없이 빨아들여 얼룩을 남기지 않지만, 자동 세척기가 아니라 먼저 세제를 뿌려 닦은 뒤 흡입해야 하고 100ml 물통과 약 3시간 충전 시간을 확인해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '약 600g 가벼운 무게에 280mm 고무 블레이드 흡입구가 스퀴지로 밀어낸 물기를 바로 빨아들여 물자국·창틀 흘림 없이 마무리가 깔끔함',
      '겨울철 아침 창문 결로 제거부터 욕실 샤워부스·거울·유리 식탁 물기 정리까지 무선으로 빠르게 활용할 수 있음'
    ],
    cautions: [
      '먼지나 찌든 때를 자동으로 문질러 지우는 기계가 아니므로 스프레이와 극세사 패드로 1차 세척을 한 뒤 물기 흡입 용도로만 써야 함',
      '오수 탱크가 100ml로 작아 큰 창을 여러 장 닦을 때는 중간 비움이 필요하며, 약 35분 연속 사용 대비 완충에 185~230분이 걸림'
    ],
    checks: [
      '모서리·외창 한계: 실리콘 모서리나 좁은 창틀 끝은 고무날이 밀착되지 않아 마른 천 마무리가 필요하며, 아파트 외부 유리는 안전상 직접 닦기 어려움',
      '구성 확인: 좁은 창살용 170mm 소형 노즐이나 스프레이 패드 포함 여부가 플러스 N·블랙 에디션 패키지마다 다르므로 구성품을 먼저 확인할 것'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['karcher-sc1-multi-up', 'karcher-se3-compact-spot', 'bathroom-squeegee'],
    goodLine: '600g 가벼운 무선 흡입으로 겨울 결로와 유리·거울 물기를 물자국 없이 빨아들이는 스퀴지 청소기',
    checkLine: '세제 분사·초벌 닦기 선행 필수, 100ml 작은 오수통과 약 3시간 충전 대비 35분 사용시간 체크',
    altName: '카처 WV 2 (더 긴 100분 배터리와 잔여 시간 표시가 필요하면 카처 WV 6 플러스 비교)',
    altSearchKeyword: '카처 WV 2 플러스 N 블랙 에디션',
    reviewPulse: {
      market: '카처 공식몰 · 쿠팡 · 네이버 쇼핑',
      ratingSummary: '결로 제거·얼룩 없는 유리 마감 호평 vs 사전 닦기 수고·100ml 물통·긴 충전시간 지적',
      praised: '걸레질 뒤 남던 물얼룩 스트레스가 사라지고 겨울 결로 물방울을 순식간에 빨아들여 창틀 곰팡이 예방에 도움됨',
      repeatedComplaint: '창문을 혼자 닦아주는 로봇이 아니라 직접 뿌리고 닦은 뒤 빨아들이는 방식임, 물통이 작아 금방 차고 모서리 실리콘 부분은 마른 걸레가 필요함',
      trapNote: '버튼만 누르면 찌든 때까지 알아서 지워주는 자동 청소기로 오해하고 샀다가 초벌 걸레질 과정 때문에 손이 간다고 느끼는 사례가 있습니다'
    },
    deepSpecs: [
      { k: '무게 · 소음 · 방수', v: '약 0.6kg (배터리 포함) · 약 50dB(A) · IPX4 생활 방수' },
      { k: '노즐 · 오수통', v: '기본 280mm 광폭 노즐 (구성별 170mm 추가) · 오수 탱크 100ml' },
      { k: '배터리 · 충전', v: '연속 사용 약 35분 (약 75㎡) · 완충 약 185~230분' }
    ],
    tierLadder: { budget: '카처 WV 2 플러스 N (13만~15만 원대 · 가벼운 600g)', reference: '카처 WV 6 플러스 (18만~23만 원대 · 100분 배터리·디지털 잔량 표시)' }
  },
  {
    id: 'panasonic-ew-dj55-flosser',
    brand: 'Panasonic',
    name: '파나소닉(Panasonic) 제트워셔 EW-DJ55 초음파 무선 구강세정기',
    category: '구강·욕실케어',
    verdict: 'PASS',
    priceTier: '17만 원대 전후 (해외직구 · 온라인 유통 기준)',
    chips: ['초음파 수류·5단계 수압', 'IPX7 본체 방수·1시간 충전', '200ml 물통 재보충 체크'],
    oneLiner: '기포가 터지는 초음파 수류와 5단계 수압, 1시간 급속 무선 충전·IPX7 본체 방수로 교정·치간 세정 만족도가 높지만, 200ml 물통이라 꼼꼼히 쓰려면 1~2회 물을 더 채워야 하고 가격대와 작동음을 감안해야 합니다.',
    specs: { dust: 1, deposit: 1, trouble: 2 },
    pros: [
      '초음파 수류 노즐이 치아 표면과 치주 포켓·교정기 사이 찌꺼기를 꼼꼼히 씻어내며, 포인트 연마·혀 클리너 노즐까지 함께 제공됨',
      '약 1시간 급속 충전과 AC 100~240V 겸용 스탠드, 약 276g 무선 바디·IPX7 본체 방수로 욕실 사용과 세척이 편리함'
    ],
    cautions: [
      '무선 핸디형 특성상 물통이 약 200ml로 5단계 사용 시 1~2분 안에 비워져 구석구석 세정하려면 중간에 물을 1~2회 다시 채워야 함',
      '17만 원 안팎 가격대와 초음파 수류 특유의 모터 진동음이 있으며, 충전 스탠드와 어댑터는 비방수라 반드시 욕실 밖에서 충전해야 함'
    ],
    checks: [
      '위생 건조: 사용 후 물통 바닥 덮개를 열어 잔수를 비우고 통풍 건조해야 물때와 곰팡이 냄새를 막을 수 있음',
      '보조 역할 인지: 수압 세정력이 뛰어나더라도 치아 맞닿는 면의 끈적한 치태는 물리적 치실·치간칫솔 병행이 가장 확실함'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['waterpik-cordless-flosser', 'curaprox-5460-brush', 'therabreath-oral-rinse'],
    goodLine: '초음파 수류 5단계 수압과 1시간 급속 충전, IPX7 본체 방수를 갖춘 무선 구강세정기',
    checkLine: '200ml 물통의 잦은 물 보충과 17만 원대 단가, 비방수 충전 스탠드·물통 건조 관리 체크',
    altName: '파나소닉 EW-DJ55 (물통 보충 없이 오래 쓰려면 거치형 대용량 모델 또는 워터픽 코드리스 비교)',
    altSearchKeyword: '파나소닉 제트워셔 EW-DJ55',
    creatorPick: { source: '구강케어 · 치과 교정 사용자 장기 비교 리뷰 다수 언급', sponsored: false, crossCount: 3 },
    reviewPulse: {
      market: '해외직구 · 네이버 쇼핑 · 다나와',
      ratingSummary: '강력한 초음파 세정력·1시간 급속충전·IPX7 방수 호평 vs 200ml 작은 물통·높은 가격 지적',
      praised: '치실질 뒤에도 잔여물이 더 나와 개운하고, 1시간 만에 완충되며 욕실 안에서 물 튀김 걱정 없이 바로 씻어내기 좋음',
      repeatedComplaint: '한 번 채운 200ml로는 윗니·아랫니 다 하기에 부족해 중간에 물을 다시 받아야 함, 가성비 보급기 대비 가격 부담이 큼',
      trapNote: '직구 유통 비중이 높아 국내 AS 조건과 전원 플러그 변환 어댑터 필요 여부를 구매 전 함께 살펴보는 편이 안전합니다'
    },
    deepSpecs: [
      { k: '크기 · 무게 · 탱크', v: '약 310 × 75 × 85mm (노즐 포함) · 약 276g · 물탱크 약 200ml' },
      { k: '세정 · 노즐', v: '초음파 수류 · 5단계 수압 · 초음파 / 포인트 연마 / 혀 클리너 노즐' },
      { k: '전원 · 방수', v: '1시간 완충 (레벨5 기준 약 10분 사용) · AC 100~240V · 본체 IPX7 방수' }
    ],
    tierLadder: { budget: '워터픽 코드리스 / 보급형 분리 물통형 (7만~12만 원대)', reference: '파나소닉 EW-DJ55 (17만 원대 · 초음파 수류 · 1시간 급속충전)' }
  },
  {
    id: 'tefal-safety-kettle-1l',
    brand: 'Tefal',
    name: '테팔(Tefal) 세이프티 이중단열 무선 전기포트 1L (KO2611KR 계열)',
    category: '소형가전·주방',
    verdict: 'PASS',
    priceTier: '3만 원대 초중반~4만 원대 (1L 기준)',
    chips: ['겉면 화상방지 이중단열', '이음새 없는 통스텐 내부', '1.6kg 무게·수위창 부재 체크'],
    oneLiner: '1,800~2,150W 고출력으로 물이 빠르게 끓으면서도 이중 단열 겉면이 뜨겁지 않고 내부와 뚜껑 안쪽이 통스텐이라 위생적이지만, 바깥 수위 표시창이 없고 1L 대비 약 1.6kg으로 묵직합니다.',
    specs: { dust: 1, deposit: 1, trouble: 1 },
    pros: [
      '내부 통주물 스테인리스와 외부 플라스틱 이중 단열 구조 덕분에 물이 팔팔 끓은 직후에도 겉면을 만져도 화상 위험이 낮음',
      '바닥과 벽면·뚜껑 안쪽까지 이음새와 나사 틈이 없는 통스텐 구조라 물때 세척이 쉽고 1L 소형 대비 1,800~2,150W로 가열이 빠름'
    ],
    cautions: [
      '겉면에 투명 물 높이 표시창이 없어 뚜껑을 열어 안쪽 눈금을 확인해야 하며, 다 따른 뒤 주둥이 끝에서 물방울이 살짝 맺힐 수 있음',
      '이중 단열 외장 때문에 1L 용량 치고는 본체 무게 약 1.6kg·크기 220×220×221mm로 부피감이 있으며 온도 조절 기능은 없는 단순 끓임 전용임'
    ],
    checks: [
      '소비전력 여유: 최대 2,150W 고출력 제품이므로 얇은 멀티탭에 다른 고전력 주방가전과 함께 꽂지 말고 단독 콘센트 사용 권장',
      '연마제 제거: 첫 사용 전 스테인리스 내부를 식용유·베이킹소다·구연산 순으로 한 번 닦고 맑은 물을 끓여 버린 뒤 사용하면 깔끔함'
    ],
    tones: ['white-minimal', 'steel-modern'],
    styles: ['깔끔 미니멀', '모던·스틸'],
    pairIds: ['de-longhi-stainless-kettle', 'brita-marella-pitcher', 'nespresso-essenza-mini-c30'],
    goodLine: '팔팔 끓여도 겉면이 뜨겁지 않은 이중 단열과 이음새 없는 통스텐 내부를 3만 원대에 담은 전기포트',
    checkLine: '외부 물 수위창 부재와 1L 대비 약 1.6kg 무게감, 온도 조절 미지원·주둥이 잔여 물방울 체크',
    altName: '테팔 세이프티 1L (정확한 온도 조절과 가벼운 바디가 필요하면 온도조절 드립·분유포트 비교)',
    altSearchKeyword: '테팔 세이프티 전기포트 KO2611KR',
    reviewPulse: {
      market: '쿠팡 · 네이버 쇼핑 · 노써치',
      ratingSummary: '겉면 안전성·통스텐 세척력·빠른 끓임 호평 vs 수위창 없음·묵직한 무게·물방울 맺힘 지적',
      praised: '아이나 반려동물이 스쳐도 데일 걱정이 적고 내부에 나사나 틈이 없어 물때 닦기가 정말 편함, 물이 엄청 빨리 끓음',
      repeatedComplaint: '밖에서 물 양이 안 보여 매번 뚜껑을 열어야 함, 1L인데 생각보다 묵직하고 덩치가 크며 끓을 때 뚜껑 틈새로 김이 조금 새는 경우가 있음',
      trapNote: '차나 드립커피용으로 80~90도 온도 지정이 필요한 사용자보다는 100도 팔팔 끓임과 겉면 안전·세척 편의가 우선인 분께 맞습니다'
    },
    deepSpecs: [
      { k: '용량 · 출력', v: '1.0L · 1,800~2,150W 고출력 · 360도 회전 받침대 · 자동 전원 차단' },
      { k: '크기 · 무게', v: '220 × 220 × 221mm · 약 1.6kg (이중 단열 구조)' },
      { k: '소재 · 구조', v: '내부·뚜껑 안쪽 통스테인리스 + 외부 플라스틱 이중 단열 · 온도 조절 미지원' }
    ],
    tierLadder: { budget: '테팔 세이프티 1L KO2611KR (3만 원대 · 이중단열 통스텐)', reference: '드롱기·발뮤다 온도조절 또는 스테인리스 디자인 포트 (8만~15만 원대)' }
  },
  {
    id: 'ikea-jarvfjallet-chair',
    brand: 'IKEA',
    name: '이케아 예르브피엘레트(JÄRVFJÄLLET) 인체공학 사무용 의자',
    category: '책상·의자',
    verdict: 'WARN',
    priceTier: '299,000원 (이케아 공식몰 정가 기준)',
    chips: ['팔걸이·좌판깊이·요추 조절', '메쉬 등받이·10년 보증', '단단한 쿠션·가죽 좌판 통기성 체크'],
    oneLiner: '마르쿠스 상위 라인으로 팔걸이·좌판 깊이·요추 지지대까지 체형에 맞춰 조절되고 10년 보증을 제공하지만, 좌판과 허리 쿠션이 단단한 편이고 천연가죽 좌판의 여름 통기성·일체형 틸트 감각을 먼저 확인해야 합니다.',
    specs: { dust: 2, deposit: 1, trouble: 2 },
    pros: [
      '마르쿠스와 달리 팔걸이 높이·앞뒤 조절과 좌판 깊이 슬라이딩, 요추 지지대 높이 조절을 지원해 책상·체형에 세밀하게 맞추기 좋음',
      '통풍되는 폴리에스테르 메쉬 등받이와 튼튼한 알루미늄 오발 다리(최대 테스트 하중 110kg 이상)에 이케아 10년 품질보증이 적용됨'
    ],
    cautions: [
      '좌판 폴리우레탄 폼(60kg/㎥)과 요추 지지대 쿠션이 꽤 단단하게 잡혀 있어 푹신하게 감기는 착좌감을 원하면 딱딱하게 느낄 수 있음',
      '등받이는 메쉬지만 좌판 커버가 천연가죽(선염 그레인 소가죽)이라 더운 여름철 장시간 착석 시 땀이 차고 끈적일 수 있음'
    ],
    checks: [
      '틸트 구조 확인: 뒤로 젖힐 때 등받이만 눕는 싱크로 틸트가 아니라 좌판 앞쪽이 함께 살짝 들리는 방식이라 젖힘 자세 호불호가 갈림',
      '목받침·포장 무게: 헤드레스트는 높이만 조절되고 각도 조절이 안 되며, 포장 무게 약 20.7kg(순중량 약 17.4kg)이라 2인 조립과 바닥 패드 부착 권장'
    ],
    tones: ['steel-modern', 'white-minimal'],
    styles: ['모던·스틸', '깔끔 미니멀'],
    pairIds: ['ikea-markus-chair', 'desker-desk', 'dodot-quattro-motion-desk'],
    goodLine: '팔걸이·좌판 깊이·요추 지지대 조절과 알루미늄 오발·10년 보증을 갖춘 29만 원대 사무용 의자',
    checkLine: '단단한 좌판·요추 쿠션 호불호와 천연가죽 좌판 여름 열감, 앞좌판 들림 틸트·목받침 각도 고정 체크',
    altName: '이케아 예르브피엘레트 (전면 메쉬 통풍과 싱크로 틸트가 우선이면 시디즈 T50 또는 사이즈오브 비교)',
    altSearchKeyword: '이케아 예르브피엘레트 사무용 의자',
    reviewPulse: {
      market: '이케아 코리아 · 다나와 · 레딧',
      ratingSummary: '탄탄한 허리 지지·조절 기능·10년 보증 호평 vs 딱딱한 좌판·가죽 열감·일체형 틸트 지적',
      praised: '마르쿠스에서 아쉬웠던 팔걸이·좌판 깊이 조절이 다 되고 허리 쿠션이 탄탄하게 받쳐줘 오래 앉아 일할 때 자세가 무너지지 않음',
      repeatedComplaint: '좌판과 요추 받침이 생각보다 딱딱하다, 뒤로 기대면 허벅지 앞이 들리는 느낌이 어색하고 여름엔 가죽 좌판이 덥다',
      trapNote: '이케아 특유의 단단한 착좌감과 목받침 각도 고정 특성 때문에 구매 전 매장에서 10분 이상 직접 앉아 좌판·틸트 감각을 확인하는 편이 안전합니다'
    },
    deepSpecs: [
      { k: '전체 · 좌판 치수', v: '폭 68 × 깊이 68cm · 시트 폭 52 × 깊이 46cm · 시트 높이 45~56cm (최대 높이 140cm)' },
      { k: '소재 · 조절', v: '메쉬 등받이 + 천연가죽 좌판 + 알루미늄 오발 · 팔걸이(높이/앞뒤)·좌판깊이·요추·틸트 조절' },
      { k: '무게 · 보증', v: '순중량 약 17.36kg (포장 20.7kg) · 최대 테스트 하중 110kg+ · 이케아 10년 보증' }
    ],
    tierLadder: { budget: '이케아 마르쿠스 (팔걸이·좌판 고정형)', reference: '이케아 예르브피엘레트 (29.9만 · 조절형) / 시디즈 T50 (싱크로 틸트)' }
  },
  {
    id: 'ikea-mittled-led-strip',
    brand: 'IKEA',
    name: '이케아 미틀레드(MITTLED) LED 주방 조리대 · 선반 라인조명',
    category: '조명·거울',
    verdict: 'WARN',
    priceTier: '1만~2만 원대 중반 (40·60·80cm 본체 · 드라이버 별매)',
    chips: ['폭 2cm 초슬림 라인조명', '트로드프리 무선 디밍 연동', '전원 드라이버·코드 별매 체크'],
    oneLiner: '폭 2cm·높이 1.4cm의 슬림한 라인 형태로 주방 상부장이나 책장 선반 아래를 깔끔하게 밝혀주지만, 본체만으로는 콘센트에 꽂을 수 없어 ANSLUTA·TRÅDFRI LED 드라이버와 전원코드를 반드시 함께 사야 합니다.',
    specs: { dust: 1, deposit: 2, trouble: 3 },
    pros: [
      '폭 2cm·높이 1.4cm로 얇아 상부장이나 선반 하단에 부착해도 눈에 거슬리지 않고 조리대·작업 공간을 고르게 비춰줌',
      '트로드프리(TRÅDFRI) 무선 드라이버와 연결하면 무선 디머·이케아 홈스마트 앱으로 밝기 조절과 원격 켜고 끄기가 가능함'
    ],
    cautions: [
      '조명 본체(1만~2.5만 원대)에 전원 플러그가 없어 드라이버(안슬루타 1.6만~1.8만 원 또는 트로드프리 2만~3만 원대)와 전원코드를 별도 구매해야 총 비용이 2배 가까이 올라감',
      '설치 위치에 따라 상부장 하단 나사 고정이나 케이블 덕트 정리가 필요하며, 배선을 숨기지 못하면 전선이 벽면으로 드러남'
    ],
    checks: [
      '전력 합산 확인: 40cm(4.0W·300lm)·60cm(약 5.5W)·80cm(7.5W·640lm) 조명을 여러 개 직렬 연결할 때는 총 소비전력이 드라이버 정격(10W·19W·30W)을 넘지 않아야 함',
      '대체 비교: 무선 디밍이나 이케아 생태계 연동이 필요 없는 단순 간접등이라면 일반 콘센트 직결형 T5 LED 바나 자석 부착 센서등이 훨씬 간편하고 저렴함'
    ],
    tones: ['white-minimal', 'oak-natural', 'steel-modern'],
    styles: ['깔끔 미니멀', '포근 내추럴', '모던·스틸'],
    pairIds: ['t5-indirect-ledbar', 'ikea-gompyssling-sensor-light', 'ikea-skadis-pegboard'],
    goodLine: '폭 2cm 슬림 바디로 선반·조리대 아래를 깔끔하게 비추고 무선 디밍 확장이 가능한 라인조명',
    checkLine: '본체 단독 전원 연결 불가(드라이버·전원코드 별매 필수)와 총 소비전력 계산·배선 정리 체크',
    altName: '이케아 미틀레드 (별도 드라이버 없이 콘센트 바로 연결을 원하면 T5 LED 간접등 비교)',
    altSearchKeyword: '이케아 미틀레드 LED 조리대 조명',
    reviewPulse: {
      market: '이케아 코리아 · 오늘의집 · 데스크테리어 후기',
      ratingSummary: '얇고 정갈한 빛·트로드프리 연동 호평 vs 별매 드라이버 비용·배선 설치 번거로움 지적',
      praised: '싱크대 상부장이나 장식장 밑에 달면 카페처럼 은은하고 조리할 때 손 그림자가 줄어 실용적임, 리모컨 디밍이 편함',
      repeatedComplaint: '본체만 사 왔다가 드라이버랑 코드가 없어서 다시 주문하거나 매장에 또 가는 경우가 많음, 선 숨기기 손재주가 필요함',
      trapNote: '1만 원대 가격만 보고 구매했다가 드라이버·디머·전원코드까지 합산하면 5만~6만 원대로 올라가므로 전체 견적을 먼저 계산해야 합니다'
    },
    deepSpecs: [
      { k: '규격 · 광속', v: '40cm(4.0W·300lm) / 60cm(약 5.5W·450lm급) / 80cm(7.5W·640lm) · 폭 약 2cm · 높이 약 1.4cm' },
      { k: '필수 별매 부품', v: 'ANSLUTA 19W 드라이버(단순 온오프) 또는 TRÅDFRI 10W/30W 드라이버 + 전원 코드' },
      { k: '설치 · 확장', v: '상부장·선반 하단 고정 · 직렬 연결 시 연결 조명 총 W 합산 < 드라이버 용량 준수' }
    ],
    tierLadder: { budget: '일반 콘센트 직결 T5 LED 바 (1만 원 전후 · 드라이버 불필요)', reference: '이케아 미틀레드 + 트로드프리 드라이버 세트 (5만 원대 · 무선 디밍)' }
  }
];
