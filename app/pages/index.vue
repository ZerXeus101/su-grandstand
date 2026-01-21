<template>
  <div class="bg-[#F7EDE3] h-screen font-mono flex flex-col">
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
              <NuxtLink v-for="sport in getSportsForTimeSlot(time)" :key="sport" :to="{path:'/games_list', query: { sport: sport}}" >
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
  import { ref } from 'vue'
  import Header from '~/components/header.vue'
  import Sidebar from '~/components/sidebar.vue'
  import Sports_icon from '~/components/sports_icon.vue'
  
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

  // Schedule: [dayIndex][timeIndex] = array of sports
  const schedule: Record<number, Record<number, string[]>> = {
    0: { // Monday
      0: ['badminton', 'chess'],
      1: ['basketball', 'volleyball'],
      2: ['football'],
      3: ['basketball'],
      4: ['volleyball'],
      5: ['swimming'],
      6: ['table_tennis'],
      7: ['badminton'],
      8: ['larong_pinoy'],
      9: ['pickleball'],
      10: ['track'],
      11: ['softball'],
      12: ['volleyball'],
      13: ['dota', 'valorant'],
      14: ['cod']
    },
    1: { // Tuesday
      0: ['swimming'],
      1: ['volleyball', 'badminton'],
      2: ['chess', 'ml'],
      3: ['football'],
      4: ['table_tennis'],
      5: ['basketball'],
      6: ['larong_pinoy'],
      7: ['lawn_tennis'],
      8: ['pickleball'],
      9: ['spikeball'],
      10: ['track'],
      11: ['dota'],
      12: ['swimming'],
      13: ['badminton'],
      14: ['valorant']
    },
    2: { // Wednesday
      0: ['football', 'track'],
      1: ['basketball'],
      2: ['volleyball'],
      3: ['chess'],
      4: ['badminton'],
      5: ['lawn_tennis'],
      6: ['table_tennis'],
      7: ['swimming'],
      8: ['pickleball'],
      9: ['larong_pinoy'],
      10: ['football'],
      11: ['spikeball'],
      12: ['cod', 'ml'],
      13: ['dota'],
      14: ['volleyball']
    },
    3: { // Thursday
      0: ['badminton', 'volleyball'],
      1: ['basketball', 'track'],
      2: ['swimming'],
      3: ['football'],
      4: ['chess'],
      5: ['table_tennis'],
      6: ['lawn_tennis'],
      7: ['pickleball'],
      8: ['larong_pinoy'],
      9: ['spikeball'],
      10: ['basketball'],
      11: ['valorant', 'dota'],
      12: ['cod'],
      13: ['badminton'],
      14: ['ml']
    },
    4: { // Friday
      0: ['volleyball', 'swimming'],
      1: ['football'],
      2: ['badminton'],
      3: ['basketball'],
      4: ['track'],
      5: ['chess'],
      6: ['table_tennis'],
      7: ['lawn_tennis'],
      8: ['pickleball'],
      9: ['larong_pinoy'],
      10: ['volleyball'],
      11: ['spikeball'],
      12: ['dota', 'valorant'],
      13: ['cod', 'ml'],
      14: ['basketball']
    },
    5: { // Saturday
      0: ['football', 'volleyball'],
      1: ['swimming', 'badminton'],
      2: ['basketball'],
      3: ['chess'],
      4: ['table_tennis'],
      5: ['track'],
      6: ['lawn_tennis'],
      7: ['pickleball'],
      8: ['larong_pinoy'],
      9: ['spikeball'],
      10: ['volleyball'],
      11: ['badminton'],
      12: ['valorant', 'dota'],
      13: ['cod'],
      14: ['ml', 'swimming']
    }
  }

  const getSportsForTimeSlot = (time: string) => {
    const timeIndex = timeSlots.indexOf(time)
    return schedule[selectedDay.value]?.[timeIndex] || []
  }
</script>

<style lang="scss" scoped>

</style>