import { defineConfig } from '#q-app/wrappers'

export default defineConfig((/* ctx */) => {
  return {
    boot: ['dark'],

    css: ['app.scss'],

    extras: [
      'material-icons',
      'mdi-v7'
    ],

    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node20'
      },

      vueRouterMode: 'history',
      publicPath: '/',

      // 마크다운 포스트를 raw 텍스트로 import (import.meta.glob ?raw)
      // 추가 vite 설정이 필요하면 여기에.
      vitePlugins: []
    },

    devServer: {
      open: true,
      port: 9100
    },

    framework: {
      config: {
        dark: 'auto',
        brand: {}
      },
      plugins: ['Dark', 'Notify', 'Meta']
    },

    animations: []
  }
})
