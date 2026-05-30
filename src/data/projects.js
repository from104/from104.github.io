// 포트폴리오 데이터 — 공개 프로젝트는 셋. 필요해서 만들고, 즐거워서 키운 것들.

export const projects = [
  {
    name: 'UNIM',
    tagline: '한/영 상태를 알아서 바꿔주는 한국어 입력기',
    description:
      'Rust로 만든 차세대 한국어 입력기 엔진(IME). 가장 큰 무기는 한/영 상태 자동 전환 — 한영 키를 일일이 누르지 않아도 입력 맥락을 읽어 한글과 영문을 알아서 오간다. "영문 상태에서 한글을 쳐 허무했던" 그 순간들을 없애는 게 목표다. 입력이 비싼 사람에게, 키 하나 덜 누르는 일은 곧 자유다.',
    tags: ['Rust', 'IME', '한/영 자동전환', 'Linux'],
    repo: 'https://github.com/from104/unim',
    icon: 'keyboard',
    featured: true
  },
  {
    name: 'QCalc',
    tagline: '졸업과제를 어디까지 키울 수 있을까',
    description:
      '사이버대학 졸업과제로 시작한 계산기. "하나의 과제를 끝까지 발전시키면 어디에 닿을까"라는 순수한 탐구이자, 새 기술과 바이브코딩을 마음껏 실험하는 놀이터다. 그렇게 5종 계산기(일반·단위·환율·진법·수식)와 8개 언어로 자라 Flathub·Snapcraft까지 올랐다.',
    tags: ['Quasar', 'TypeScript', '바이브코딩', 'Flatpak'],
    repo: 'https://github.com/from104/qcalc',
    link: 'https://flathub.org/apps/io.github.from104.qcalc',
    linkLabel: 'Flathub',
    icon: 'calculate',
    featured: true,
    stars: 2
  },
  {
    name: 'n2md',
    tagline: 'HWP → Markdown, 빡쳐서 직접 만든 변환기',
    description:
      'HWP를 Markdown으로 바꾸려니 도구가 죄다 유료이거나 웹 서비스뿐이었다. 내 문서를 남의 서버에 올리기도 싫고, 답답해서 직접 만들었다. 로컬에서, 공짜로, 한 번에. 불편이 곧 가장 정직한 동기다.',
    tags: ['Python', 'HWP', 'Markdown', 'CLI/GUI'],
    repo: 'https://github.com/from104/n2md',
    icon: 'sync_alt',
    featured: true
  }
]
