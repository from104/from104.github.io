// 빌드 후처리: GitHub Pages용 SPA fallback
// history 모드에서 /blog/xxx 같은 경로로 '직접' 접근하면 GitHub Pages는
// 그 경로의 파일을 찾다 실패한다. 404.html을 index.html과 동일하게 두면
// 브라우저가 그 페이지를 받아 Vue Router가 클라이언트에서 라우팅한다.
import { copyFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist', 'spa')
const index = join(dist, 'index.html')

if (!existsSync(index)) {
  console.error('✗ dist/spa/index.html 이 없습니다. 먼저 quasar build 를 실행하세요.')
  process.exit(1)
}

copyFileSync(index, join(dist, '404.html'))
writeFileSync(join(dist, '.nojekyll'), '')

console.log('✓ SPA fallback 생성: 404.html, .nojekyll')
