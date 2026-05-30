// 포트폴리오 데이터
// featured: 홈/프로젝트 상단에 강조. 정렬은 배열 순서를 따른다.

export const projects = [
  {
    name: 'QCalc',
    tagline: '다목적 계산기 (Linux · Windows · Android)',
    description:
      'Quasar로 만든 크로스플랫폼 계산기. 단위·통화·진법 변환을 한 곳에서. Flathub에 io.github.from104.qcalc로 배포 중.',
    tags: ['Quasar', 'TypeScript', 'Capacitor', 'Flatpak'],
    repo: 'https://github.com/from104/qcalc',
    link: 'https://flathub.org/apps/io.github.from104.qcalc',
    linkLabel: 'Flathub',
    icon: 'calculate',
    featured: true,
    stars: 2
  },
  {
    name: 'n2md',
    tagline: 'Nothing to Markdown',
    description:
      '다양한 문서 포맷을 깔끔한 Markdown으로 변환하는 CLI/GUI 도구. 세컨드 브레인 워크플로우의 입력 파이프라인.',
    tags: ['Python', 'CLI', 'GUI', '문서변환'],
    repo: 'https://github.com/from104/n2md',
    icon: 'sync_alt',
    featured: true
  },
  {
    name: 'from104.github.io',
    tagline: '바로 이 사이트',
    description:
      'Quasar SPA로 만든 포트폴리오 + 블로그. 마크다운 블로그 엔진을 직접 붙였고, GitHub Actions로 자동 배포된다. 접근성을 기본값으로 설계.',
    tags: ['Quasar', 'Vue 3', 'GitHub Pages'],
    repo: 'https://github.com/from104/from104.github.io',
    icon: 'language',
    featured: true
  },
  {
    name: 'AutoHotkey 워크플로우',
    tagline: '입력을 압축하는 외골격',
    description:
      'AutoHotkey v2로 만든 개인 자동화 모음. 반복 입력을 한 번의 키로 줄여, 타이핑 비용이 큰 환경에서도 빠르게 일하게 해준다.',
    tags: ['AutoHotkey v2', '자동화', '접근성'],
    icon: 'keyboard',
    featured: false
  },
  {
    name: 'AI 비서 시스템',
    tagline: '세라 · 디지털 파트너',
    description:
      'Claude Code와 OpenClaw를 엮어 만든 개인 AI 비서 체계. 볼트 정리, 지식 검색, 업무 보조를 자동화한다. 의도로 일하는 바이브코딩의 실험장.',
    tags: ['Claude Code', 'OpenClaw', 'Node.js', 'AI'],
    icon: 'smart_toy',
    featured: false
  }
]
