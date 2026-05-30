<template>
  <q-page class="page-wrap q-py-xl">
    <h1 class="page-title gradient-text">블로그</h1>
    <p class="text-body1 text-grey-7 q-mt-sm q-mb-lg">
      권리와 기술이 만나는 지점들. 천천히, 그러나 멈추지 않고 씁니다.
    </p>

    <!-- 태그 필터 -->
    <div class="q-mb-lg row items-center q-gutter-xs">
      <q-chip
        clickable
        :selected="activeTag === null"
        :color="activeTag === null ? 'primary' : 'grey-3'"
        :text-color="activeTag === null ? 'white' : 'grey-9'"
        @click="activeTag = null"
      >
        전체
      </q-chip>
      <q-chip
        v-for="tag in tags"
        :key="tag"
        clickable
        :selected="activeTag === tag"
        :color="activeTag === tag ? 'primary' : 'grey-3'"
        :text-color="activeTag === tag ? 'white' : 'grey-9'"
        @click="activeTag = activeTag === tag ? null : tag"
      >
        {{ tag }}
      </q-chip>
    </div>

    <q-list separator>
      <q-item
        v-for="post in filtered"
        :key="post.slug"
        v-ripple
        clickable
        :to="{ name: 'post', params: { slug: post.slug } }"
        class="q-py-md rounded-borders"
      >
        <q-item-section>
          <q-item-label class="text-h6 text-weight-bold">{{ post.title }}</q-item-label>
          <q-item-label caption lines="2" class="q-mt-xs text-body2">
            {{ post.excerpt }}
          </q-item-label>
          <q-item-label class="q-mt-sm row items-center q-gutter-xs">
            <span class="text-caption text-grey-6">{{ formatDate(post.date) }}</span>
            <span class="text-caption text-grey-6">· {{ post.readingTime }}분</span>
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
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-icon name="chevron_right" color="grey-5" />
        </q-item-section>
      </q-item>
    </q-list>

    <div v-if="filtered.length === 0" class="text-center text-grey-6 q-py-xl">
      <q-icon name="inbox" size="48px" class="q-mb-sm" />
      <div>해당 태그의 글이 아직 없어요.</div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMeta } from 'quasar'
import { listPosts, allTags } from 'src/lib/posts'
import { formatDate } from 'src/lib/format'

useMeta({
  title: '블로그',
  titleTemplate: (t) => `${t} · from104`,
  meta: {
    description: {
      name: 'description',
      content: '서기현(from104)의 글 — 장애인권, 접근성, 개발, AI 바이브코딩.'
    }
  }
})

const posts = listPosts()
const tags = allTags()
const activeTag = ref(null)

const filtered = computed(() =>
  activeTag.value === null
    ? posts
    : posts.filter((p) => p.tags.includes(activeTag.value))
)
</script>

<style scoped lang="scss">
.page-title {
  font-size: clamp(2rem, 5vw, 2.8rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0;
}
body.body--dark .q-chip.bg-grey-3 {
  background: rgba(255, 255, 255, 0.1) !important;
  color: #e0e0e0 !important;
}
</style>
