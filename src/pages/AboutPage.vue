<template>
  <q-page class="page-wrap q-py-xl">
    <h1 class="page-title gradient-text">소개</h1>

    <div class="prose q-mt-lg">
      <p>
        안녕하세요. <strong>서기현</strong>입니다. 1975년생, INTJ와 INTP 사이 어딘가.
        장애인 권리 활동가이자 개발자로 살고 있습니다.
      </p>

      <p>
        뇌병변 장애로 사지마비가 있어, 마우스는 오른발로 움직이고 타이핑은 입에 문 젓가락으로 합니다.
        몸은 느려도 생각은 느리지 않습니다. 그래서 저는 늘 <strong>최소 입력으로 최대 결과</strong>를
        내는 방법을 고민합니다 — 이건 제 삶의 방식이자 일의 원칙입니다.
      </p>

      <h2>지금 하는 일</h2>
      <p>
        2026년 2월부터 <strong>가치이룸센터</strong>의 소장을 맡고 있습니다.
        그 전에는 10년 넘게 장애인자립생활센터판(노란들판)의 소장으로 일했습니다.
        자립생활은 '혼자 사는 것'이 아니라 '스스로 결정하는 것'이라는 믿음으로,
        사람들의 자기결정권을 넓히는 일을 합니다.
      </p>

      <h2>활동</h2>
      <ul>
        <li>장애인 자립생활 운동 — 권리는 주어지지 않고 만들어진다는 신념으로.</li>
        <li>파워체어풋볼(파워싸커) 국제 활동 — 휠체어로 누비는 그라운드.</li>
        <li>접근성과 기술의 접점에서, 정책이 코드가 되는 지점을 찾습니다.</li>
      </ul>

      <h2>개발</h2>
      <p>
        Linux 환경에서 Node.js와 Quasar로 앱을 만들고, AutoHotkey v2로 일상을 자동화합니다.
        요즘은 AI와 함께 일하는 '바이브코딩'에 빠져 있습니다 —
        손이 아니라 의도로 짓는 방식이, 입력이 비싼 저에게는 날개가 되어줍니다.
      </p>

      <h2>믿는 것</h2>
      <blockquote>
        기술의 가장 아름다운 쓸모는, 누군가의 한계를 지우는 것이다.
      </blockquote>

      <p>
        장애는 몸이 아니라 환경이 만듭니다. 계단이 장애를 만들지, 다리가 만들지 않습니다.
        그래서 저는 더 평등한 환경 — 물리적이든 디지털이든 — 을 짓는 일에 마음을 둡니다.
      </p>
    </div>

    <q-separator class="q-my-xl" />

    <h2 class="section-title q-mb-lg">걸어온 길</h2>
    <TimelineList :items="timeline" />

    <q-separator class="q-my-xl" />

    <div class="row q-gutter-sm">
      <q-btn
        outline
        no-caps
        color="primary"
        icon="mail"
        label="from104@gmail.com"
        type="a"
        href="mailto:from104@gmail.com"
      />
      <q-btn
        outline
        no-caps
        color="primary"
        icon="mdi-github"
        label="GitHub"
        type="a"
        href="https://github.com/from104"
        target="_blank"
        rel="noopener"
      />
    </div>
  </q-page>
</template>

<script setup>
import { useMeta } from 'quasar'
import TimelineList from 'components/TimelineList.vue'
import { timeline } from 'src/data/timeline'

useMeta({
  title: '소개',
  titleTemplate: (t) => `${t} · from104`,
  meta: {
    description: {
      name: 'description',
      content: '서기현 — 가치이룸센터 소장, 장애인 권리 활동가, 개발자. 의도로 짓는 사람.'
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
</style>
