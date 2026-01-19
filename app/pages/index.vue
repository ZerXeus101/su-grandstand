<template>
  <div class="bg-[#F7EDE3] h-screen">
    <Header />
    <div class="h-[25vh]"/>
    <badminton :game_data=games[0]! />
    <base_template :game_data=games[1]! />
    <base_template :game_data=games[2]! />
    <base_template :game_data=games[3]! />
    <base_template :game_data=games[4]! unique_content>
      <template #left-team>
        this should not show up
      </template>
      <template #middle-content>
        this should show up
      </template>
      
    </base_template>
    <div class="py-500">
      &nbsp
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from '~/components/header.vue'
import badminton from '~/components/sportscards/badminton.vue';
import base_template from '~/components/sportscards/base_score_card_template.vue';

let games = ref<GameData[]>([
  {
    team_left: Team.bulls,
    team_right: Team.tigers,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1], [1,1], [1,1], [1,1], [1,1], [1,1], [1,1], [1,1], [1,1], [1,1], ],
    sport: Sport.badminton,
  },
  {
    sport: Sport.chess,
    game_status: GameStatus.cancelled,
  },
  {
    sport: Sport.softball,
    game_status: GameStatus.finished,
  },
  {
    sport: Sport.table_tennis,
    game_status: GameStatus.ongoing,
  },
  {
    sport: Sport.track_and_field,
    game_status: GameStatus.soon,
  },
  
  
]);
</script>

<style lang="scss" scoped>

</style>