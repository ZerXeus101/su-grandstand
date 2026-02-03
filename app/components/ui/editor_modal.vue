<template>
  <UModal
    :close="{ onClick: () => emits('output', props.game_data) }"
  >
    <template #content>
      <Placeholder class="h-48 m-4" />
    </template> 
  </UModal>
</template>

<script setup lang="ts">
interface Props {
  game_data: GameData,
}
interface Emits {
  output: [GameData],
}

const props = defineProps<Props>()
const emits = defineEmits<Emits>()


console.log(props.game_data)
// const data: GameData = computed(
//   () => props.game_data
// ).value
</script>

<style scoped>

</style>