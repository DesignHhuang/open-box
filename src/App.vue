<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import ScrollCard from "./components/ScrollCard.vue";

const translateX = ref(-10);

function getRandomIntExclusive(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min - 1)) + min + 1;
}

const start = () => {
  const randomValue: number = getRandomIntExclusive(6600, 6900);
  translateX.value = -randomValue;
};

const reset = () => {
  const randomValue: number = getRandomIntExclusive(10, 220);
  translateX.value = -randomValue;
};
</script>

<template>
  <div class="flex flex-col p-5 h-screen border items-center justify-center">
    <div
      class="flex flex-col size-full items-center justify-center overflow-hidden"
    >
      <div class="mb-10">
        <Button variant="outline" @click="reset">Reset</Button>
      </div>

      <div class="flex flex-col">
        <div
          class="size-100 rounded-full border flex items-center justify-center"
        >
          <ScrollCard :translateX="translateX" />
        </div>
      </div>

      <div class="mt-10">
        <Button @click="start">Start</Button>
      </div>
    </div>
    <div
      class="absolute size-full flex items-center justify-center pointer-events-none backdrop-blur-[2px]"
    >
      <div
        class="absolute size-100 bg-white rounded-full border flex items-center justify-center overflow-hidden"
      >
        <ScrollCard class="scale-116" :translateX="translateX" />
        <div class="absolute h-35 w-1 bg-amber-400 scale-116"></div>
      </div>
    </div>
  </div>
</template>
