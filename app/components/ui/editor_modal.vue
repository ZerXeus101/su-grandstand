<template>
  <UModal
    :close="{ onClick: () => emits('output', props.game_data) }"
    :ui="{
      content: 'bg-placeholder text-white rounded-2xl shadow-2xl ring-1 ring-white/10',
      header: 'border-b border-white/10 px-6 py-4',
      body: 'p-0 overflow-visible',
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
  game_data: GameData,
  component_object: any
}

interface Emits {
  output: [GameData],
}

const props = defineProps<Props>()
const emits = defineEmits<Emits>()

const editData = ref<GameData>({ ...props.game_data })
</script>

<style scoped>

</style>