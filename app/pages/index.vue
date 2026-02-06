<template>
  <div class="max-w-2xl mx-auto px-4 pb-20">
    <div class="mb-4 pt-6 lg:text-center">
      <h2 class="text-2xl font-black text-[#491e32] font-google-sans-flex uppercase tracking-tighter">Event Timeline</h2>
      <p class="text-gray-400 text-[10px] font-black uppercase tracking-widest mt-1">Silliman University Grandstand</p>
    </div>

    <!-- Calendar Strip Selection -->
    <div class="sticky top-16 z-30 -mx-4 px-4 py-4 bg-[#F7EDE3]/80 backdrop-blur-md mb-8">
      <div class="flex overflow-x-auto gap-4 no-scrollbar pb-2 pt-1 lg:justify-center">
        <button
          v-for="(day, index) in days"
          :key="day"
          @click="selectedDay = index"
          class="flex-none flex flex-col items-center justify-center w-16 h-20 rounded-[1.5rem] transition-all duration-500 border-2 shadow-sm"
          :class="selectedDay === index 
            ? 'bg-main-color text-white border-main-color shadow-lg shadow-main-color/30 -translate-y-1' 
            : 'bg-white text-gray-400 border-transparent hover:border-main-color/20'"
        >
          <span class="text-[10px] font-black uppercase tracking-widest mb-1">{{ day.substring(0, 3) }}</span>
          <span class="text-xl font-black leading-none">{{ 16 + index }}</span>
        </button>
      </div>
    </div>

    <!-- Timeline Schedule View -->
    <div class="relative">
      <div v-if="pending" class="p-12 flex flex-col items-center justify-center gap-4">
        <UIcon name="i-heroicons-arrow-path" class="h-8 w-8 text-main-color animate-spin" />
        <p class="text-gray-400 font-bold text-[10px] uppercase tracking-widest">Updating Timeline...</p>
      </div>

      <div v-else-if="filteredTimeSlots.length === 0" class="p-12 text-center">
        <div class="bg-white/50 inline-block p-6 rounded-full mb-4">
          <UIcon name="i-heroicons-calendar" class="h-10 w-10 text-gray-300" />
        </div>
        <p class="text-gray-400 font-bold text-sm uppercase tracking-widest">No games scheduled for this day</p>
      </div>

      <div v-else class="space-y-0">
        <!-- Vertical Line Connection -->
        <div class="absolute left-22.75 top-6 bottom-6 w-0.5 bg-linear-to-b from-main-color/40 via-main-color/20 to-transparent"></div>

        <div v-for="(time, index) in filteredTimeSlots" :key="time" class="relative flex gap-4 pb-8 group">
          <!-- Time indicator with Dot -->
          <div class="flex items-start pt-1 min-w-25 justify-end gap-3">
            <span class="text-[10px] font-black text-placeholder uppercase tracking-tighter mt-1">
              {{ time }}
            </span>
            <div 
              class="relative z-10 w-4 h-4 rounded-full border-4 border-[#F7EDE3] shadow-sm transition-all duration-300 group-hover:scale-125 bg-main-color ring-2 ring-main-color/20"
            ></div>
          </div>

          <!-- Content Area -->
          <div class="flex-1">
            <div class="flex flex-col gap-3">
              <NuxtLink
                v-for="sport in getSportsForTimeSlot(time)"
                :key="sport"
                :to="{
                  path: '/games_list',
                  query: { 
                    sport: sport.toUpperCase(), 
                    date: selectedDay + 16, 
                    hour: timeSlotToMilitaryTime(time)
                  }
                }"
                class="group/item relative flex items-center gap-3 p-3 bg-white rounded-2xl border border-gray-100 shadow-sm active:scale-95 transition-all duration-500 hover:shadow-2xl hover:shadow-main-color/10 hover:-translate-y-1.5 hover:border-main-color/30 w-full overflow-hidden"
              >
                <!-- Flashy Shine Effect -->
                <div class="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/item:animate-[shine_1s_ease-in-out] pointer-events-none z-20"></div>
                
                <!-- Dynamic Glow Background -->
                <div 
                  class="absolute inset-0 opacity-0 group-hover/item:opacity-10 transition-opacity duration-500"
                  :style="{ backgroundColor: SportColor[sport] }"
                ></div>

                <div 
                  class="w-10 h-10 flex-none flex items-center justify-center rounded-xl text-white shadow-sm transition-all duration-700 group-hover/item:rotate-20 group-hover/item:scale-110 relative z-10"
                  :style="{ backgroundColor: SportColor[sport] }"
                >
                  <UIcon :name="SportIcon[sport]" class="h-5 w-5" />
                </div>
                <div class="flex-1 min-w-0 relative z-10">
                  <div class="flex items-center justify-between">
                    <span class="font-black text-[#491e32] text-[10px] truncate uppercase tracking-tight group-hover/item:text-main-color transition-colors">{{ SportName[sport] }}</span>
                    <UIcon name="i-heroicons-chevron-right" class="h-3 w-3 text-gray-300 group-hover/item:translate-x-1 group-hover/item:text-main-color transition-all" />
                  </div>
                  <p class="text-[8px] font-bold text-gray-400 uppercase tracking-widest leading-none">Live Scores</p>
                </div>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import useGamesByDate from '~/composables/useGamesByDate'
import type { Tables } from '~/types/database.types'
import { Sport, SportIcon, SportColor, SportName, resolveKeyFromString } from '~/utils/games'

// Dummy data for schedule
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const selectedDay = ref(0)

const timeSlots = [
  '07 AM', '08 AM', '09 AM', '10 AM', '11 AM', '12 PM',
  '01 PM', '02 PM', '03 PM', '04 PM', '05 PM', '06 PM',
  '07 PM', '08 PM', '09 PM'
]

// Fetch games from backend
const { data: games, pending } = await useAsyncData<Tables<'GAME'>[] | null>(
  'games-by-day',
  () => useGamesByDate((selectedDay.value + 16)) as Promise<Tables<'GAME'>[] | null>,
  { watch: [selectedDay] }
)

const schedule = computed(() => {
  const sched: Record<number, Sport[]> = {}
  if (!games.value) return sched

  games.value.forEach(game => {
    if (!game.start_date || !game.sport) return
    
    const sport = resolveKeyFromString(Sport, game.sport)
    const date = new Date(game.start_date)
    const hour = date.getHours()
    const timeIndex = hour - 7 // 07 AM is index 0
    
    if (timeIndex >= 0 && timeIndex < timeSlots.length) {
      if (!sched[timeIndex]) sched[timeIndex] = []
      if (!sched[timeIndex].includes(sport)) {
        sched[timeIndex].push(sport)
      }
    }
  })
  return sched
})

const getSportsForTimeSlot = (time: string) => {
  const timeIndex = timeSlots.indexOf(time)
  return schedule.value[timeIndex] || []
}

// Filter out time slots that have no games
const filteredTimeSlots = computed(() => {
  return timeSlots.filter(time => getSportsForTimeSlot(time).length > 0)
})

const timeSlotToMilitaryTime = (hour_str: string) => {
  const raw_hour = parseInt(hour_str.substring(0, 2))
  const hour = raw_hour + (hour_str.includes("PM") && raw_hour != 12 ? 12 : 0)
  return hour
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@keyframes shine {
  0% { transform: translateX(-100%) skewX(-15deg); }
  100% { transform: translateX(200%) skewX(-15deg); }
}
</style>
  