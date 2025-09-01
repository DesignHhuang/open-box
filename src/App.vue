<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";

const nihao = ref(false);

const start = () => {
  console.log("start");
  nihao.value = true;
};

const reset = () => {
  nihao.value = false;
};
</script>

<template>
  <div class="flex flex-col w-full p-5">
    <div class="flex h-40 border overflow-hidden p-2">
      <div
        class="w-50 border shrink-0 flex flex-col transition duration-3000 ease-in"
        :key="i"
        v-for="i in 40"
        :class="nihao ? '-translate-x-1690' : ''"
      >
        <div class="flex-auto flex items-center justify-center">{{ i }}</div>
        <div class="h-2 bg-amber-300"></div>
      </div>
    </div>
    <div class="mt-10 flex gap-4">
      <Button @click="start">Start</Button>
      <Button variant="outline" @click="reset">Reset</Button>
    </div>
  </div>
</template>
