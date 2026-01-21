<template>
    <div class="bg-[#F7EDE3] h-screen font-mono flex flex-col">
        <Sidebar ref="sidebarRef" />
        <Header />
        <div class="text-black overflow-y-auto flex-1">
            {{ currentSport }}
            <component :is="currentSport" :game_data=game_data />
        </div>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'
    import badminton from '~/components/sportscards/badminton.vue';
    // import basketball from '~/components/sportscards/basketball.vue';
    // import chess from '~/components/sportscards/chess.vue';
    // import football from '~/components/sportscards/football.vue';

    const sidebarRef = ref()

    const toggleSidebar = () => {
        sidebarRef.value?.toggle()
    }

    provide('toggleSidebar', toggleSidebar)

    const componentMap: Record<string, any>  = {
        badminton,
        // basketball,
        // chess,
        // football,
        // ... add all others
    }
    const route = useRoute()
    const currentSport = computed(() => {
        const sportName = route.query.sport as string
        return componentMap[sportName] || 'fuck'
    })

    let game_data: GameData = {
        sport: Sport.badminton,
        game_status: GameStatus['soon'],
        team_left: Team.bulls,
        team_right: Team.tigers,
        left_score: 6,
        right_score: 9,
        set_scores: [[1,0], [1,1], [1,2]]
    }
</script>

<style scoped>

</style>