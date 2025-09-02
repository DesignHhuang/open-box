<script setup lang="ts">
defineProps<{
  translateX: number;
  items: any[];
}>();

// 按概率获取卡片组合（梦魇）
const rarityColors: any = {
  milspec: "#4b69ff",
  restricted: "#8847ff",
  classified: "#d32ce6",
  covert: "#eb4b4b",
  special: "#ffd700",
};
</script>

<template>
  <div class="flex h-35 w-full gap-2">
    <div
      class="w-50 border shrink-0 flex flex-col transition-transform duration-8000 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :key="i"
      v-for="i in items"
      :style="`translate: ${translateX + 8}px;`"
    >
      <div
        class="flex-auto flex items-center justify-center"
        :style="`background: ${rarityColors[i.rarity]};`"
      >
        {{ i.name }}
      </div>
      <div class="h-2" :style="`background: ${rarityColors[i.rarity]};`"></div>
    </div>
  </div>
</template>
