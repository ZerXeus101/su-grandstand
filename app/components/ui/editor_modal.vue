<template>
  <UModal
    :close="{ onClick: () => emits('output', props.game_data) }"
    :ui="{
      header: '',
      content: 'bg-transparent ring-transparent min-height-0',
    }"
  >
    <template #title>Editing Data</template>
    <template #description>data</template>
    
    <template #content>
      <component :is="props.component_object" :game_data="editData" class="w-full" /> <!-- surprised this even worked -->
      
      <UCard
        class="max-h-[80vh] flex flex-col"
        :ui="{
          body: 'flex flex-col gap-2 bg-yellow-50 min-h-0 overflow-hidden'
        }"
      >
        <div class="flex items-center justify-between">
          <USelectMenu class="flex-1 mx-1" v-model="editData.sport" :items="Object.values(SportName).slice(1)"
            :ui="{
              label: 'bg-green-200 text-black',
              leading: 'bg-purple-200',
              viewport: 'bg-red-200 ',
              base: 'text-black bg-black/10 ring-0',
              item: 'text-black',
              content: 'bg-[#D9D9D9] ring-0',
            }"
          />

          <USelectMenu class="flex-1 mx-1" v-model="editData.game_status" :items="Object.values(GameStatusText).slice(1)" 
            :ui="{
              label: 'bg-green-200 text-black',
              leading: 'bg-purple-200',
              viewport: 'bg-red-200 ',
              base: 'text-black bg-black/10 ring-0',
              item: 'text-black',
              content: 'bg-[#D9D9D9] ring-0',
            }"
          />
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
      </UCard>

    </template> 
  </UModal>
</template>

<script setup lang="ts">
interface Props {
  hour: number,
  start_date: number
  game_data: GameData,
  component_object: Component //too tired to import everything again, i apologize :))
}
interface Emits {
  output: [GameData],
}

let test: any;

const props = defineProps<Props>()
const emits = defineEmits<Emits>()

const MAX_NAME_LENGTH = 50;
let editData:GameData = props.game_data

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