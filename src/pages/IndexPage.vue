<template>
  <q-page>
    <!-- 소개: 한 줄이면 충분하다 -->
    <section class="intro page-wrap">
      <p class="intro-line">
        서기현<span class="handle">from104</span>
      </p>
      <p class="intro-sub">
        가치이룸센터에서 일하고, 필요한 도구를 만듭니다.
        만든 것과 쓴 글을 여기에 둡니다.
      </p>
    </section>

    <!-- 프로젝트 -->
    <section class="page-wrap q-mt-xl">
      <div class="row items-baseline justify-between q-mb-md">
        <h2 class="section-title">프로젝트</h2>
        <router-link :to="{ name: 'projects' }" class="more-link">전체</router-link>
      </div>
      <div class="row q-col-gutter-md">
        <div
          v-for="p in projects"
          :key="p.name"
          class="col-12 col-md-4"
        >
          <ProjectCard :project="p" />
        </div>
      </div>
    </section>

    <!-- 글 -->
    <section class="page-wrap q-mt-xl q-mb-xl">
      <div class="row items-baseline justify-between q-mb-sm">
        <h2 class="section-title">글</h2>
        <router-link :to="{ name: 'blog' }" class="more-link">전체</router-link>
      </div>
      <q-list separator>
        <q-item
          v-for="post in recentPosts"
          :key="post.slug"
          v-ripple
          clickable
          :to="{ name: 'post', params: { slug: post.slug } }"
          class="post-row"
        >
          <q-item-section>
            <q-item-label class="text-weight-medium text-body1">{{ post.title }}</q-item-label>
            <q-item-label caption lines="1">{{ post.excerpt }}</q-item-label>
          </q-item-section>
          <q-item-section side top>
            <q-item-label caption class="post-date">{{ formatDate(post.date) }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </section>
  </q-page>
</template>

<script setup>
import { useMeta } from 'quasar'
import { projects } from 'src/data/projects'
import { listPosts } from 'src/lib/posts'
import { formatDate } from 'src/lib/format'
import ProjectCard from 'components/ProjectCard.vue'

useMeta({
  title: '홈',
  titleTemplate: (t) => `${t} · from104`,
  meta: {
    description: {
      name: 'description',
      content: '서기현(from104)의 프로젝트와 글. UNIM · QCalc · n2md.'
    }
  }
})

const recentPosts = listPosts().slice(0, 5)
</script>

<style scoped lang="scss">
.intro {
  padding-top: 3.5rem;
}
.intro-line {
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 0.4rem;
}
.handle {
  margin-left: 0.6rem;
  font-size: 0.95rem;
  font-weight: 500;
  opacity: 0.55;
  letter-spacing: 0;
}
.intro-sub {
  font-size: 1.05rem;
  line-height: 1.7;
  max-width: 36rem;
  word-break: keep-all;
  margin: 0;
  opacity: 0.8;
}
.section-title {
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin: 0;
}
.more-link {
  font-size: 0.9rem;
  color: inherit;
  opacity: 0.55;
  text-decoration: none;
  &:hover {
    opacity: 1;
    text-decoration: underline;
  }
}
.post-row {
  border-radius: 8px;
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}
.post-date {
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
</style>
