// 포트폴리오 데이터
// category: 'access'(접근성·입력기) | 'ai'(AI·창작) | 'il'(자립생활·운영) | 'tool'(생산성·유틸) | 'web'
// featured: 홈/상단에 강조.

export const categories = [
  { key: 'access', label: '접근성 · 입력기', icon: 'accessibility_new' },
  { key: 'ai', label: 'AI · 창작', icon: 'auto_awesome' },
  { key: 'il', label: '자립생활 · 운영', icon: 'diversity_3' },
  { key: 'tool', label: '생산성 · 유틸리티', icon: 'build' },
  { key: 'web', label: '웹', icon: 'language' }
]

export const projects = [
  {
    name: 'UNIM',
    category: 'access',
    tagline: '차세대 범용 입력기 (Universal Next-generation Input Method)',
    description:
      'Rust로 작성한 오픈소스 한국어 입력기 엔진(IME). 모든 주요 플랫폼에서 고성능·확장형 타이핑을 목표로 한다. GTK·Qt 연동, GNOME 확장, 트레이·인디케이터·D-Bus·타이핑 연습까지 갖춘 모노레포. 입력이 비싼 사람에게 입력기는 곧 자유다.',
    tags: ['Rust', 'IME', 'GNOME', 'GTK/Qt', 'D-Bus', 'Linux'],
    repo: 'https://github.com/from104/unim',
    icon: 'keyboard',
    featured: true,
    badge: 'ATIT'
  },
  {
    name: 'QCalc',
    category: 'tool',
    tagline: '다목적 계산기 (Linux · Windows · Android)',
    description:
      '5종 계산기(일반·단위·환율·진법·수식)와 8개 언어를 한 앱에. 키보드 친화적이고 깔끔하다. Flathub·Snapcraft에 io.github.from104.qcalc로 배포 중.',
    tags: ['Quasar', 'TypeScript', 'Capacitor', 'Electron', 'Flatpak'],
    repo: 'https://github.com/from104/qcalc',
    link: 'https://flathub.org/apps/io.github.from104.qcalc',
    linkLabel: 'Flathub',
    icon: 'calculate',
    featured: true,
    stars: 2,
    badge: 'ATIT'
  },
  {
    name: 'AIyagi',
    category: 'ai',
    tagline: 'AI 집필 보조 + 웹소설 공유 플랫폼',
    description:
      '작가가 AI와 함께 쓰고, 독자가 모여 읽는 곳. 작가용 AI 도구(이어쓰기·재작성·묘사·대화 생성, 스마트 노트, 심층 세계관)와 독자용 웹소설 플랫폼(회차 구독·정산·AI 라벨링·모더레이션)을 한 모노레포에. 한국 웹소설과 글로벌 AI 창작 시장을 함께 겨눈다.',
    tags: ['Vue 3', 'Quasar', 'TypeScript', 'Pinia', 'AI'],
    repo: 'https://github.com/from104/AIyagi',
    icon: 'menu_book',
    featured: true
  },
  {
    name: 'mocil',
    category: 'il',
    tagline: '장애인 자립생활센터 관리 프로그램',
    description:
      '센터 현장에서 직접 굴러본 사람이 만든 자립생활센터 운영 관리 도구. 활동가의 업무를 줄여, 사람을 만나는 일에 시간을 돌려준다. 현장 경험과 개발이 만나는 지점.',
    tags: ['Quasar', 'Vue', '자립생활', '현장도구'],
    icon: 'diversity_3',
    featured: true,
    badge: 'ATIT'
  },
  {
    name: 'n2md',
    category: 'tool',
    tagline: 'Nothing to Markdown',
    description:
      '다양한 문서 포맷을 깔끔한 Markdown으로 변환하는 CLI/GUI 도구. 세컨드 브레인 워크플로우의 입력 파이프라인.',
    tags: ['Python', 'CLI', 'GUI', '문서변환'],
    repo: 'https://github.com/from104/n2md',
    icon: 'sync_alt',
    featured: false
  },
  {
    name: 'from104.github.io',
    category: 'web',
    tagline: '바로 이 사이트',
    description:
      'Quasar SPA로 만든 포트폴리오 + 블로그. 마크다운 블로그 엔진을 직접 붙였고, GitHub Actions로 자동 배포된다. 접근성을 기본값으로 설계.',
    tags: ['Quasar', 'Vue 3', 'GitHub Pages'],
    repo: 'https://github.com/from104/from104.github.io',
    icon: 'language',
    featured: false
  },
  {
    name: 'HangulUtil',
    category: 'access',
    tagline: '한글 처리 유틸리티',
    description:
      '한글의 자모 분해·조합·검색을 다루는 자바 라이브러리. 한국어 입력과 텍스트 처리의 밑돌.',
    tags: ['Java', '한글', '라이브러리'],
    repo: 'https://github.com/from104/HangulUtil',
    icon: 'translate',
    featured: false
  },
  {
    name: 'KoreanSoftKey',
    category: 'access',
    tagline: '안드로이드 한국어 소프트 키보드',
    description:
      '초기작. 안드로이드용 한국어 소프트 키보드. 한국어 입력을 직접 손보기 시작한 출발점이었다.',
    tags: ['Java', 'Android', '키보드'],
    repo: 'https://github.com/from104/KoreanSoftKey',
    icon: 'smartphone',
    featured: false
  }
]
