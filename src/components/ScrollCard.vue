<script setup lang="ts">
defineProps<{
  translateX: number;
}>();
</script>

<template>
  <div class="flex h-35 w-full gap-2">
    <div
      class="w-50 border shrink-0 flex flex-col transition-transform duration-8000 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :key="i"
      v-for="i in 40"
      :style="`translate: ${translateX}px;`"
    >
      <div class="flex-auto flex items-center justify-center">
        {{ i }}
      </div>
      <div class="h-2 bg-amber-300"></div>
    </div>
  </div>
</template>
