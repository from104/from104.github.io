<template>
  <q-card flat bordered class="full-height project-card lift">
    <q-card-section class="row items-start no-wrap q-gutter-sm">
      <q-avatar square size="44px" color="primary" text-color="white" rounded>
        <q-icon :name="project.icon || 'folder'" />
      </q-avatar>
      <div class="col">
        <div class="row items-center q-gutter-xs no-wrap">
          <span class="text-h6 text-weight-bold">{{ project.name }}</span>
          <q-badge
            v-if="project.badge"
            color="deep-purple-5"
            text-color="white"
            class="text-weight-bold"
            :label="project.badge"
          />
        </div>
        <div class="text-caption text-grey-7">{{ project.tagline }}</div>
      </div>
      <q-badge
        v-if="project.stars"
        color="amber-8"
        text-color="white"
        class="q-pa-xs"
      >
        <q-icon name="star" size="12px" class="q-mr-xs" />{{ project.stars }}
      </q-badge>
    </q-card-section>

    <q-card-section class="q-pt-none text-body2">
      {{ project.description }}
    </q-card-section>

    <q-card-section class="q-pt-none">
      <q-chip
        v-for="tag in project.tags"
        :key="tag"
        dense
        square
        size="sm"
        class="q-ml-none"
        color="grey-3"
        text-color="grey-9"
      >
        {{ tag }}
      </q-chip>
    </q-card-section>

    <q-separator />

    <q-card-actions align="left">
      <q-btn
        v-if="project.repo"
        flat
        dense
        no-caps
        icon="mdi-github"
        label="코드"
        type="a"
        :href="project.repo"
        target="_blank"
        rel="noopener"
      />
      <q-btn
        v-if="project.link"
        flat
        dense
        no-caps
        color="primary"
        icon="open_in_new"
        :label="project.linkLabel || '바로가기'"
        type="a"
        :href="project.link"
        target="_blank"
        rel="noopener"
      />
    </q-card-actions>
  </q-card>
</template>

<script setup>
defineProps({
  project: { type: Object, required: true }
})
</script>

<style scoped lang="scss">
.project-card {
  border-radius: 16px;
  display: flex;
  flex-direction: column;
}
.project-card :deep(.q-chip) {
  margin: 2px 4px 2px 0;
}
body.body--dark .project-card :deep(.bg-grey-3) {
  background: rgba(255, 255, 255, 0.1) !important;
  color: #e0e0e0 !important;
}
</style>
