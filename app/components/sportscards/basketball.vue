<template>
    <base_template
      :game_data=game_data
    >

      <template #left-score> <span class="text-2xl">{{ padded_left_score ?? '?' }}</span> </template>
      <template #right-score> <span class="text-2xl">{{ padded_right_score ?? '?' }}</span> </template>

      <template #set-scores>
        <div class="text-slate-600 last:text-yellow-600 last:font-bold" v-for="score in props.game_data.set_scores">{{ score[0] }}-{{ score[1] }}</div>
      </template>

    </base_template>
</template>

<script setup lang="ts">
import base_template from './base_score_card_template.vue';

interface Props {
    game_data: GameData,
}
const props = defineProps<Props>()

let padded_left_score: string = ('000' + props.game_data.left_score).slice(-3)
let padded_right_score: string = ('000' + props.game_data.right_score).slice(-3)

</script>

<style scoped>

</style>