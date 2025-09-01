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
          <div class="flex h-35 w-full gap-2">
            <div
              class="w-50 border shrink-0 flex flex-col transition-transform duration-8000 ease-[cubic-bezier(0.22,1,0.36,1)]"
              :key="i"
              v-for="i in 40"
              :class="nihao ? '-translate-x-1690' : ''"
            >
              <div class="flex-auto flex items-center justify-center">
                {{ i }}
              </div>
              <div class="h-2 bg-amber-300"></div>
            </div>
          </div>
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
        <div class="flex h-35 w-full gap-2 scale-116">
          <div
            class="w-50 border shrink-0 flex flex-col transition-transform duration-8000 ease-[cubic-bezier(0.22,1,0.36,1)]"
            :key="i"
            v-for="i in 40"
            :class="nihao ? '-translate-x-1690' : ''"
          >
            <div class="flex-auto flex items-center justify-center">
              {{ i }}
            </div>
            <div class="h-2 bg-amber-300"></div>
          </div>
        </div>
        <div class="absolute h-35 w-1 bg-amber-400 scale-116"></div>
      </div>
    </div>
  </div>
</template>
