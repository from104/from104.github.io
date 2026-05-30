<template>
  <q-page class="page-wrap page-wrap--wide q-py-xl">
    <h1 class="page-title gradient-text">프로젝트</h1>
    <p class="text-body1 text-grey-7 q-mt-sm q-mb-xl">
      필요해서 만들고, 즐거워서 키운 것들.
      입력기 하나, 계산기 하나, 변환기 하나 — 모두 내 불편에서 시작됐습니다.
    </p>

    <div class="row q-col-gutter-md">
      <div
        v-for="p in projects"
        :key="p.name"
        class="col-12 col-md-6"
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
      content: 'UNIM(한국어 입력기), QCalc(계산기), n2md(HWP→MD 변환기) — 서기현이 만든 오픈소스.'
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
