<script setup lang="ts">
const props = defineProps<{ current: number; total?: number }>();

const steps = computed(() =>
  Array.from({ length: props.total ?? 3 }, (_, index) => ({
    number: index + 1,
    state:
      props.current > index + 1
        ? 'done'
        : props.current === index + 1
          ? 'active'
          : 'idle'
  }))
);
</script>

<template>
  <div class="step-indicator">
    <div
      v-for="step in steps"
      :key="step.number"
      class="step-circle"
      :class="{ active: step.state === 'active', done: step.state === 'done' }"
    >
      <template v-if="step.state === 'done'">✔</template>
      <template v-else>{{ step.number }}</template>
    </div>
  </div>
</template>
