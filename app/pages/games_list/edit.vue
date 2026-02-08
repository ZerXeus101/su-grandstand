<template>
  <div class="max-w-7xl mx-auto px-4">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
      <div>
        <NuxtLink :to="{ path: '/games_list', query: route.query }" class="inline-flex items-center gap-1 text-main-color font-black text-[10px] uppercase tracking-widest hover:underline mb-2 transition-all">
          <UIcon name="i-heroicons-arrow-left" class="h-3 w-3" />
          Back to List
        </NuxtLink>
        <h2 class="text-3xl font-black text-[#491e32] font-google-sans-flex italic uppercase tracking-tighter">
          Admin Editor
        </h2>
        <p class="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Click a card to modify game data</p>
      </div>
    </div>

    <div class="min-h-100">
      <div v-if="pending && !games" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="i in 3" :key="i" class="h-64 bg-white/50 animate-pulse rounded-[2.5rem] border border-gray-100"></div>
      </div>
      
      <div v-else-if="!reformattedGames || reformattedGames.length === 0" class="flex flex-col items-center justify-center py-24 bg-white rounded-[3rem] border border-dashed border-gray-200">
        <div class="bg-gray-50 p-8 rounded-full mb-4">
          <UIcon :name="SportIcon[sportType]" class="h-16 w-16 text-gray-200" />
        </div>
        <p class="text-xl font-black text-[#491e32] uppercase tracking-tighter italic">No matches to edit</p>
        <p class="text-gray-400 text-[10px] font-black uppercase tracking-widest mt-2">Select a different category or date</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <component
          @click="openEditor(game, markRaw(SportComponent[sportType]))"
          v-for="game in reformattedGames" 
          :key="game.id"
          :is="SportComponent[sportType]" 
          :game_data="game"
          class="cursor-pointer active:scale-95"
        />
      </div>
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

import { processRequestedGames, resolveKeyFromString, Sport, SportName, SportIcon } from '~/utils/games';
import type { GameData, ScorePair } from '~/utils/games';
import LazyEditorModal from '~/components/ui/editor_modal.vue';

const SportComponent: Record<Sport, any> = {
  [Sport.DEFAULT]: Default,
  [Sport.BADMINTON]: Badminton,
  [Sport.BASKETBALL]: Basketball,
  [Sport.CHESS]: Chess,
  [Sport.E_GAMES]: EGames,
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

const route = useRoute()
const sportType = computed(() => {
  const sportParam = route.query.sport as string
  return resolveKeyFromString(Sport, sportParam)
})

const date = computed(() => {
  const dateParam = route.query.date as string
  return dateParam ? parseInt(dateParam) : NaN
})

const hour = computed(() => {
  const hourParam = route.query.hour as string
  return hourParam ? parseInt(hourParam) : NaN
})


// Fetch games
const { data: games, pending, refresh } = await useAsyncData(
  `games-edit-${sportType.value}-${date.value}`,
  () => useGamesBySport(Sport[sportType.value], date.value as number, hour.value as number)
)

const reformattedGames = computed(() => {
  if (!games.value) return []
  const temp =  processRequestedGames(games.value, sportType.value, RankedGames.includes(sportType.value))
  console.log(temp)
  return temp
})

const overlay = useOverlay()
const modal = overlay.create(LazyEditorModal)
const openEditor = async (game_data: GameData<ScorePair | RankPair>, component_object: any) => {

  let authenticated = true; //implement auth please
  
  if (authenticated) {
    const instance = modal.open({
      hour: hour.value,
      start_date: date.value,
      game_data: game_data,
    })

    const editData: GameData = await instance.result
    if (editData) {
      console.log('Update game with:', editData)
      refresh()
    }
  }
}
</script>