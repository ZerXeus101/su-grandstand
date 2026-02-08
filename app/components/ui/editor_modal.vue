<template>
  <UModal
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
          <component :is="SportComponent[editData.sport!]" :game_data="editData"/>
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
              @change="onChangeSportType()"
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

        <UFormField label="Name" :ui="{ label: 'text-white/70 text-xs font-bold uppercase tracking-wider' }">
            <UInput 
              v-model="editData.name"
              placeholder="Game name..."
              :maxlength="MAX_NAME_LENGTH"
              :ui="{
                root: 'w-full',
                base: 'bg-white/10 border-white/20 text-white focus:ring-main-color pe-15'
              }"
            >
              <template #trailing>
                <div
                  id="character-count"
                  class="text-xs text-muted tabular-nums"
                >
                  {{ editData.name?.length }}/{{ MAX_NAME_LENGTH }}
                </div>
              </template>
            </UInput>
        </UFormField>

        <section class="flex flex-col gap-4" v-if="isRankPairArray(editData.set_scores)">
          <section class="flex flex-col gap-1 flex-1 overflow-y-auto min-h-0">
            <div class="flex shrink-0" v-for="(set_score, index) in editData.set_scores">
              <div class="flex w-[25%] justify-evenly items-center font-bold">
                <UButton @click="removeSet(index)" icon="i-material-symbols:remove-rounded" :ui="{ base: 'p-1 bg-black/10 ring-0', leadingIcon: 'bg-red-500'}" />
                <span class="text-center">Set {{ index+1 }}</span>
              </div>
              <div class="flex flex-col justify-center items-center flex-1 px-2" :class="{ 'me-7': index == 0 }">
                <USelectMenu class="flex-1 mx-1" v-model="set_score[0]" :items="Object.values(TeamNames).slice(1)" @change="console.log(editData.set_scores[index]![0])"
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
              <UButton v-if="index != 0" @click="swapElements(editData.set_scores, index-1, index)" icon="i-material-symbols:arrow-shape-up-rounded" :ui="{ base: 'p-1 bg-black/10 ring-0', leadingIcon: 'bg-red-500'}" />
            </div>
          </section>
          <UButton
            v-if="editData.set_scores.length < 8"
            :ui="{
              base: 'bg-blue-300 hover:bg-blue-300/75 active:bg-blue-300/90 px-1 flex-1 justify-center',
              label: 'font-bold text-base'
            }"
            @click="addRank()"
            label="+ Add New Ranking"
          />
        </section>

        <!-- Default 1v1 Games -->
        <section class="flex flex-col gap-4" v-else-if="isScorePairArray(editData.set_scores)">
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
          <UButton
            :ui="{
              base: 'bg-blue-300 hover:bg-blue-300/75 active:bg-blue-300/90 px-1 flex-1 justify-center',
              label: 'font-bold text-base'
            }"
            @click="addSet()"
            label="+ Add New Set"
          />
          </section>
      </div>
    </template>

    <template #footer>
      <div class="flex justify-end gap-3">
        <UButton
          label="Cancel"
          color="neutral"
          variant="ghost"
          class="text-white/60 hover:text-white hover:bg-white/10"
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
import Badminton from '~/components/sportscards/badminton.vue';
import Basketball from '~/components/sportscards/basketball.vue';
import Chess from '~/components/sportscards/chess.vue';
import Football from '~/components/sportscards/football.vue';
import Frisbee from '~/components/sportscards/frisbee.vue';
import LarongPinoy from '~/components/sportscards/larong_pinoy.vue';
import LawnTennis from '~/components/sportscards/lawn_tennis.vue';
import Pickleball from '~/components/sportscards/pickleball.vue';
import Softball from '~/components/sportscards/softball.vue';
import Spikeball from '~/components/sportscards/spikeball.vue';
import Swimming from '~/components/sportscards/swimming.vue';
import TableTennis from '~/components/sportscards/table_tennis.vue';
import TrackAndField from '~/components/sportscards/track_and_field.vue';
import Volleyball from '~/components/sportscards/volleyball.vue';
import Default from '~/components/sportscards/base_score_card_template.vue';
import EGames from '~/components/sportscards/e_games.vue';

