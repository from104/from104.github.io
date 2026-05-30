const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('pages/IndexPage.vue') },
      { path: 'about', name: 'about', component: () => import('pages/AboutPage.vue') },
      { path: 'activities', name: 'activities', component: () => import('pages/ActivitiesPage.vue') },
      { path: 'projects', name: 'projects', component: () => import('pages/ProjectsPage.vue') },
      { path: 'blog', name: 'blog', component: () => import('pages/BlogPage.vue') },
      {
        path: 'blog/:slug',
        name: 'post',
        component: () => import('pages/PostPage.vue'),
        props: true
      }
    ]
  },

  // 항상 마지막에. 매칭 안 되는 모든 경로 → 404
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
