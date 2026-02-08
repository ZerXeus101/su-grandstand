<template>

    <div class="grid grid-flow-col grid-rows-4 grid-cols-2 w-full gap-1 text-black">

        <div class="flex w-full aspect-5/1 rounded-sm" :class="[RankColor[index-1] ?? 'bg-zinc-200']" v-for="index in game_data.set_scores?.length">
        <div class="flex justify-center items-center p-1 text-4ch w-16"> {{ RankName[index-1] }} </div>
        <div
            class="h-full aspect-square bg-contain bg-no-repeat bg-center"
            :style="{backgroundImage: `url(${TeamLogo[game_data.set_scores?.[index-1]?.[0] ?? Team.DEFAULT]})`}"
        />
        <div class="w-full flex flex-col justify-center items-center">
            <span class="leading-none text-sm sm:text-2xl md:text-base lg:text-sm">{{ TeamNames[game_data.set_scores?.[index-1]?.[0] ?? Team.DEFAULT] }}</span>
            <span class="leading-none text-xs sm:text-xl md:text-sm lg:text-xs text-zinc-600">{{ TeamMascots[game_data.set_scores?.[index-1]?.[0] ?? Team.DEFAULT] }}</span>
            
        </div>
        </div>

    </div>
</template>

<script setup lang="ts">
const RankColor = ['bg-amber-200', 'bg-blue-200', 'bg-orange-200']
const RankName = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th']

interface Props {
  game_data: GameData<RankPair>,
}
const props = defineProps<Props>()

</script>

<style scoped>

</style>