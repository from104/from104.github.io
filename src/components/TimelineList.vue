<template>
  <div class="tl">
    <div
      v-for="(item, i) in items"
      :key="i"
      class="tl-row"
    >
      <div class="tl-marker">
        <q-avatar size="40px" color="primary" text-color="white">
          <q-icon :name="item.icon || 'circle'" size="20px" />
        </q-avatar>
        <div v-if="i < items.length - 1" class="tl-line" />
      </div>
      <div class="tl-body">
        <div class="row items-center q-gutter-xs">
          <q-badge color="primary" class="text-weight-bold">{{ item.year }}</q-badge>
          <q-chip
            v-if="item.tag"
            dense
            square
            size="sm"
            color="grey-3"
            text-color="grey-9"
          >
            {{ item.tag }}
          </q-chip>
        </div>
        <div class="text-subtitle1 text-weight-bold q-mt-xs">{{ item.title }}</div>
        <div class="text-body2 text-grey-7 q-mt-xs">{{ item.desc }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  items: { type: Array, required: true }
})
</script>

<style scoped lang="scss">
.tl-row {
  display: flex;
  gap: 1rem;
}
.tl-marker {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.tl-line {
  flex: 1;
  width: 2px;
  background: rgba(125, 125, 125, 0.25);
  margin: 6px 0;
  min-height: 24px;
}
.tl-body {
  padding-bottom: 1.6rem;
  flex: 1;
}
body.body--dark .q-chip.bg-grey-3 {
  background: rgba(255, 255, 255, 0.1) !important;
  color: #e0e0e0 !important;
}
</style>
