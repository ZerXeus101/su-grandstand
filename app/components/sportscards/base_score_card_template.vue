<template>
    <UCard 

      variant="solid",
      :style="{
        '--card-state-color': `var(${GameStatusColor[game_data.game_status ?? GameStatus.DEFAULT]})`
      }"
      :ui="{
        root: 'rounded-xl flex flex-col',
        header: 'bg-main-color py-2 md:text-2xl',
        //'bg-[var(--card-state-color)] py-2 md:text-2xl',
        body: 'bg-yellow-50 text-black p-1 md:p-4 flex-1'
      }"
      class="my-4 ring-2 ring-main-color md:flex-1 md:min-w-lg swaspect-2/1"
    >
        <template #header>
            <div class="flex justify-between items-center text-white">
                <span class="flex items-center">
                    <UIcon :name="SportIcon[(game_data.sport as Sport) ?? Sport.DEFAULT]" />
                    <span class="mx-2"> {{ SportName[(game_data.sport as Sport) ?? Sport.DEFAULT] }} </span>
                </span>
                <span class="h2 flex gap-2 items-center">
                  {{ GameStatusText[game_data.game_status ?? GameStatus.DEFAULT] }}
                  <span 
                    class="w-6 h-6 rounded-full border-2 border-white mr-2"
                    :style="{ backgroundColor: 'var(--card-state-color)' }"
                  >
                  </span>
                </span>
            </div>
        </template>

        <div id="content" class="flex h-full justify-between overflow-hidden">
            <div class="flex flex-1 flex-col justify-center items-center h-auto" v-if="!unique_content">
                <div 
                  class="aspect-square w-6/10 bg-contain bg-no-repeat bg-center"
                  :style="{backgroundImage: `url(${TeamLogo[props.game_data.team_left ?? Team.DEFAULT]})`}"
                />
                <div class="text-lg font-bold text-center md:text-2xl">{{ TeamNames[game_data.team_left ?? Team.DEFAULT] }}</div>
            </div>

            <div class="flex w-1/4 h-auto flex-col items-center" :class="[{ ['justify-center']: !game_data.set_scores}, { ['grow']: unique_content}]" >
                <slot name="middle-content" />
                
                <div class="flex justify-center items-center font-bold text-5xl " v-if="!unique_content">
                  <slot name="left-score" />-<slot name="right-score" />
                </div>
                <div class="flex flex-col w-full flex-1" v-if=props.game_data.set_scores>
                  <USeparator
                    :ui="{
                      border: 'border-black'
                    }"
                    class="w-full px-2"
                    v-if="!unique_content"
                  />
                  <div class="flex flex-col items-center overflow-y-auto" v-if="!unique_content">
                    <slot name="set-scores"/>
                    <span>- - -</span>
                  </div>
                </div>
            </div>

            <div class="flex flex-1 flex-col justify-center items-center" v-if="!unique_content">
                <div 
                  class="aspect-square w-6/10 bg-contain bg-no-repeat bg-center"
                  :style="{backgroundImage: `url(${TeamLogo[game_data.team_right ?? Team.DEFAULT]})`}"
                />
                <div class="text-lg font-bold text-center md:text-2xl">{{ TeamNames[game_data.team_right ?? Team.DEFAULT] }}</div>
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

</script>

<style scoped>

</style>