const SportComponent: Record<Sport, any> = {
  [Sport.DEFAULT]: Default,
  [Sport.BADMINTON]: Badminton,
  [Sport.BASKETBALL]: Basketball,
  [Sport.CHESS]: Chess,
  [Sport.E_GAMES]: EGames,
  [Sport.FOOTBALL]: Football,
  [Sport.LARONG_PINOY]: LarongPinoy,
  [Sport.LAWN_TENNIS]: LawnTennis,
  [Sport.PICKLEBALL]: Pickleball,
  [Sport.SOFTBALL]: Softball,
  [Sport.SPIKEBALL]: Spikeball,
  [Sport.SWIMMING]: Swimming,
  [Sport.TABLE_TENNIS]: TableTennis,
  [Sport.TRACK_AND_FIELD]: TrackAndField,
  [Sport.ULTIMATE_FRISBEE]: Frisbee,
  [Sport.VOLLEYBALL]: Volleyball,

  //E-Games
  [Sport.COD]: EGames,
  [Sport.DOTA]: EGames,
  [Sport.ML]: EGames,
  [Sport.VALORANT]: EGames,
}

import { ref } from 'vue'
import { SportName, GameStatusText, isScorePairArray, isRankPairArray } from '~/utils/games'
import type { GameData, ScorePair } from '~/utils/games'
import type { Database } from '~/types/database.types';
import Index from '~/pages/index.vue';

interface Props {
  hour: number,
  start_date: number
  game_data: GameData<ScorePair | RankPair>,
}

interface Emits {
  output: [GameData],
}

const props = defineProps<Props>()
const emits = defineEmits<Emits>()

const MAX_NAME_LENGTH = 50;
let editData = ref<GameData<ScorePair | RankPair>>({...props.game_data})

const addSet = (newCustomScore?: ScorePair) => {
  const newScore: ScorePair = [0,0]
  editData.value.set_scores?.push(newCustomScore ?? newScore)
}

const addRank = (newCustomRank?: RankPair) => {
  const newScore: RankPair = [Team.COA,0]
  editData.value.set_scores?.push(newCustomRank ?? newScore)
}

const removeSet = (index: number) => {
  editData.value.set_scores?.splice(index, 1)
}

const sportItems = computed(() => 
  Object.entries(SportName).splice(1).map(([key, value]) => ({
    label: value,  // The display text (your value)
    id: key        // The key you want to store
  }))
)

const swapElements = <T>(arr: T[], index1: number, index2: number): void => {
  [arr[index1], arr[index2]] = [arr[index2]!, arr[index1]!];
}

const onChangeSportType = () => {
  if (RankedGames.includes(editData.value.sport!)) {
    editData.value = toRankPair(editData.value as GameData<ScorePair>)
  }

  else {
    editData.value = toScorePair(editData.value as GameData<RankPair>)
  }
}

type SetData = Database['public']['Functions']['get_sets']['Returns'];
type ReceivedNewGameData = Database['public']['Functions']['fn_add_game']['Returns'];

const submitEdittedData = async (editData: GameData<ScorePair | RankPair>) => {

  

  console.log('a', !RankedGames.includes(editData.sport!))
  
  // Get Set Data
  const { data: received_sets_data } = await useAsyncData(
    `sets-${SportName[editData.sport!]}-${editData.start_date!}`,
    () => {
      console.log("getting original set data")
      return useSets(props.game_data.id!);
    }
  )

  const sets_data: SetData = received_sets_data.value as SetData || []
  sets_data.sort((a: any, b: any) => a.set_number - b.set_number)
  
  // re-add game with changed sport if changed
  if (props.game_data.sport! != editData.sport!) {
    console.log('changed sport, re-adding...')
    // useDeleteGame(editData.id!)
    const { data: new_game_data } = await useAsyncData(
      `newgame-${SportName[editData.sport!]}-${editData.start_date!}`,
      () => {
        return useAddGame(editData.name!, editData.sport!, editData.start_date, 3);
      }
    )
    const newGameData = new_game_data.value as ReceivedNewGameData 
    editData.id = newGameData.id
    console.log("new game id:", newGameData.id)
  } 

  else {
    console.log("pushing normal edits")
    // Push Standard Games Edits (UNCHECKED)
    const editGameResponse = await useEditGame(editData.id!, editData.name!, editData.sport!, editData.start_date!, editData.game_status!);
  }

  // zip rank pairings
  if (isRankPairArray(editData.set_scores!)) {
    console.log("sport", editData.sport, "is ranked")
    let participants: Array<Team> = []
    let scores: Array<number> = []
    editData.set_scores.map((pair) =>{
      participants.push(pair[0])
      scores.push(pair[1])
    })
    console.log("submitting rankings", participants, "with ranks", scores)
    // delete first set just to make sure and add new one
    // useDeleteSet(sets_data[0]!.id);
    // useAddSet(editData.id!, 1, participants, scores)
  }

  // make sure VS type set has the correct left and right teams
  else if (isScorePairArray(editData.set_scores)) {
    // Rectify Sets
    console.log('rectifying sets')
    sets_data.map(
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
    // Standard Score Submission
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
  }
  // console.log('edit response:', editGameResponse);
}

</script>

<style scoped>

</style>