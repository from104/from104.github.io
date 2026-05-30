<template>
  <q-page>
    <!-- 히어로 -->
    <section class="hero">
      <div class="page-wrap">
        <q-chip
          dense
          color="primary"
          text-color="white"
          class="q-mb-md text-weight-medium"
          icon="bolt"
        >
          가치이룸센터 소장 · 개발자 · 활동가
        </q-chip>

        <h1 class="hero-title">
          안녕하세요,<br />
          <span class="gradient-text">서기현</span>입니다.
        </h1>

        <p class="hero-sub">
          장애인의 권리를 위해 싸우고, 코드로 세상의 문턱을 낮춥니다.
          오른발로 마우스를, 입에 문 젓가락으로 키보드를 다루며 —
          <strong>의도로 짓는 사람</strong>입니다.
        </p>

        <div class="row q-gutter-sm q-mt-lg">
          <q-btn
            :to="{ name: 'projects' }"
            color="primary"
            unelevated
            no-caps
            size="md"
            label="프로젝트 보기"
            icon-right="arrow_forward"
            class="cta-btn"
          />
          <q-btn
            :to="{ name: 'about' }"
            outline
            color="primary"
            no-caps
            size="md"
            label="더 알아보기"
            class="cta-btn"
          />
        </div>
      </div>
    </section>

    <!-- 정체성 3축 -->
    <section class="page-wrap q-mt-xl">
      <div class="row q-col-gutter-md">
        <div
          v-for="role in roles"
          :key="role.title"
          class="col-12 col-sm-4"
        >
          <q-card flat bordered class="full-height role-card lift">
            <q-card-section>
              <q-icon :name="role.icon" size="32px" color="primary" />
              <div class="text-h6 text-weight-bold q-mt-sm">{{ role.title }}</div>
              <div class="text-body2 text-grey-7 q-mt-xs">{{ role.desc }}</div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </section>

    <!-- 주요 프로젝트 -->
    <section class="page-wrap q-mt-xl">
      <div class="row items-center justify-between q-mb-md">
        <h2 class="section-title">주요 프로젝트</h2>
        <q-btn
          :to="{ name: 'projects' }"
          flat
          dense
          no-caps
          color="primary"
          label="전체 보기"
          icon-right="chevron_right"
        />
      </div>
      <div class="row q-col-gutter-md">
        <div
          v-for="p in featured"
          :key="p.name"
          class="col-12 col-sm-6"
        >
          <ProjectCard :project="p" />
        </div>
      </div>
    </section>

    <!-- 최근 글 -->
    <section class="page-wrap q-mt-xl q-mb-xl">
      <div class="row items-center justify-between q-mb-md">
        <h2 class="section-title">최근 글</h2>
        <q-btn
          :to="{ name: 'blog' }"
          flat
          dense
          no-caps
          color="primary"
          label="블로그"
          icon-right="chevron_right"
        />
      </div>
      <q-list separator>
        <q-item
          v-for="post in recentPosts"
          :key="post.slug"
          v-ripple
          clickable
          :to="{ name: 'post', params: { slug: post.slug } }"
          class="rounded-borders"
        >
          <q-item-section>
            <q-item-label class="text-weight-bold text-body1">{{ post.title }}</q-item-label>
            <q-item-label caption lines="2">{{ post.excerpt }}</q-item-label>
          </q-item-section>
          <q-item-section side top>
            <q-item-label caption>{{ formatDate(post.date) }}</q-item-label>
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
      content: '서기현(from104) — 가치이룸센터 소장, 장애인 권리 활동가, 개발자. 포트폴리오와 블로그.'
    }
  }
})

const roles = [
  {
    icon: 'campaign',
    title: '활동가',
    desc: '장애인 자립생활과 권리를 위해 현장에서 싸웁니다. 파워체어풋볼 국제 활동도 함께.'
  },
  {
    icon: 'code',
    title: '개발자',
    desc: 'Linux · Node.js · Quasar · AutoHotkey. AI와 함께 의도를 코드로 옮깁니다.'
  },
  {
    icon: 'volunteer_activism',
    title: '리더',
    desc: '가치이룸센터 소장. 사람과 기술을 연결해 더 평등한 환경을 만듭니다.'
  }
]

const featured = projects.filter((p) => p.featured)
const recentPosts = listPosts().slice(0, 3)
</script>

<style scoped lang="scss">
.hero {
  padding: 4.5rem 0 1rem;
}
.hero-title {
  font-size: clamp(2.2rem, 6vw, 3.4rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 1.2rem;
}
.hero-sub {
  font-size: clamp(1.05rem, 2.4vw, 1.25rem);
  line-height: 1.7;
  max-width: 38rem;
  word-break: keep-all;
  color: var(--q-dark);
  opacity: 0.85;
}
body.body--dark .hero-sub {
  color: #fff;
}
.cta-btn {
  border-radius: 12px;
  padding: 0.45rem 1.1rem;
}
.section-title {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0;
}
.role-card {
  border-radius: 16px;
}
</style>
