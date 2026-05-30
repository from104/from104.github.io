<template>
  <q-layout view="hHh lpR fFf">
    <q-header
      reveal
      :class="headerClass"
      class="text-body1"
    >
      <q-toolbar class="container-narrow q-mx-auto q-py-sm">
        <!-- 로고 -->
        <q-toolbar-title shrink class="row items-center no-wrap">
          <router-link
            :to="{ name: 'home' }"
            class="row items-center no-wrap text-weight-bold logo-link"
            aria-label="홈으로"
          >
            <span class="logo-mark gradient-text">from104</span>
          </router-link>
        </q-toolbar-title>

        <q-space />

        <!-- 데스크톱 네비 -->
        <nav class="gt-sm row items-center q-gutter-xs" aria-label="주요 메뉴">
          <q-btn
            v-for="link in navLinks"
            :key="link.name"
            :to="{ name: link.name }"
            :label="link.label"
            flat
            no-caps
            class="nav-btn"
          />
        </nav>

        <q-separator vertical inset class="gt-sm q-mx-sm" />

        <!-- 다크모드 토글 -->
        <q-btn
          round
          flat
          :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
          :aria-label="$q.dark.isActive ? '라이트 모드로 전환' : '다크 모드로 전환'"
          @click="toggleDark"
        >
          <q-tooltip>{{ $q.dark.isActive ? '라이트 모드' : '다크 모드' }}</q-tooltip>
        </q-btn>

        <!-- GitHub -->
        <q-btn
          round
          flat
          icon="mdi-github"
          type="a"
          href="https://github.com/from104"
          target="_blank"
          rel="noopener"
          aria-label="GitHub 프로필 (새 탭)"
        >
          <q-tooltip>GitHub</q-tooltip>
        </q-btn>

        <!-- 모바일 메뉴 버튼 -->
        <q-btn
          class="lt-md"
          round
          flat
          icon="menu"
          aria-label="메뉴 열기"
          @click="drawer = true"
        />
      </q-toolbar>
    </q-header>

    <!-- 모바일 드로어 -->
    <q-drawer
      v-model="drawer"
      side="right"
      overlay
      behavior="mobile"
      :width="260"
    >
      <q-list padding>
        <q-item-label header class="text-weight-bold gradient-text text-h6">
          from104
        </q-item-label>
        <q-item
          v-for="link in navLinks"
          :key="link.name"
          v-ripple
          clickable
          :to="{ name: link.name }"
          @click="drawer = false"
        >
          <q-item-section avatar>
            <q-icon :name="link.icon" />
          </q-item-section>
          <q-item-section>{{ link.label }}</q-item-section>
        </q-item>
        <q-separator class="q-my-sm" />
        <q-item
          v-ripple
          clickable
          type="a"
          href="https://github.com/from104"
          target="_blank"
          rel="noopener"
        >
          <q-item-section avatar><q-icon name="mdi-github" /></q-item-section>
          <q-item-section>GitHub</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view v-slot="{ Component }">
        <transition
          appear
          enter-active-class="animated fadeIn"
          leave-active-class="animated fadeOut"
          :duration="180"
        >
          <component :is="Component" />
        </transition>
      </router-view>
    </q-page-container>

    <!-- 푸터 -->
    <q-footer class="bg-transparent text-grey-7 q-pa-none">
      <div class="container-narrow q-mx-auto q-px-md q-py-lg">
        <q-separator class="q-mb-md" />
        <div class="row items-center justify-between q-gutter-y-sm">
          <div class="text-caption">
            © {{ year }} 서기현 (from104). 손과 마음으로 짓다.
          </div>
          <div class="row q-gutter-sm">
            <q-btn
              flat
              round
              size="sm"
              icon="mdi-github"
              type="a"
              href="https://github.com/from104"
              target="_blank"
              rel="noopener"
              aria-label="GitHub"
            />
            <q-btn
              flat
              round
              size="sm"
              icon="mail"
              type="a"
              href="mailto:from104@gmail.com"
              aria-label="이메일"
            />
          </div>
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const drawer = ref(false)
const year = new Date().getFullYear()

const navLinks = [
  { name: 'home', label: '홈', icon: 'home' },
  { name: 'about', label: '소개', icon: 'person' },
  { name: 'activities', label: '활동', icon: 'volunteer_activism' },
  { name: 'projects', label: '프로젝트', icon: 'code' },
  { name: 'blog', label: '블로그', icon: 'article' }
]

const headerClass = computed(() =>
  $q.dark.isActive
    ? 'bg-dark-blur text-white'
    : 'bg-light-blur text-dark'
)

function toggleDark() {
  $q.dark.toggle()
  // 사용자의 선택을 기억
  try {
    localStorage.setItem('from104-dark', $q.dark.isActive ? '1' : '0')
  } catch (e) {
    /* 무시 */
  }
}
</script>

<style scoped lang="scss">
.container-narrow {
  width: 100%;
  max-width: 880px;
}

.logo-link {
  text-decoration: none;
}
.logo-mark {
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.nav-btn {
  font-weight: 600;
  border-radius: 10px;
}

// 헤더 글래스모피즘
.bg-light-blur {
  background: rgba(255, 255, 255, 0.72) !important;
  backdrop-filter: saturate(180%) blur(14px);
  -webkit-backdrop-filter: saturate(180%) blur(14px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: none;
}
.bg-dark-blur {
  background: rgba(22, 22, 30, 0.72) !important;
  backdrop-filter: saturate(180%) blur(14px);
  -webkit-backdrop-filter: saturate(180%) blur(14px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: none;
}
</style>
