// 블로그 엔진
// src/posts/*.md 파일을 빌드 타임에 읽어 메타데이터 + 렌더링된 HTML을 제공한다.
// frontmatter는 의존성 없이 가볍게 직접 파싱한다 (key: value, 배열, 따옴표 지원).

import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'

const md = new MarkdownIt({
  html: true,
  linkify: true,
  breaks: false,
  typographer: true
}).use(anchor, {
  permalink: anchor.permalink.headerLink(),
  level: [2, 3]
})

// 외부 링크는 새 탭 + 안전 속성으로 열기
const defaultRender =
  md.renderer.rules.link_open ||
  function (tokens, idx, options, env, self) {
    return self.renderToken(tokens, idx, options)
  }
md.renderer.rules.link_open = function (tokens, idx, options, env, self) {
  const href = tokens[idx].attrGet('href') || ''
  if (/^https?:\/\//.test(href)) {
    tokens[idx].attrSet('target', '_blank')
    tokens[idx].attrSet('rel', 'noopener noreferrer')
  }
  return defaultRender(tokens, idx, options, env, self)
}

// --- frontmatter 파서 -------------------------------------------------------
function parseValue(raw) {
  const v = raw.trim()
  if (v === '') return ''
  // 인라인 배열: [a, b, c]
  if (v.startsWith('[') && v.endsWith(']')) {
    return v
      .slice(1, -1)
      .split(',')
      .map((s) => stripQuotes(s.trim()))
      .filter((s) => s.length > 0)
  }
  return stripQuotes(v)
}

function stripQuotes(s) {
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    return s.slice(1, -1)
  }
  return s
}

function parseFrontmatter(raw) {
  const match = /^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?/.exec(raw)
  if (!match) return { data: {}, content: raw }

  const data = {}
  const lines = match[1].split(/\r?\n/)
  let currentKey = null

  for (const line of lines) {
    if (!line.trim()) continue
    // 리스트 항목: "  - 값"
    const listItem = /^\s*-\s+(.*)$/.exec(line)
    if (listItem && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = []
      data[currentKey].push(stripQuotes(listItem[1].trim()))
      continue
    }
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (kv) {
      currentKey = kv[1]
      const val = kv[2]
      data[currentKey] = val === '' ? [] : parseValue(val)
    }
  }

  return { data, content: raw.slice(match[0].length) }
}

// --- 유틸 -------------------------------------------------------------------
function slugFromPath(path) {
  return path.split('/').pop().replace(/\.md$/, '')
}

function readingTime(text) {
  // 한국어 분당 ~500자, 공백 제외 글자 수 기준
  const chars = text.replace(/\s/g, '').length
  return Math.max(1, Math.round(chars / 500))
}

function makeExcerpt(content, fallback) {
  if (fallback) return fallback
  const plain = content
    .replace(/^#.*$/gm, '')
    .replace(/[#>*`_~\-]/g, '')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
  return plain.slice(0, 120) + (plain.length > 120 ? '…' : '')
}

// --- 포스트 로드 ------------------------------------------------------------
const modules = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
})

const allPosts = Object.entries(modules)
  .map(([path, raw]) => {
    const { data, content } = parseFrontmatter(raw)
    const slug = data.slug || slugFromPath(path)
    return {
      slug,
      title: data.title || slug,
      date: data.date || '',
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
      excerpt: makeExcerpt(content, data.description || data.excerpt),
      draft: data.draft === true || data.draft === 'true',
      readingTime: readingTime(content),
      _content: content
    }
  })
  .filter((p) => !p.draft)
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

export function listPosts() {
  return allPosts.map(({ _content, ...meta }) => meta)
}

export function getPost(slug) {
  const post = allPosts.find((p) => p.slug === slug)
  if (!post) return null
  const { _content, ...meta } = post
  return { ...meta, html: md.render(_content) }
}

export function allTags() {
  const set = new Set()
  for (const p of allPosts) p.tags.forEach((t) => set.add(t))
  return [...set].sort()
}
