<template>
    <base_template
      :game_data=game_data
      unique_content
    >
      <template #middle-content> 
        <rankings :game_data="game_data" />
      </template>
    </base_template>
</template>

<script setup lang="ts">
import base_template from './base_score_card_template.vue';
import Rankings from './score_type/rankings.vue';

interface Props {
  game_data: GameData<RankPair>,
}
const props = defineProps<Props>()

</script>

<style scoped>

</style>