<template>
  <q-page class="page-wrap q-py-xl">
    <h1 class="page-title gradient-text">활동</h1>
    <p class="text-body1 text-grey-7 q-mt-sm q-mb-xl">
      활동가로, 리더로, 개발자로 — 네 갈래의 길이 결국 한 곳을 향합니다.
      더 평등한 세상.
    </p>

    <!-- 활동 영역 -->
    <div class="column q-gutter-lg">
      <q-card
        v-for="a in activities"
        :key="a.key"
        flat
        bordered
        class="activity-card"
      >
        <q-card-section class="row items-start no-wrap q-gutter-md">
          <q-avatar
            :color="a.color"
            text-color="white"
            size="56px"
            rounded
          >
            <q-icon :name="a.icon" size="30px" />
          </q-avatar>
          <div class="col">
            <div class="text-h6 text-weight-bold">{{ a.title }}</div>
            <div class="text-body2 text-grey-7 q-mt-xs">{{ a.summary }}</div>
            <q-list dense class="q-mt-sm">
              <q-item
                v-for="(p, i) in a.points"
                :key="i"
                class="q-px-none"
              >
                <q-item-section avatar style="min-width: 28px">
                  <q-icon :name="'check_circle'" :color="a.color" size="18px" />
                </q-item-section>
                <q-item-section class="text-body2">{{ p }}</q-item-section>
              </q-item>
            </q-list>
          </div>
        </q-card-section>
      </q-card>
    </div>

    <!-- 글 모음 -->
    <h2 class="section-title q-mt-xl q-mb-xs">써온 글들</h2>
    <p class="text-body2 text-grey-7 q-mb-lg">
      몸과 권리, 자립을 기록해온 칼럼과 에세이. 일부는
      <router-link :to="{ name: 'blog' }" class="text-primary">블로그</router-link>에서
      새로 다듬어 싣고 있습니다.
    </p>

    <div class="column q-gutter-md">
      <q-card
        v-for="g in writingGroups"
        :key="g.group"
        flat
        bordered
        class="writing-card"
      >
        <q-card-section>
          <div class="text-subtitle1 text-weight-bold">{{ g.group }}</div>
          <div class="text-caption text-grey-7 q-mt-xs">{{ g.note }}</div>
          <div class="q-mt-sm row q-gutter-xs">
            <q-chip
              v-for="item in g.items"
              :key="item.title"
              dense
              square
              size="sm"
              color="grey-3"
              text-color="grey-9"
              icon="article"
            >
              {{ item.title }}
            </q-chip>
          </div>
        </q-card-section>
      </q-card>
    </div>

    <q-banner rounded class="bg-grey-2 q-mt-xl text-body2">
      <template #avatar>
        <q-icon name="lock" color="grey-7" />
      </template>
      원문 전체는 사적·내부 자료가 섞여 있어 공개 범위를 고르고 있습니다.
      궁금한 글이 있다면 <a href="mailto:from104@gmail.com" class="text-primary">메일</a>로 물어봐 주세요.
    </q-banner>
  </q-page>
</template>

<script setup>
import { useMeta } from 'quasar'
import { activities } from 'src/data/activities'
import { writingGroups } from 'src/data/writings'

useMeta({
  title: '활동',
  titleTemplate: (t) => `${t} · from104`,
  meta: {
    description: {
      name: 'description',
      content: '서기현의 활동 — 자립생활 운동, 장애인 권리, 파워체어풋볼, 포용기술과 글쓰기.'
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
.section-title {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0;
}
.activity-card,
.writing-card {
  border-radius: 16px;
}
.writing-card :deep(.q-chip) {
  margin: 2px 4px 2px 0;
}
body.body--dark .q-chip.bg-grey-3 {
  background: rgba(255, 255, 255, 0.1) !important;
  color: #e0e0e0 !important;
}
body.body--dark .bg-grey-2 {
  background: rgba(255, 255, 255, 0.06) !important;
}
</style>
