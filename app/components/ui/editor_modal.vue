<template>
  <UModal
    :close="{ onClick: () => emits('output', props.game_data) }"
    :ui="{
      header: '',
      content: 'text-white bg-transparent ring-transparent overflow-visible',
    }"
  >
    <template #content>
      <component :is="props.component_object" :game_data="editData"/> <!-- surprised this even worked -->
      
      <UCard
        :ui="{
          body: 'bg-yellow-50 text-black'
        }"
      >
        <div class="flex items-center justify-between">
          <USelectMenu class="flex-1 mx-1" v-model="editData.sport" :items="Object.values(SportName)" 
            :ui="{
              label: 'bg-green-200 text-black',
              leading: 'bg-purple-200',
              viewport: 'bg-red-200 ',
              base: 'text-black bg-black/10 ring-0',
              item: 'text-black',
              content: 'bg-[#D9D9D9] ring-0',
              
            }"
          />

          <USelectMenu class="flex-1 mx-1" v-model="editData.game_status" :items="Object.values(GameStatusText)" 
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
      </UCard>

    </template> 
  </UModal>
</template>

<script setup lang="ts">
interface Props {
  game_data: GameData,
  component_object: Component //too tired to import everything again, i apologize :))
}
interface Emits {
  output: [GameData],
}

const props = defineProps<Props>()
const emits = defineEmits<Emits>()


const editData = ref<GameData>(props.game_data)
// const data: GameData = computed(
//   () => props.game_data
// ).value
</script>

<style scoped>

</style>