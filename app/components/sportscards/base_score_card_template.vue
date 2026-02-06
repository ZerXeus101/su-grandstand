<template>
  <UCard
    variant="solid",
    :ui="{
      root: 'rounded-xl flex flex-col',
      header: 'bg-[#D46A83] py-2 md:text-2xl',
      body: 'bg-yellow-50 text-black p-1 md:p-4 flex-1'
    }"
    class="my-4 ring-2 ring-main-color w-lg "
  >
    <template #header>
      <div class="flex justify-between items-center text-white">
        <span class="flex flex-1 min-w-0 items-center">
          <UIcon :name="SportIcon[(game_data.sport as Sport) ?? Sport.DEFAULT]" />
          <span class="text-base mx-2 w-full overflow-hidden text-ellipsis"> {{ game_data.name ?? SportName[(game_data.sport as Sport) ?? Sport.DEFAULT] }} </span>
        </span>
        <span class="flex items-center">
          <span class="h2 mx-2"> {{ GameStatusText[game_data.game_status ?? GameStatus.DEFAULT] }} </span>
          <span class="w-4 aspect-square inset-ring-2 ring-white-100 rounded-full" :class="[GameStatusColor[game_data.game_status ?? GameStatus.DEFAULT]]"/>
        </span>
      </div>
    </template>

    <div id="content" class="flex h-full justify-between">
      <div class="flex flex-1 flex-col justify-center items-center h-auto" v-if="!unique_content">
        <div
          class="my-2 aspect-square w-6/10 bg-contain bg-no-repeat bg-center"
          :style="{backgroundImage: `url(${TeamLogo[props.game_data.team_left ?? Team.DEFAULT]})`}"
        />
        <div class="text-lg font-bold text-center md:text-2xl leading-none">{{ TeamNames[game_data.team_left ?? Team.DEFAULT] }}</div>
        <div class="text-sm text-center leading-none text-zinc-600 md:text-xl">{{ TeamMascots[game_data.team_left ?? Team.DEFAULT] }}</div>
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
          <div class="flex flex-col items-center overflow-y-auto text-xl md:text-2xl" v-if="!unique_content">
            <slot name="set-scores"/>
          </div>
        </div>
      </div>

      <div class="flex flex-1 flex-col justify-center items-center" v-if="!unique_content">
        <div
          class="my-2 aspect-square w-6/10 bg-contain bg-no-repeat bg-center scale-x-[-1]"
          :style="{backgroundImage: `url(${TeamLogo[game_data.team_right ?? Team.DEFAULT]})`}"
        />
        <div class="text-lg font-bold text-center md:text-2xl leading-none">{{ TeamNames[game_data.team_right ?? Team.DEFAULT] }}</div>
        <div class="text-sm text-center leading-none text-zinc-600 md:text-2xl">{{ TeamMascots[game_data.team_right ?? Team.DEFAULT] }}</div>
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