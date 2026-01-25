<template>
    <base_template
      :game_data=game_data
      unique_content
    >

      <template #middle-content> 
        <div class="w-full flex">
          <div class="w-1/5 flex flex-col">
            <div class="text-2xl">&nbsp</div>
          
            <div
              class="aspect-square bg-contain bg-no-repeat"
              :style="{backgroundImage: `url(${TeamLogo[game_data.team_left ?? Team.DEFAULT]})`}"
            />
            <div
              class="aspect-square bg-contain bg-no-repeat"
              :style="{backgroundImage: `url(${TeamLogo[game_data.team_right ?? Team.DEFAULT]})`}"
            />
          </div>
          <div class="flex flex-1">
            <div v-for="(set_score, index) in game_data.set_scores" class="flex flex-col w-1/11 gap-1">
              <div class="text-center text-xl md:text-2xl">
                {{ col_index[index] }}
              </div>
              <div class="m-px md:m-1 flex flex-1 justify-center items-center text-base md:text-xl bg-black/20">
                {{ set_score[0] }}
              </div>
              <div class="m-px md:m-1 flex flex-1 justify-center items-center text-base md:text-xl bg-black/20">
                {{ set_score[1] }}
              </div>
            </div>
          </div>
        </div>
      </template>
      
    </base_template>
</template>

<script setup lang="ts">
import base_template from './base_score_card_template.vue';

interface Props {
    game_data: GameData,
}
const props = defineProps<Props>()

const col_index = [1,2,3,4,5,6,7,8,'R','H','E']

</script>

<style scoped>

</style>