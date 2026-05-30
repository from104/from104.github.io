<template>
  <q-page class="page-wrap page-wrap--wide q-py-xl">
    <h1 class="page-title gradient-text">프로젝트</h1>
    <p class="text-body1 text-grey-7 q-mt-sm q-mb-xl">
      손과 마음으로 지은 것들. 도구는 늘 사람을 향합니다.
    </p>

    <div class="row q-col-gutter-md">
      <div
        v-for="p in projects"
        :key="p.name"
        class="col-12 col-sm-6 col-md-4"
      >
        <ProjectCard :project="p" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { useMeta } from 'quasar'
import { projects } from 'src/data/projects'
import ProjectCard from 'components/ProjectCard.vue'

useMeta({
  title: '프로젝트',
  titleTemplate: (t) => `${t} · from104`,
  meta: {
    description: {
      name: 'description',
      content: 'QCalc, n2md 등 서기현(from104)이 만든 프로젝트 모음.'
    }
  }
})
</script>

<style scoped lang="scss">
.page-title {
  font-size: clamp(2rem, 5vw, 2.8rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0;
}
</style>
