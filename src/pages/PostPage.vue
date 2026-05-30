<template>
  <q-page class="page-wrap q-py-xl">
    <template v-if="post">
      <q-btn
        :to="{ name: 'blog' }"
        flat
        dense
        no-caps
        color="primary"
        icon="arrow_back"
        label="블로그"
        class="q-mb-lg"
      />

      <header class="q-mb-lg">
        <h1 class="post-title">{{ post.title }}</h1>
        <div class="row items-center q-gutter-xs q-mt-sm text-grey-6">
          <span class="text-body2">{{ formatDate(post.date) }}</span>
          <span class="text-body2">· 읽는 데 {{ post.readingTime }}분</span>
        </div>
        <div class="q-mt-sm row q-gutter-xs">
          <q-chip
            v-for="tag in post.tags"
            :key="tag"
            dense
            square
            size="sm"
            color="grey-3"
            text-color="grey-9"
          >
            {{ tag }}
          </q-chip>
        </div>
      </header>

      <q-separator class="q-mb-lg" />

      <article class="prose" v-html="post.html" />

      <q-separator class="q-my-xl" />

      <div class="row items-center justify-between">
        <q-btn
          :to="{ name: 'blog' }"
          flat
          no-caps
          color="primary"
          icon="arrow_back"
          label="목록으로"
        />
        <q-btn
          flat
          round
          icon="arrow_upward"
          aria-label="맨 위로"
          @click="scrollTop"
        />
      </div>
    </template>

    <!-- 없는 글 -->
    <div v-else class="text-center q-py-xl">
      <q-icon name="search_off" size="64px" color="grey-5" class="q-mb-md" />
      <div class="text-h6">글을 찾을 수 없어요</div>
      <p class="text-grey-6">주소가 바뀌었거나 삭제된 글일 수 있어요.</p>
      <q-btn
        :to="{ name: 'blog' }"
        color="primary"
        unelevated
        no-caps
        label="블로그로 돌아가기"
        class="q-mt-md"
      />
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMeta } from 'quasar'
import { getPost } from 'src/lib/posts'
import { formatDate } from 'src/lib/format'

const route = useRoute()
const post = computed(() => getPost(route.params.slug))

useMeta(() => ({
  title: post.value ? post.value.title : '글 없음',
  titleTemplate: (t) => `${t} · from104`,
  meta: {
    description: {
      name: 'description',
      content: post.value ? post.value.excerpt : '서기현(from104)의 블로그'
    }
  }
}))

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped lang="scss">
.post-title {
  font-size: clamp(1.8rem, 5vw, 2.6rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  margin: 0;
  word-break: keep-all;
}
body.body--dark .q-chip.bg-grey-3 {
  background: rgba(255, 255, 255, 0.1) !important;
  color: #e0e0e0 !important;
}
</style>
