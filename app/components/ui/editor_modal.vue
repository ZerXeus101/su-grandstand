<template>
  <UModal
    :close="{ onClick: () => emits('output', props.game_data) }"
    :ui="{
      content: 'bg-placeholder text-white rounded-2xl shadow-2xl ring-1 ring-white/10',
      header: 'border-b border-white/10 px-6 py-4',
      body: 'p-0',
      footer: 'border-t border-white/10 px-6 py-4'
    }"
  >
    <template #title>
      <div class="flex items-center gap-2">
        <UIcon name="i-heroicons-pencil-square" class="h-5 w-5" />
        <span class="font-bold">Edit Game Details</span>
      </div>
    </template>

    <template #body>
      <div class="p-6 space-y-6">
        <!-- Preview of the game card -->
        <div class="scale-90 origin-top">
          <component :is="props.component_object" :game_data="editData"/>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <UFormField label="Sport Category" :ui="{ label: 'text-white/70 text-xs font-bold uppercase tracking-wider mb-1.5' }">
            <USelectMenu 
              v-model="editData.sport" 
              :items="Object.values(SportName)" 
              class="w-full"
              size="lg"
              :ui="{
                base: 'bg-white/10 border-white/20 text-white focus:ring-main-color',
                item: 'text-gray-900',
                content: 'bg-white ring-1 ring-gray-200'
              }"
            />
          </UFormField>

          <UFormField label="Game Status" :ui="{ label: 'text-white/70 text-xs font-bold uppercase tracking-wider mb-1.5' }">
            <USelectMenu 
              v-model="editData.game_status" 
              :items="Object.values(GameStatusText)" 
              class="w-full"
              size="lg"
              :ui="{
                base: 'bg-white/10 border-white/20 text-white focus:ring-main-color',
                item: 'text-gray-900',
                content: 'bg-white ring-1 ring-gray-200'
              }"
            />
          </UFormField>
        </div>

        <div class="flex items-center">
          <span>Name: </span>
          <UInput v-model="game_data.name" placeholder="Game name..." :maxlength="MAX_NAME_LENGTH"
            :ui="{
              root: 'flex-1 mx-1',
              base: 'text-black bg-black/10 ring-0 pe-15'
            }"
          >
            <template #trailing>
              <div
                id="character-count"
                class="text-xs text-muted tabular-nums"
                aria-live="polite"
                role="status"
              >
                {{ game_data.name?.length }}/{{ MAX_NAME_LENGTH }}
              </div>
            </template>
          </UInput>
        </div>

        <div class="flex">
          <div class="w-[25%]">
            &nbsp
          </div>
          <div class="flex flex-col justify-center items-center flex-1 px-2">
            <div
              class="my-2 aspect-square w-8/10 bg-contain bg-no-repeat bg-center"
              :style="{backgroundImage: `url(${TeamLogo[game_data.team_left ?? Team.DEFAULT]})`}"
            />

            <USelectMenu class="flex-1 mx-1" v-model="editData.team_left" :items="Object.values(TeamNames).slice(1)"
            :ui="{
              // focusScope: '![&_input]:font-bold',
              label: 'bg-green-200 text-black',
              viewport: 'bg-black/20 text-white haeii',
              content: 'bg-black/60 ring-0 text-white',
              base: 'text-black bg-black/10 ring-0 w-full hwloo',
              item: 'text-white',
              empty: 'text-white',
            }"
            />
          </div>
          <div class="flex flex-col justify-center items-center flex-1 px-2">
            <div
              class="my-2 aspect-square w-8/10 bg-contain bg-no-repeat bg-center scale-x-[-1]"
              :style="{backgroundImage: `url(${TeamLogo[game_data.team_right ?? Team.DEFAULT]})`}"
            />
            <USelectMenu class="flex-1 mx-1" v-model="editData.team_right" :items="Object.values(TeamNames).slice(1)" 
            :ui="{
              label: 'bg-green-200 text-black',
              leading: 'bg-purple-200',
              viewport: 'bg-red-200',
              base: 'text-black bg-black/10 ring-0 w-full',
              item: 'text-black',
              content: 'bg-[#D9D9D9] ring-0',
            }"
            />
          </div>
        </div>
        
        <section class="flex flex-col gap-1 flex-1 overflow-y-auto min-h-0">
          <div class="flex shrink-0" v-for="(set_score, index) in editData.set_scores">
            <div class="flex w-[25%] justify-evenly items-center font-bold">
              <UButton @click="removeSet(index)" icon="i-material-symbols:remove-rounded" :ui="{ base: 'p-1 bg-black/10 ring-0', leadingIcon: 'bg-red-500'}" />
              <span class="text-center">Set {{ index+1 }}</span>
            </div>
            <div class="flex flex-col justify-center items-center flex-1 px-2">
              <UInputNumber v-model="set_score[0]" :min=0 :max=999
                :ui="{
                  base: 'text-black bg-black/10 ring-0 focus-visible:ring-0',
                }"
              />
            </div>
            <div class="flex flex-col justify-center items-center flex-1 px-2">
              <UInputNumber v-model="set_score[1]" :min=0 :max=999
                :ui="{
                  base: 'text-black bg-black/10 ring-0'
                }"
              />
            </div>
          </div>
        </section>
        <div class="flex justify-center items-center gap-2">
          <UButton
            :ui="{
              base: 'bg-blue-300 hover:bg-blue-300/75 active:bg-blue-300/90 px-1 flex-1 justify-center',
              label: 'font-bold text-base'
            }"

            @click="addSet()"
            label="+ Add New Set"
          />
          <UButton
            :ui="{
              base: 'bg-green-300 hover:bg-green-300/75 active:bg-green-300/90 px-1 flex-1 justify-center',
              label: 'font-bold text-base'
            }"

            @click="submitEdittedData(editData)"
            label="Confirm Edit"
          />
          <UButton
            :ui="{
              base: 'bg-red-300 hover:bg-red-300/75 active:bg-red-300/90 px-1 flex-1 justify-center',
              label: 'font-bold text-base'
            }"
            label="Cancel Edit"
          />
          
          
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex justify-end gap-3">
        <UButton
          label="Cancel"
          color="neutral"
          variant="ghost"
          class="text-white/60 hover:text-white hover:bg-white/10"
          @click="emits('output', props.game_data)"
        />
        <UButton
          label="Save Changes"
          class="bg-white text-placeholder hover:bg-white/90 font-bold px-6"
          @click="emits('output', editData)"
        />
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SportName, GameStatusText } from '~/utils/games'
import type { GameData } from '~/utils/games'

interface Props {
  hour: number,
  start_date: number
  game_data: GameData,
  component_object: any
}

interface Emits {
  output: [GameData],
}

let test: any;

const props = defineProps<Props>()
const emits = defineEmits<Emits>()

const MAX_NAME_LENGTH = 50;
let editData:GameData = ({...props.game_data})

const addSet = (newCustomScore?: ScorePair) => {
  const newScore: ScorePair = [0,0]
  editData.set_scores?.push(newCustomScore ?? newScore)
}

const removeSet = (index: number) => {
  editData.set_scores?.splice(index, 1)
}



const submitEdittedData = async (editData: GameData) => {

  // Push Games Edits (UNCHECKED)
  // const editGameResponse = await useEditGame(editData.id!, editData.name!, editData.sport!, editData.start_date!, editData.game_status!);
  
  //TODO: Finish Push Set Edits (Unfinished)
  // const { data: sets_data } = await useAsyncData(
  //   `sets-${SportName[editData.sport!]}-${editData.start_date!}`,
  //   () => {
  //     return useGamesBySport(Sport[editData.sport!], props.start_date, props.hour);
  //   }
  // )

  // console.log('edit response:', editGameResponse);

}

</script>

<style scoped>

</style>