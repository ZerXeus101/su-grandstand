<template>
  <div class="max-w-7xl mx-auto">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
      <div>
        <NuxtLink to="/" class="inline-flex items-center gap-1 text-main-color font-black text-[10px] uppercase tracking-widest hover:underline mb-2 transition-all">
          <UIcon name="i-heroicons-arrow-left" class="h-3 w-3" />
          Back to Schedule
        </NuxtLink>
        <h2 class="text-3xl font-black text-[#491e32] font-google-sans-flex italic uppercase tracking-tighter">
          {{ SportName[sportType] }} Matches
        </h2>
        <p class="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Silliman University Grandstand</p>
      </div>
      
      <div v-if="!pending" class="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl border border-gray-100 shadow-sm text-[10px] font-black uppercase tracking-widest text-gray-400">
        <div class="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></div>
        Live updates active
      </div>
    </div>

    <!-- Games Grid -->
    <div class="min-h-100">
      <div v-if="pending && !games" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="i in 3" :key="i" class="h-64 bg-white/50 animate-pulse rounded-[2.5rem] border border-gray-100"></div>
      </div>
      
      <div v-else-if="!reformattedGames || reformattedGames.length === 0" class="flex flex-col items-center justify-center py-24 bg-white rounded-[3rem] border border-dashed border-gray-200">
        <div class="bg-gray-50 w-32 h-32 flex items-center justify-center rounded-full mb-4">
          <UIcon :name="SportIcon[sportType]" class="h-16 w-16 text-gray-200" />
        </div>
        <p class="text-xl font-black text-[#491e32] uppercase tracking-tighter italic">No matches found</p>
        <p class="text-gray-400 text-[10px] font-black uppercase tracking-widest mt-2">Check another category or date</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <component
          v-for="game in reformattedGames" 
          :key="game.id"
          :is="SportComponent[sportType]" 
          :game_data="game"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { Sport, SportIcon, SportName, processRequestedGames, resolveKeyFromString } from '~/utils/games';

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

const { data: games, pending, refresh: refreshData } = await useAsyncData(
  `games-${SportName[sportType.value]}-${date.value}`,
  () => useGamesBySport(Sport[sportType.value], date.value as number, hour.value as number)
)

const reformattedGames = computed(() => {
  if (!games.value) return []
  return processRequestedGames(games.value, sportType.value)
})

const refreshInterval = 10000
let intervalId: any;

onMounted(() => {
  intervalId = setInterval(async () => {
    refreshData()
  }, refreshInterval)
})

onBeforeUnmount(() => {
  if (intervalId) {
    clearInterval(intervalId);
  }
});
</script>