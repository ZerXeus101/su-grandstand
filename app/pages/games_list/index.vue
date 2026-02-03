<template>
  <div class="bg-[#F7EDE3] h-screen font-google-sans-flex flex flex-col">
    <Sidebar ref="sidebarRef" />
    <Header />
    <h1 class="text-3xl font-bold m-2 capitalize text-center">{{ SportName[sportType] }} Games</h1>
    <div class="p-2 overflow-y-scroll text-black md:flex md:flex-wrap md:gap-4 md:items-start">
      <div v-if="pending" class="flex justify-center mt-10">
        <p>Loading games...</p>
      </div>
      
      <div v-else-if="!games || games.length === 0" class="flex justify-center mt-10">
        <p>No games found for this date.</p>
      </div>

      <component
        @click=""
        v-else
        v-for="game in formattedGames" 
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

import { resolveSportType, type GameData } from '~/utils/games';
import type { Tables } from '~/types/database.types';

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
  const sportType = resolveSportType(sportParam) ?? Sport.DEFAULT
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
//TODO: pass an hour parameter for it to work
const { data: games, pending } = await useAsyncData(
  `games-${SportName[sportType.value]}-${date.value}`,
  () => {
    console.log(SportName[sportType.value].toUpperCase())
    return useGamesBySport(Sport[sportType.value], date.value as number, hour.value as number);
  }
)

const formattedGames = computed(() => {
  const gamesList = games.value as any[] | null
  if (!gamesList) {
    return [];
  }
  
  return gamesList.map((game) => {
    
    const sets = game.sets || []
    // Sort sets by set_number just in case
    sets.sort((a: any, b: any) => a.set_number - b.set_number)

    const participants = sets.length > 0 ? sets[0].set_participants : []
    const teamLeftName = participants[0] || 'TBD'
    const teamRightName = participants[1] || 'TBD'

    // Calculate overall score (sets won)
    let leftWins = 0
    let rightWins = 0
    const setScores: [number, number][] = []

    sets.forEach((set: any) => {
      const s = set.scores || [0, 0]
      setScores.push([s[0], s[1]])
      if (set.is_completed) {
        if (s[0] > s[1]) leftWins++
        else if (s[1] > s[0]) rightWins++
      }
    })

    let data: GameData = {
      id: game.id,
      sport: resolveSportType(SportName[sportType.value].toUpperCase()) as Sport, // Assuming DB sport matches Sport enum or close enough
      game_status: getStatus(game.status),
      team_left: getTeam(teamLeftName),
      team_right: getTeam(teamRightName),
      left_score: leftWins,
      right_score: rightWins,
      set_scores: setScores,
      start_date: game.start_date,
      name: game.name,
    }

    return data;
  })
})

const getTeam = (name: string): Team => {
  // Check if name is a key in Team (e.g. "COA")
  if (name in Team && typeof Team[name as keyof typeof Team] === 'number') {
    return Team[name as keyof typeof Team]
  }
  
  // Check if name matches a value in TeamNames (e.g. "Aggies Bulls")
  const entry = Object.entries(TeamNames).find(([k, v]) => v === name)
  if (entry) {
    return Number(entry[0]) as Team
  }

  return Team.DEFAULT
}

const getStatus = (status: string): GameStatus => {
  if (!status) return GameStatus.DEFAULT
  switch(status.toLowerCase()) {
    case 'soon': return GameStatus.SOON
    case 'ongoing': return GameStatus.ONGOING
    case 'finished': return GameStatus.FINISHED
    case 'cancelled': return GameStatus.CANCELLED
    default: return GameStatus.DEFAULT
  }
}

const overlay = useOverlay()
const modal = overlay.create(LazyEditorModal)
const openEditor = async (game_data: GameData) => {

  let authenticated = true; //implement auth please
  if (authenticated) {
    const instance = modal.open({
      game_data: game_data
    })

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