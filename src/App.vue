<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import ScrollCard from "./components/ScrollCard.vue";
import { getRandomItemsSimple } from "@/lib/helper";
import { skins } from "./views/cases/data";

const translateX = ref(0);
const items = ref<any[]>([]);

function getRandomIntExclusive(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min - 1)) + min + 1;
}

const start = () => {
  const randomValue: number = getRandomIntExclusive(6600, 6900);
  translateX.value = -randomValue;
};

const reset = () => {
  items.value = getRandomItemsSimple(skins, 40);
  translateX.value = 0;
};
</script>

<template>
  <div class="futuristic-pattern">
    <svg class="texture-filter">
      <filter id="advanced-texture">
        <feTurbulence
          result="noise"
          numOctaves="3"
          baseFrequency="0.7"
          type="fractalNoise"
        ></feTurbulence>
        <feSpecularLighting
          result="specular"
          lighting-color="#fff"
          specularExponent="20"
          specularConstant="0.8"
          surfaceScale="2"
          in="noise"
        >
          <fePointLight z="100" y="50" x="50"></fePointLight>
        </feSpecularLighting>
        <feComposite
          result="litNoise"
          operator="in"
          in2="SourceGraphic"
          in="specular"
        ></feComposite>
        <feBlend mode="overlay" in2="litNoise" in="SourceGraphic"></feBlend>
      </filter>
    </svg>
    <div class="flex flex-col p-5 h-screen border items-center justify-center">
      <div
        class="flex flex-col size-full items-center justify-center overflow-hidden"
      >
        <div class="mb-10">
          <Button variant="outline" @click="reset">Reset</Button>
        </div>

        <div class="flex flex-col">
          <div class="size-100 rounded-full flex items-center justify-center">
            <ScrollCard :items="items" :translateX="translateX" />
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
          class="absolute size-100 bg-[#9e97977d] rounded-full flex items-center justify-center overflow-hidden"
        >
          <ScrollCard
            class="scale-116"
            :items="items"
            :translateX="translateX"
          />
          <div class="absolute h-35 w-1 bg-amber-400 scale-116"></div>
        </div>
      </div>
    </div>
  </div>
</template>
