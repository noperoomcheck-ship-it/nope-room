// NOPE! 브랜드 신제품 출시 · 리콜/품질 이슈 트래커 (매일 00:00 KST 자동 최신화)

export const BRAND_WATCHLIST = [
  'IKEA',
  'DESKER',
  'DODOT',
  'HANSSEM',
  'MUJI',
  'BenQ',
  'Ergotron',
  'Logitech',
  'Keychron',
  'CalDigit',
  'CAREPOD',
  'KARCHER',
  'XIAOMI',
  'CURAPROX',
  'GSK',
  'MARVIS',
  '3M'
];

export const BRAND_TRENDS = [
  {
    id: 'trend-20261128-xiaomi-recall',
    date: '2026.11.28',
    brand: 'XIAOMI',
    matchBrand: 'XIAOMI|샤오미',
    domain: '소형가전·주방',
    safeDomain: '소형가전·주방',
    safeAltCategory: '소형가전·주방',
    searchKeyword: '샤오미',
    type: '이슈·주의',
    title: '샤오미 일부 보조배터리(PB2030MI) 자발적 리콜 및 유통 기기 모델명 확인 안내',
    summary: '33W 20000mAh 보조배터리(PB2030MI) 등 과열 우려가 보고된 일부 배터리·소형기기 자발적 리콜 공지가 있어, 기존 보유 제품이나 직구·중고 구매 전 제품 하단 모델명 대조가 필요합니다.'
  },
  {
    id: 'trend-20261128-muji-notice',
    date: '2026.11.28',
    brand: 'MUJI',
    matchBrand: 'MUJI|무인양품',
    domain: '생활·수납',
    safeDomain: '집청소·세탁',
    safeAltCategory: '수납·행거',
    searchKeyword: '무인양품',
    type: '이슈·주의',
    title: '무인양품 글로벌 시스템 점검 및 공식몰 공지·정품 유통 확인 권장',
    summary: '본사 물류·온라인 시스템 보안 점검 이슈 이후 공식 앱·스토어 공지사항과 정식 수입 제품 여부를 확인하고, 사칭 링크·비공식 리셀 주의를 당부하고 있습니다.'
  },
  {
    id: 'trend-20261128-hanssem-qc',
    date: '2026.11.28',
    brand: 'HANSSEM',
    matchBrand: 'HANSSEM|한샘',
    domain: '공간·가구',
    safeDomain: '공간·가구',
    safeAltCategory: '수납·행거',
    searchKeyword: '한샘',
    type: '이슈·주의',
    title: '보급형 시트지·랩핑 가구 필름 박리 및 친환경 등급(E0) 스펙 점검 체크',
    summary: '과거 한샘 주방 랩핑 도어 무상 교체 사례처럼 저가 PVC 필름·MDF 가구는 습기·열기에 따른 들뜸과 포름알데히드 방출 등급(E0 이상) 및 모서리 엣지 마감 확인이 중요합니다.'
  },
  {
    id: 'trend-20261128-carepod',
    date: '2026.11.28',
    brand: 'CAREPOD',
    matchBrand: 'CAREPOD|케어팟',
    domain: '주방·소형가전',
    safeDomain: '소형가전·주방',
    safeAltCategory: '소형가전·주방',
    searchKeyword: '케어팟 가습기',
    type: '이슈·주의',
    title: '가열식 가습기 화상 이슈 속 26년형 X50V 스텐 가습기 안전성 주목',
    summary: '최근 가열식 가습기 고온 화상 사고가 이슈화되면서 내솥 통스텐 분리 세척과 저온 가열·안전 설계를 강조한 케어팟 X50V(26년형) 등 스텐 수조 가습기 비교 수요가 늘고 있습니다.'
  },
  {
    id: 'trend-20261128-keychron',
    date: '2026.11.28',
    brand: 'Keychron',
    matchBrand: 'Keychron|키크론',
    domain: '데스크테리어',
    safeDomain: '데스크테리어',
    safeAltCategory: '데스크테리어',
    searchKeyword: '키크론 키보드',
    type: '신제품',
    title: '키크론 ZMK 무선 8K Q Ultra 및 자석축(HE) 라인업 확장',
    summary: '무선 환경에서 전력 효율과 8K 폴링레이트를 동시에 잡은 ZMK 펌웨어 기반 Q Ultra(Q1/Q3/Q6) 시리즈와 자석축 스위치 라인업이 공개돼 데스크·게이밍 겸용 선택지가 넓어졌습니다.'
  },
  {
    id: 'trend-20261128-benq',
    date: '2026.11.28',
    brand: 'BenQ',
    matchBrand: 'BenQ|벤큐',
    domain: '데스크테리어',
    safeDomain: '데스크테리어',
    safeAltCategory: '데스크테리어',
    searchKeyword: '벤큐',
    type: '신제품',
    title: '맥 전용 MA 시리즈(MA270S·MA320UG) · 개발자용 RD/디자이너용 PD 확장',
    summary: '맥북 색감 동기화를 지원하는 실버톤 MA 시리즈와 코딩·야간 작업에 특화된 RD270Q 등 작업 환경별 맞춤 모니터 출시가 이어지고 있습니다.'
  },
  {
    id: 'trend-20261128-logitech',
    date: '2026.11.28',
    brand: 'Logitech',
    matchBrand: 'Logitech|로지텍',
    domain: '데스크테리어',
    safeDomain: '데스크테리어',
    safeAltCategory: '데스크테리어',
    searchKeyword: '로지텍',
    type: '신제품',
    title: '로지텍 G PRO 차세대(X2 RAPID 자석축 · X3 SUPERSTRIKE) 공개',
    summary: '기존 MX Master 생산성 라인과 별개로 홀 효과(Hall Effect) 자석축 키보드와 초경량 마우스·헤드셋 신제품이 발표됐습니다.'
  },
  {
    id: 'trend-20261128-ikea-safety',
    date: '2026.11.28',
    brand: 'IKEA',
    matchBrand: 'IKEA|이케아',
    domain: '공간·가구',
    safeDomain: '공간·가구',
    safeAltCategory: '수납·행거',
    searchKeyword: '이케아',
    type: '이슈·주의',
    title: '이케아 과거 리콜(서랍장 전도·오드게르 의자·일부 충전기) 상시 체크 안내',
    summary: '중고 거래나 기존 자취방 보유 가구 중 앵커 미고정 서랍장, 일부 리콜 대상 충전기·회전의자 모델은 이케아 공식 리콜 공지에서 모델번호 대조가 필요합니다.'
  }
];
