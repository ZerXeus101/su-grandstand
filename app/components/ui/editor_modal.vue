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
              :items="sportItems" 
              value-key="id"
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
              :items="Object.values(GameStatusText).splice(1)" 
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
          <UInput v-model="editData.name" placeholder="Game name..." :maxlength="MAX_NAME_LENGTH"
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
                {{ editData.name?.length }}/{{ MAX_NAME_LENGTH }}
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
              :style="{backgroundImage: `url(${TeamLogo[editData.team_left ?? Team.DEFAULT]})`}"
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
              :style="{backgroundImage: `url(${TeamLogo[editData.team_right ?? Team.DEFAULT]})`}"
            />
            <USelectMenu class="flex-1 mx-1" v-model="editData.team_right" :items="Object.values(TeamNames).slice(1)" @change="console.log(editData.team_right)"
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
          @click="submitEdittedData(editData)"
        />
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SportName, GameStatusText } from '~/utils/games'
import type { GameData } from '~/utils/games'
import type { Database } from '~/types/database.types';

interface Props {
  hour: number,
  start_date: number
  game_data: GameData,
  component_object: any
}

interface Emits {
  output: [GameData],
}

const sportItems = computed(() => 
  Object.entries(SportName).splice(1).map(([key, value]) => ({
    label: value,  // The display text (your value)
    id: key        // The key you want to store
  }))
)


const props = defineProps<Props>()
const emits = defineEmits<Emits>()

const MAX_NAME_LENGTH = 50;
let editData = ref<GameData>({...props.game_data})

const addSet = (newCustomScore?: ScorePair) => {
  const newScore: ScorePair = [0,0]
  editData.value.set_scores?.push(newCustomScore ?? newScore)
}

const removeSet = (index: number) => {
  editData.value.set_scores?.splice(index, 1)
}


type SetData = Database['public']['Functions']['get_sets']['Returns'];
const submitEdittedData = async (editData: GameData) => {

  // Push Games Edits (UNCHECKED)
  // const editGameResponse = await useEditGame(editData.id!, editData.name!, editData.sport!, editData.start_date!, editData.game_status!);
  
  //TODO: Finish Push Set Edits (Unfinished)
  
  const { data: received_sets_data } = await useAsyncData(
    `sets-${SportName[editData.sport!]}-${editData.start_date!}`,
    () => {
      return useSets(editData.id!);
    }
  )

  const sets_data: SetData = received_sets_data.value as SetData || []
  sets_data.sort((a: any, b: any) => a.set_number - b.set_number)

  //changing sets to use left and right teams
  switch (editData.sport) {
    case Sport.SWIMMING:
    case Sport.TRACK_AND_FIELD:
    case Sport.LARONG_PINOY:
      break;

    default:

      (sets_data).map(
        (set)=> {
          if (set.set_participants){
            const newTeamLeft = set.set_participants[0] != editData.team_left ? editData.team_left : null
            const newTeamRight = set.set_participants[1] != editData.team_right ? editData.team_right : null
            console.log('left', newTeamLeft, 'right', newTeamRight, set.set_participants,  props.game_data.team_left!, editData.team_left )
            if (newTeamLeft || newTeamRight){
              console.log('re-set: ', set, newTeamLeft, newTeamRight, set.set_scores)
              // We delete the set and re-add it just to rectify and sync the team names :OOO (my paranoia tells me they will desync, and probably even the scores)
              // useDeleteSet(set.id);
              // useAddSet(editData.id!, set.set_number, [newTeamLeft ?? props.game_data.team_left!, newTeamRight ?? props.game_data.team_right!], set.set_scores)
            }
          }
         

        }
      )
  } 

  editData.set_scores?.map(
    (pair: ScorePair, index: number) => {

      // change existing set score
      if (sets_data && index < sets_data.length && sets_data[index]) {
        console.log('existing set id:', )
        const current_existing_set = sets_data[index]
        if (current_existing_set.set_scores[0]){ //if left score exists
          console.log("editting left score", current_existing_set.id, editData.team_left!, pair[0])
          // useEditScore(current_existing_set.id, editData.team_left!, pair[0])
        }
        if (current_existing_set.set_scores[1]){ //if right score exists
          console.log("editting right score", current_existing_set.id, editData.team_right!, pair[1])
          // useEditScore(current_existing_set.id, editData.team_right!, pair[1])
        }
        
      }
      else if (sets_data && index > sets_data.length) {
        console.log("adding new set ")
        // useAddSet(editData.id!, index+1, [editData.team_left!, editData.team_right!], pair)
      }

      console.log('finish if', index, '<', editData.set_scores!.length-1, index < editData.set_scores!.length-1)
      if (index < editData.set_scores!.length-1) {
        console.log("finishing set", index+1)
        // useFinishSet(index+1)
      }
    }
  )

  

  // console.log('edit response:', editGameResponse);

}

</script>

<style scoped>

</style>