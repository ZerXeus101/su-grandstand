<template>
  <div class="bg-[#F7EDE3] min-h-screen font-mono flex flex-col">
    <Sidebar ref="sidebarRef" />
    <Header />
    <div class="text-black overflow-y-auto flex-1">
      <div class="date-selector bg-[#D46A83] flex rounded-md mx-8 my-2 font-bold ml-24">
        <div
          v-for="(day, index) in days"
          :key="day"
          @click="selectedDay = index"
          class="flex-1 text-center p-1 cursor-pointer rounded-md transition-all"
          :class="selectedDay === index ? 'bg-[#A0425C] text-white shadow-lg' : 'hover:bg-[#C25A73]'"
        >
          {{ day }}
        </div>
      </div>
      <div class="flex m-4">
        <div class="date-list flex flex-col flex-1">
          <div v-for="time in timeSlots" :key="time" class="date-line flex flex-row">
            <p class="border-r-2 pr-2 w-15 py-2 text-right">{{ time }}</p>
            <div class="sports-listed border-y border-dotted flex-1 p-2 align-left flex flex-wrap">
              <NuxtLink v-for="sport in getSportsForTimeSlot(time)" :key="sport" :to="{path:'/games_list', query: { sport: sport, date: selectedDay}}" >
              <Sports_icon   
                :key="sport"
                :sport="sport"
              />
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
    import Sports_icon from '~/components/sports_icon.vue'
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

    // console.log(games)
  
    const schedule = computed(() => {
      const sched: Record<number, string[]> = {}
      if (!games.value) return sched
  
      games.value.forEach(game => {
        if (!game.start_date || !game.sport) return
        
        const date = new Date(game.start_date)
        const hour = date.getHours()
        const timeIndex = hour - 7 // 07 AM is index 0
        
        if (timeIndex >= 0 && timeIndex < timeSlots.length) {
          if (!sched[timeIndex]) sched[timeIndex] = []
          if (!sched[timeIndex].includes(game.sport)) {
            sched[timeIndex].push(game.sport)
          }
        }
      })
      return sched
    })
  
    const getSportsForTimeSlot = (time: string) => {
      const timeIndex = timeSlots.indexOf(time)
      return schedule.value[timeIndex] || []
    }
  </script>
  