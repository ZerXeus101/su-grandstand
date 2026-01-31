<template>
  <div class="bg-[#F7EDE3] h-screen font-jetbrains-mono flex flex-col">
    <Header />
      <div class="p-4 overflow-y-scroll md:flex md:flex-wrap md:gap-4 md:items-start">
        <!-- <div class="h-[25vh]"/> -->
        <component v-for="game in games" :is=SportComponent[game.sport??Sport.DEFAULT] :game_data="game" />
        <!-- <Badminton :game_data=games[0]! /> -->
        <!-- <base_template :game_data=games[4]! unique_content>
          <template #left-team>
            this should not show up
          </template>
          <template #middle-content>
            this should show up
          </template>
        
        </base_template> -->
        <!-- <div class="h-[250vh]">
          &nbsp
        </div> -->
      </div>
  </div>
</template>

<script setup lang="ts">
import Header from '~/components/header.vue'
import Badminton from '~/components/sportscards/badminton.vue';
import Basketball from '~/components/sportscards/basketball.vue';
import Chess from '~/components/sportscards/chess.vue';
import Football from '~/components/sportscards/football.vue';
import Frisbee from '~/components/sportscards/frisbee.vue';
import LarongPinoy from '~/components/sportscards/larong_pinoy.vue';
import LawnTennis from '~/components/sportscards/lawn_tennis.vue';
import Pickleball from '~/components/sportscards/pickleball.vue';
import Softball from '~/components/sportscards/softball.vue';
import Spikeball from '~/components/sportscards/spikeball.vue';
import Swimming from '~/components/sportscards/swimming.vue';
import TableTennis from '~/components/sportscards/table_tennis.vue';
import TrackAndField from '~/components/sportscards/track_and_field.vue';
import Volleyball from '~/components/sportscards/volleyball.vue';
import EGames from '~/components/sportscards/e_games.vue';
import Default from '~/components/sportscards/base_score_card_template.vue';

const SportComponent: Record<Sport, Component> = {
  [Sport.DEFAULT]: Default,
  [Sport.BADMINTON]: Badminton,
  [Sport.BASKETBALL]: Basketball,
  [Sport.CHESS]: Chess,
  [Sport.E_GAMES]: Default,
  [Sport.FOOTBALL]: Football,
  [Sport.LARONG_PINOY]: LarongPinoy,
  [Sport.LAWN_TENNIS]: LawnTennis,
  [Sport.PICKLEBALL]: Pickleball,
  [Sport.SOFTBALL]: Softball,
  [Sport.SPIKEBALL]: Spikeball,
  [Sport.SWIMMING]: Swimming,
  [Sport.TABLE_TENNIS]: TableTennis,
  [Sport.TRACK_AND_FIELD]: TrackAndField,
  [Sport.ULTIMATE_FRISBEE]: Frisbee,
  [Sport.VOLLEYBALL]: Volleyball,

  //E-Games
  [Sport.COD]: EGames,
  [Sport.DOTA]: EGames,
  [Sport.ML]: EGames,
  [Sport.VALORANT]: EGames,
}

let games = ref<GameData[]>([
  {
    set_scores: [[Team.MSCM,1], [Team.NRSG,1], [1,1], [1,1], [1,1], [1,1], [1,1]],
    sport: Sport.SWIMMING,
    game_status: GameStatus.DEFAULT
  },
  {
    team_left: Team.MSCM,
    team_right: Team.NRSG,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.BADMINTON,
    game_status: GameStatus.DEFAULT
  },
  {
    team_left: Team.COA,
    team_right: Team.CED,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.BASKETBALL,
    game_status: GameStatus.CANCELLED
  },
  {
    team_left: Team.SHS,
    team_right: Team.LAW,
    left_score: 0,
    right_score: 0, 
    sport: Sport.CHESS,
    game_status: GameStatus.SOON
  },
  {
    team_left: Team.COE,
    team_right: Team.CBA,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1], [1,1], [1,1]],
    sport: Sport.FOOTBALL,
    game_status: GameStatus.ONGOING
  },
  {
    team_left: Team.CCS,
    team_right: Team.CCS,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,2], [3,4], [5,6], [7,8], [7,6], [5,4], [3,2], [3,2], [55,44], [33,22], [33,22],],
    sport: Sport.SOFTBALL,
    game_status: GameStatus.FINISHED
  },
  {
    team_left: Team.IRS,
    team_right: Team.MED,
    left_score: 12,
    right_score: 23, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.BASKETBALL,
    game_status: GameStatus.FINISHED
  },
  {
    team_left: Team.CED,
    team_right: Team.DVNTY,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.ULTIMATE_FRISBEE,
    game_status: GameStatus.SOON
  },
  {
    team_left: Team.ICLS,
    team_right: Team.IEMS,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.SPIKEBALL,
    game_status: GameStatus.SOON
  },
  {
    team_left: Team.COPVA,
    team_right: Team.DEFAULT,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.VOLLEYBALL,
    game_status: GameStatus.DEFAULT
  },
  {
    team_left: Team.CCS,
    team_right: Team.CED,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.FOOTBALL,
    game_status: GameStatus.DEFAULT
  },
  {
    team_left: Team.NRSG,
    team_right: Team.MSCM,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.PICKLEBALL,
    game_status: GameStatus.ONGOING
  },
  {
    team_left: Team.COA,
    team_right: Team.COE,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.LARONG_PINOY,
    game_status: GameStatus.CANCELLED
  },
  {
    team_left: Team.SPAG,
    team_right: Team.IEMS,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.SWIMMING,
    game_status: GameStatus.CANCELLED
  },
  {
    team_left: Team.DEFAULT,
    team_right: Team.DEFAULT,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.TABLE_TENNIS,
    game_status: GameStatus.ONGOING
  },
  {
    team_left: Team.COA,
    team_right: Team.ICLS,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.TRACK_AND_FIELD,
    game_status: GameStatus.FINISHED
  },
  {
    team_left: Team.COE,
    team_right: Team.LAW,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.SPIKEBALL,
    game_status: GameStatus.SOON
  },
  
  {
    team_left: Team.DVNTY,
    team_right: Team.DVNTY,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.COD,
    game_status: GameStatus.ONGOING,
  },
  
  {
    team_left: Team.CCS,
    team_right: Team.CCS,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.ML,
    game_status: GameStatus.SOON,
  },
  
  {
    team_left: Team.COA,
    team_right: Team.COA,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.DOTA,
    game_status: GameStatus.CANCELLED,
  },
  
  {
    team_left: Team.SHS,
    team_right: Team.SHS,
    left_score: 0,
    right_score: 0, 
    set_scores: [[1,1], [1,1], [1,1]],
    sport: Sport.VALORANT,
    game_status: GameStatus.FINISHED,
  },
]);
</script>

<style lang="scss" scoped>

</style>