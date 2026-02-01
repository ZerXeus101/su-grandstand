<template>
    <base_template
      :game_data=game_data
      unique_content
    >
      <template #middle-content> 
        <div class="grid grid-flow-col grid-rows-4 w-full gap-1">

          <div class="flex w-full aspect-5/1 rounded-sm" :class="[RankColor[index-1] ?? 'bg-zinc-200']" v-for="index in 8">
            <div class="flex justify-center items-center p-1 text-4ch"> {{ RankName[index-1] }} </div>
            <div
              class="h-full aspect-square bg-contain bg-no-repeat bg-center"
              :style="{backgroundImage: `url(${TeamLogo[game_data.set_scores?.[0]?.[0] ?? Team.DEFAULT]})`}"
            />
            <div class="w-full flex flex-col justify-center items-center">
              <span class="leading-none text-base md:text-2xl">{{ TeamNames[game_data.set_scores?.[0]?.[0] ?? Team.DEFAULT] }}</span>
              <span class="leading-none text-sm md:text-xl text-zinc-600">{{ TeamMascots[game_data.set_scores?.[0]?.[0] ?? Team.DEFAULT] }}</span>
              
            </div>
          </div>

        </div>
      </template>
      
    </base_template>
</template>

<script setup lang="ts">
import base_template from './base_score_card_template.vue';

const RankColor = ['bg-amber-200', 'bg-blue-200', 'bg-orange-200']
const RankName = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th']

interface Props {
  game_data: GameData<RankPair>,
}
const props = defineProps<Props>()

</script>

<style scoped>

</style>