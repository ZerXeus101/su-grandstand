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
                <USelectMenu class="flex-1 mx-1" v-model="set_score[0]" :items="Object.values(TeamNames).slice(1)"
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
                label: 'bg-green-200 text-black',
                viewport: 'bg-black/20 text-white',
                content: 'bg-black/60 ring-0 text-white',
                base: 'text-black bg-black/10 ring-0 w-full',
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
          @click="emits('close')"
        />
        <UButton
          label="Save Changes"
          class="bg-white text-placeholder hover:bg-white/90 font-bold px-6"
          :loading="isSubmitting"
          @click="submitEdittedData()"
        />
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Sport, SportName, GameStatusText, isScorePairArray, isRankPairArray, RankedGames, toRankPair, toScorePair } from '~/utils/games'
import type { GameData, ScorePair, RankPair } from '~/utils/games'
import { Team, TeamNames, TeamLogo } from '~/utils/teams'
import type { Database } from '~/types/database.types'

import Badminton from '~/components/sportscards/badminton.vue'
import Basketball from '~/components/sportscards/basketball.vue'
import Chess from '~/components/sportscards/chess.vue'
import Football from '~/components/sportscards/football.vue'
import Frisbee from '~/components/sportscards/frisbee.vue'
import LarongPinoy from '~/components/sportscards/larong_pinoy.vue'
import LawnTennis from '~/components/sportscards/lawn_tennis.vue'
import Pickleball from '~/components/sportscards/pickleball.vue'
import Softball from '~/components/sportscards/softball.vue'
import Spikeball from '~/components/sportscards/spikeball.vue'
import Swimming from '~/components/sportscards/swimming.vue'
import TableTennis from '~/components/sportscards/table_tennis.vue'
import TrackAndField from '~/components/sportscards/track_and_field.vue'
import Volleyball from '~/components/sportscards/volleyball.vue'
import Default from '~/components/sportscards/base_score_card_template.vue'
import EGames from '~/components/sportscards/e_games.vue'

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
  [Sport.COD]: EGames,
  [Sport.DOTA]: EGames,
  [Sport.ML]: EGames,
  [Sport.VALORANT]: EGames,
}

interface Props {
  hour: number
  start_date: number
  game_data: GameData<ScorePair | RankPair>
}

interface Emits {
  (e: 'output', value: GameData<ScorePair | RankPair>): void
  (e: 'close'): void
}

const props = defineProps<Props>()
const emits = defineEmits<Emits>()

const MAX_NAME_LENGTH = 50
const isSubmitting = ref(false)
// Deep copy to prevent mutating parent state immediately
const editData = ref<GameData<ScorePair | RankPair>>(JSON.parse(JSON.stringify(props.game_data)))

const addSet = () => {
  if (isScorePairArray(editData.value.set_scores)) {
    editData.value.set_scores.push([0, 0])
  }
}

const addRank = () => {
  if (isRankPairArray(editData.value.set_scores)) {
    editData.value.set_scores.push([Team.COA, 0])
  }
}

const removeSet = (index: number) => {
  editData.value.set_scores?.splice(index, 1)
}

const sportItems = computed(() => 
  Object.entries(SportName).slice(1).map(([key, value]) => ({
    label: value,
    id: key as Sport
  }))
)

const swapElements = <T>(arr: T[], index1: number, index2: number): void => {
  [arr[index1], arr[index2]] = [arr[index2]!, arr[index1]!];
}

const onChangeSportType = () => {
  if (RankedGames.includes(editData.value.sport!)) {
    editData.value = toRankPair(editData.value as GameData<ScorePair>)
  } else {
    editData.value = toScorePair(editData.value as GameData<RankPair>)
  }
}

type SetData = Database['public']['Functions']['get_sets']['Returns'][number];

const submitEdittedData = async () => {
  const data = editData.value
  if (!data.id) {
    console.error('Game ID is missing')
    return
  }

  isSubmitting.value = true
  try {
    // 1. Update basic game information - Convert status to lowercase for DB enum
    const editRes = await useEditGame(
      data.id, 
      data.name, 
      data.sport, 
      data.start_date, 
      data.game_status?.toLowerCase()
    );
    
    if (editRes instanceof Error) throw editRes;

    // 2. Fetch existing sets from DB to synchronize
    const response = await useSets(data.id)
    if (response instanceof Error) throw response;
    
    const existingSets = (Array.isArray(response) ? response : []) as SetData[]
    existingSets.sort((a, b) => (a.set_number ?? 0) - (b.set_number ?? 0))

    if (isRankPairArray(data.set_scores)) {
      // Ranked Games logic...
      for (const set of existingSets) {
        await useDeleteSet(set.id)
      }
      
      const participants = data.set_scores.map(pair => pair[0])
      const scores = data.set_scores.map(pair => pair[1])
      await useAddSet(data.id, 1, participants, scores)
    } 
    else if (isScorePairArray(data.set_scores)) {
      // Versus Games
      const newScores = data.set_scores
      const teamLeft = data.team_left!
      const teamRight = data.team_right!

      const maxLength = Math.max(newScores.length, existingSets.length)
      
      for (let i = 0; i < maxLength; i++) {
        const newScore = newScores[i]
        const existingSet = existingSets[i]

        if (newScore && existingSet) {
          const participants = existingSet.set_participants || []
          const teamsMatch = participants.includes(teamLeft) && participants.includes(teamRight)
          
          if (teamsMatch) {
            await useEditScore(existingSet.id, teamLeft, newScore[0])
            await useEditScore(existingSet.id, teamRight, newScore[1])
          } else {
            await useDeleteSet(existingSet.id)
            await useAddSet(data.id, i + 1, [teamLeft, teamRight], newScore)
          }
        } 
        else if (newScore && !existingSet) {
          await useAddSet(data.id, i + 1, [teamLeft, teamRight], newScore)
        } 
        else if (!newScore && existingSet) {
          await useDeleteSet(existingSet.id)
        }
      }
    }

    emits('output', data)
    emits('close')
  } catch (error) {
    console.error('Failed to save game data:', error)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>

</style>