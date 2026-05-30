<template>
  <q-page class="flex flex-center column text-center q-pa-md">
    <div class="text-h1 text-weight-bold gradient-text">404</div>
    <div class="text-h6 q-mt-md">길을 잃으셨네요.</div>
    <p class="text-grey-6 q-mt-sm" style="max-width: 28rem">
      찾으시는 페이지가 없어요. 주소가 바뀌었거나 사라졌을 수 있어요.
    </p>
    <q-btn
      :to="{ name: 'home' }"
      color="primary"
      unelevated
      no-caps
      icon="home"
      label="홈으로 돌아가기"
      class="q-mt-lg"
    />
  </q-page>
</template>

<script setup>
import { useMeta } from 'quasar'

useMeta({ title: '404 · from104' })
</script>
