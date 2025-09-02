<script setup lang="ts">
import { onMounted, ref } from "vue";
import { getRandomItemsSimple } from "@/lib/helper";

defineProps<{
  translateX: number;
}>();

const items = ref<any[]>([]);

// 按概率获取卡片组合（梦魇）
const rarityColors = {
  milspec: "#4b69ff",
  restricted: "#8847ff",
  classified: "#d32ce6",
  covert: "#eb4b4b",
  special: "#ffd700",
};

const skins = [
  {
    name: "MAG-7 | Foresight",
    rarity: "milspec",
    weight: 0.7992,
    image: "cases/Dreams_&_Nightmares/MAG-7_Foresight.webp",
  },
  {
    name: "SCAR-20 | Poultrygeist",
    rarity: "milspec",
    weight: 0.7992,
    image: "cases/Dreams_&_Nightmares/SCAR-20_Poultrygeist.webp",
  },
  {
    name: "P2000 | Lifted Spirits",
    rarity: "milspec",
    weight: 0.7992,
    image: "cases/Dreams_&_Nightmares/P2000_Lifted_Spirits.webp",
  },
  {
    name: "MP5-SD | Necro Jr.",
    rarity: "milspec",
    weight: 0.7992,
    image: "cases/Dreams_&_Nightmares/MP5-SD_Necro_Jr-.webp",
  },
  {
    name: "Sawed-Off | Spirit Board",
    rarity: "milspec",
    weight: 0.7992,
    image: "cases/Dreams_&_Nightmares/Sawed-Off_Spirit_Board.webp",
  },
  {
    name: "MAC-10 | Ensnared",
    rarity: "milspec",
    weight: 0.7992,
    image: "cases/Dreams_&_Nightmares/MAC-10_Ensnared.webp",
  },
  {
    name: "Five-SeveN | Scrawl",
    rarity: "milspec",
    weight: 0.7992,
    image: "cases/Dreams_&_Nightmares/Five-SeveN_Scrawl.webp",
  },
  {
    name: "XM1014 | Zombie Offensive",
    rarity: "restricted",
    weight: 0.1598,
    image: "cases/Dreams_&_Nightmares/XM1014_Zombie_Offensive.webp",
  },
  {
    name: "PP-Bizon | Space Cat",
    rarity: "restricted",
    weight: 0.1598,
    image: "cases/Dreams_&_Nightmares/PP-Bizon_Space_Cat.webp",
  },
  {
    name: "G3SG1 | Dream Glade",
    rarity: "restricted",
    weight: 0.1598,
    image: "cases/Dreams_&_Nightmares/G3SG1_Dream_Glade.webp",
  },
  {
    name: "USP-S | Ticket to Hell",
    rarity: "restricted",
    weight: 0.1598,
    image: "cases/Dreams_&_Nightmares/USP-S_Ticket_to_Hell.webp",
  },
  {
    name: "M4A1-S | Night Terror",
    rarity: "restricted",
    weight: 0.1598,
    image: "cases/Dreams_&_Nightmares/M4A1-S_Night_Terror.webp",
  },
  {
    name: "FAMAS | Rapid Eye Movement",
    rarity: "classified",
    weight: 0.032,
    image: "cases/Dreams_&_Nightmares/FAMAS_Rapid_Eye_Movement.webp",
  },
  {
    name: "MP7 | Abyssal Apparition",
    rarity: "classified",
    weight: 0.032,
    image: "cases/Dreams_&_Nightmares/MP7_Abyssal_Apparition.webp",
  },
  {
    name: "Dual Berettas | Melondrama",
    rarity: "classified",
    weight: 0.032,
    image: "cases/Dreams_&_Nightmares/Dual_Berettas_Melondrama.webp",
  },
  {
    name: "MP9 | Starlight Protector",
    rarity: "covert",
    weight: 0.0064,
    image: "cases/Dreams_&_Nightmares/MP9_Starlight_Protector.webp",
  },
  {
    name: "AK-47 | Nightwish",
    rarity: "covert",
    weight: 0.0064,
    image: "cases/Dreams_&_Nightmares/AK-47_Nightwish.webp",
  },
  {
    name: "Falchion Knife | Lore",
    rarity: "special",
    weight: 0.0026,
    image: "cases/Dreams_&_Nightmares/Falchion_Knife_Lore.webp",
  },
];

onMounted(() => {
  items.value = getRandomItemsSimple(skins, 40);
  console.log(items.value);
});
</script>

<template>
  <div class="flex h-35 w-full gap-2">
    <div
      class="w-50 border shrink-0 flex flex-col transition-transform duration-8000 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :key="i"
      v-for="i in items"
      :style="`translate: ${translateX + 8}px;`"
    >
      <div class="flex-auto flex items-center justify-center">
        {{ i.name }}
      </div>
      <div class="h-2 bg-amber-300"></div>
    </div>
  </div>
</template>
