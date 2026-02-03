<template>
    <base_template
      :game_data=game_data
    >

      <template #left-score> {{ game_data.left_score ?? '?' }} </template>
      <template #right-score> {{ game_data.right_score ?? '?' }} </template>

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

</script>

<style scoped>

</style>