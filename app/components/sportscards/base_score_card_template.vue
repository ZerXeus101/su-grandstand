<template>
    <UCard 
      :style="{
        '--card-state-color': `var(--color-card-${game_status})`
      }"
      :ui="{
        header: 'bg-[var(--card-state-color)]',
        body: 'p-0'
      }"
      class="m-4"
    >
        <template #header>
            <div class="flex justify-between items-center text-white">
                <span class="flex items-center">
                    <UIcon :name=SportsIcons[Sport.default] />
                    <span class="h1"> {{ SportsNames[game_data.sport ?? Sport.default] }} </span>
                </span>
                <span class="h2"> {{ GameStatus[game_data.game_status ?? "default"]?.toUpperCase() }} </span>
            </div>
        </template>

        <div id="content" class="flex justify-between">
            <div class="bg-red-300 flex flex-1 flex-col items-center" v-if="!unique_content">
                <div 
                  class="aspect-square w-9/16 bg-contain bg-no-repeat bg-amber-500"
                  :style="{backgroundImage: `url(${TeamLogo[props.game_data.team_left ?? Team.default]})`}"
                />
                <div class="text-2xl font-bold">{{ game_data.team_left ?? Team.default}}</div>
            </div>
            <div class="bg-yellow-300 flex w-1/4 flex-col items-center" :class="unique_content ? 'grow' : 'w-1/4'" >
                <slot name="middle-content" />
                
                <div class="flex justify-center font-bold text-4xl" v-if="!unique_content">
                  <slot name="left-score" />-<slot name="right-score" />
                </div>

                
                <div class="w-full" v-if=props.game_data.set_scores>
                  <USeparator
                    :ui="{
                      border: 'border-black'
                    }"
                    class="w-full px-2"
                  />
                  
                  <div class="flex flex-col items-center font-bold text-2xl" v-if="!unique_content">
                    <slot name="set-scores"/>
                  </div>
                </div>
            </div>

            <div class="bg-blue-300 flex flex-1 flex-col items-center" v-if="!unique_content">
                <div 
                  class="aspect-square w-9/16 bg-contain bg-no-repeat bg-amber-500"
                  :style="{backgroundImage: `url(${TeamLogo[game_data.team_right ?? Team.default]})`}"
                />
                <div class="text-2xl font-bold">{{ game_data.team_right ?? Team.default }}</div>
            </div>
        </div>
    </UCard>
</template>

<script setup lang="ts">

interface Props {
    game_data: GameData,
    unique_content?: boolean
}
const props = defineProps<Props>()

let game_status = ref('default')
let sport = ref(Sport.default)

onMounted(() => {
    game_status.value = props.game_data.game_status ?? 'default';
    sport.value = props.game_data.sport ?? Sport.default;
})
</script>

<style scoped>

</style>