<template>
  <div class="bg-[#2A2433] h-screen font-jetbrains-mono flex flex-col">
    <Sidebar ref="sidebarRef" />
    <Header />
    <h1 class="text-white font-bold m-2 capitalize text-center text-xl md:text-4xl">[EDIT MODE] - CLICK TO EDIT GAME</h1>
    <div class="p-2 overflow-y-auto text-black flex justify-center flex-wrap md:gap-4 md:items-start">
      <div v-if="pending && games === undefined" class="mt-10">
        <p>Loading games...</p>
      </div>
      
      <div v-else-if="!games || games.length === 0" class="mt-10 md:text-2xl">
        <p>No games found for this date.</p>
      </div>

      <component
        @click="openEditor(game, markRaw(SportComponent[sportType]))"
        v-else
        v-for="game in reformattedGames" 
        :key="game.id"
        :is="SportComponent[sportType]" 
        :game_data="game"
      />

      
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

// Import all sport components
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
import Default from '~/components/sportscards/base_score_card_template.vue';
import EGames from '~/components/sportscards/e_games.vue';

import { processRequestedGames, resolveKeyFromString} from '~/utils/games';
import LazyEditorModal from '~/components/ui/editor_modal.vue';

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

const sidebarRef = ref()
const toggleSidebar = () => {
  sidebarRef.value?.toggle()
}

provide('toggleSidebar', toggleSidebar)

const route = useRoute()
const sportType = computed(() => {
  const sportParam = route.query.sport as string
  const sportType = resolveKeyFromString(Sport, sportParam)
  return sportType
})

const date = computed(() => {
  const dateParam = route.query.date as string
  return dateParam ? parseInt(dateParam) + 16 : NaN
})

const hour = computed(() => {
  const hourParam = route.query.hour as string
  return hourParam ? parseInt(hourParam) : NaN
})


// Fetch games
const { data: games, pending } = await useAsyncData(
  `games-${SportName[sportType.value]}-${date.value}`,
  () => {
    return useGamesBySport(Sport[sportType.value], date.value as number, hour.value as number);
  }
)

const reformattedGames = games.value ? processRequestedGames(games.value, sportType.value) : []

const overlay = useOverlay()
const modal = overlay.create(LazyEditorModal)
const openEditor = async (game_data: GameData, component_object: Component) => {

  let authenticated = true; //implement auth please
  
  if (authenticated) {
    console.log('opening editor')
    const instance = modal.open({
      hour: hour.value,
      start_date: date.value,
      game_data: game_data,
      component_object: component_object,
    })

    console.log('opened editor?')
    const editData: GameData = await instance.result
    console.log(editData)
    // if (editData) {
    //   console.log(editData);
    //   // useEditGame(
    //   //   game
    //   // )
    // }
  }

  
}
</script>