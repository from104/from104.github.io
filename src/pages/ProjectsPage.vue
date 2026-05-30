<template>
  <q-page class="page-wrap page-wrap--wide q-py-xl">
    <h1 class="page-title gradient-text">프로젝트</h1>
    <p class="text-body1 text-grey-7 q-mt-sm q-mb-lg">
      손과 마음으로 지은 것들. 도구는 늘 사람을 향합니다.
      대부분은 <strong>ATIT</strong>에서 만드는 포용기술(InclusiTech)의 일부입니다.
    </p>

    <!-- 카테고리 필터 -->
    <div class="q-mb-lg row items-center q-gutter-xs">
      <q-chip
        clickable
        :selected="active === null"
        :color="active === null ? 'primary' : 'grey-3'"
        :text-color="active === null ? 'white' : 'grey-9'"
        @click="active = null"
      >
        전체
      </q-chip>
      <q-chip
        v-for="c in categories"
        :key="c.key"
        clickable
        :icon="c.icon"
        :selected="active === c.key"
        :color="active === c.key ? 'primary' : 'grey-3'"
        :text-color="active === c.key ? 'white' : 'grey-9'"
        @click="active = active === c.key ? null : c.key"
      >
        {{ c.label }}
      </q-chip>
    </div>

    <div class="row q-col-gutter-md">
      <div
        v-for="p in filtered"
        :key="p.name"
        class="col-12 col-sm-6 col-md-4"
      >
        <ProjectCard :project="p" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMeta } from 'quasar'
import { projects, categories } from 'src/data/projects'
import ProjectCard from 'components/ProjectCard.vue'

useMeta({
  title: '프로젝트',
  titleTemplate: (t) => `${t} · from104`,
  meta: {
    description: {
      name: 'description',
      content: 'UNIM, QCalc, AIyagi, mocil 등 서기현(from104)이 만든 프로젝트 모음.'
    }
  }
})

const active = ref(null)
const filtered = computed(() =>
  active.value === null
    ? projects
    : projects.filter((p) => p.category === active.value)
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
