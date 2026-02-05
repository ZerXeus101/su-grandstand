<template>
  <div class="bg-[#F7EDE3] min-h-screen font-mono flex flex-col flex-wrap">
    <!--Sidebar ref="sidebarRef" /-->
    <Header />
    <div class="text-black overflow-y-auto">
      <div class="
        bg-[#A0425C]
        text-white
        flex 
        rounded-md
        mx-8 my-2
        font-bold
        w-2/3 md:w-1/2 lg:w-1/2
        justify-self-center
      ">
        <div
          v-for="(day, index) in days"
          :key="day"
          @click="selectedDay = index"
          class="flex-1 text-center p-1 cursor-pointer rounded-md transition-all"
          :class="selectedDay === index ? 'bg-main-color shadow-lg' : 'hover:bg-[#C25A73]'"
        >
          {{ day }}
        </div>
      </div>
      <div class="flex m-4">
        <div class="date-list flex flex-col flex-1 gap-1">
          <div v-for="time in timeSlots" :key="time" class="date-line flex justify-center">
            <!--time-->
            <p class=" pr-2 w-15 py-2 text-right font-bold self-center">{{ time }}</p>
            <!--sports-->
            <div class="
              border-l-2
              border-y
              p-2 
              align-left 
              flex flex-wrap
              h-17
              w-9/10 md:w-2/3 lg:w-3/4
            ">
              <NuxtLink v-for="sport in getSportsForTimeSlot(time)" :key="sport" :to="{path:'/games_list', query: { sport: sport.toUpperCase(), date: selectedDay, hour: timeSlotToMilitaryTime(time)}}" >
                <div class="m-1 w-10 h-10 flex items-center justify-center rounded-md" :style="{ backgroundColor: SportColor[sport] }">
                  <UIcon :name="SportIcon[sport]" class="h-8 w-8 text-white"/>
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
    import { ref, provide, computed } from 'vue'
    import Header from '~/components/header.vue'
    import Sidebar from '~/components/sidebar.vue'
    import { getIntramuralTimestamp } from '~/utils/dates'
    import useGamesByDate from '~/composables/useGamesByDate'
    import type { Tables } from '~/types/database.types'
    
    //for sidebar toggle
    const sidebarRef = ref()
    const toggleSidebar = () => {
        sidebarRef.value?.toggle()
    }
    provide('toggleSidebar', toggleSidebar)
  
    //dummy data for schedule
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const selectedDay = ref(0)
  
    const timeSlots = [
      '07 AM', '08 AM', '09 AM', '10 AM', '11 AM', '12 PM',
      '01 PM', '02 PM', '03 PM', '04 PM', '05 PM', '06 PM',
      '07 PM', '08 PM', '09 PM'
    ]
  

    // Fetch games from backend
    const { data: games } = await useAsyncData<Tables<'GAME'>[] | null>(
      'games-by-day',
      () => useGamesByDate((selectedDay.value + 16)) as Promise<Tables<'GAME'>[] | null>,
      { watch: [selectedDay] }
    )

    // const games: Array<Tables<'GAME'>> = await (useGamesByDate(selectedDay.value + 16) as Promise<Tables<'GAME'>[]>)
  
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

    //Temporary band-aid
    const timeSlotToMilitaryTime = (hour_str: string) => {
      const raw_hour = parseInt(hour_str.substring(0,2))
      const hour = raw_hour + (hour_str.includes("PM") && raw_hour != 12 ? 12 : 0)
      return hour
    }
  </script>
  