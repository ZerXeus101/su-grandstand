<template>
    <div class="bg-[#854462] p-0">
        <h1 class="text-white text-3xl font-bold p-0 inline-flex items-center gap-2">
            <button 
                @click="toggleSidebar"
                class="text-white flex items-center justify-center mx-5 my-4 hover:opacity-80"
                aria-label="Toggle sidebar"
            >
                <icon name="lucide:align-justify" class="text-white"></icon>
            </button>
            <NuxtLink to="/">Grandstand</NuxtLink>
        </h1>
    </div>
</template>

<script setup lang="ts">
    import { inject } from 'vue'

    const toggleSidebar = inject('toggleSidebar') as () => void
</script>

<style scoped>

</style>