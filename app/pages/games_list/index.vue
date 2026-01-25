<template>
    <div class="bg-[#F7EDE3] h-screen font-mono flex flex-col">
        <Sidebar ref="sidebarRef" />
        <Header />
        <div class="text-black overflow-y-auto flex-1 p-4">
            <h1 class="text-3xl font-bold mb-4 capitalize text-center">{{ sportName?.replace(/_/g, ' ') }} Games</h1>
            
            <div v-if="pending" class="flex justify-center mt-10">
                <p>Loading games...</p>
            </div>
            
            <div v-else-if="!games || games.length === 0" class="flex justify-center mt-10">
                <p>No games found for this date.</p>
            </div>

            <div v-else class="flex flex-col items-center">
                <component 
                    v-for="game in games" 
                    :key="game.id"
                    :is="currentComponent" 
                    :game_data="game" 
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { ref, computed } from 'vue'
    import { useRoute } from 'vue-router'
    
    // Import all sport components
    import badminton from '~/components/sportscards/badminton.vue';
    import basketball from '~/components/sportscards/basketball.vue';
    import chess from '~/components/sportscards/chess.vue';
    import football from '~/components/sportscards/football.vue';
    import frisbee from '~/components/sportscards/frisbee.vue';
    import larong_pinoy from '~/components/sportscards/larong_pinoy.vue';
    import lawn_tennis from '~/components/sportscards/lawn_tennis.vue';
    import pickleball from '~/components/sportscards/pickleball.vue';
    import softball from '~/components/sportscards/softball.vue';
    import spikeball from '~/components/sportscards/spikeball.vue';
    import swimming from '~/components/sportscards/swimming.vue';
    import table_tennis from '~/components/sportscards/table_tennis.vue';
    import track_and_field from '~/components/sportscards/track_and_field.vue';
    import volleyball from '~/components/sportscards/volleyball.vue';
    import cod from '~/components/sportscards/e_games/cod.vue';
    import dota from '~/components/sportscards/e_games/dota.vue';
    import ml from '~/components/sportscards/e_games/ml.vue';
    import valorant from '~/components/sportscards/e_games/valorant.vue';

    import { Team, TeamNames } from '~/utils/teams';
    import { GameStatus, Sport } from '~/utils/games';

    const sidebarRef = ref()
    const toggleSidebar = () => {
        sidebarRef.value?.toggle()
    }
    provide('toggleSidebar', toggleSidebar)

    const route = useRoute()
    const sportName = computed(() => {
        const sportParam = route.query.sport as string
        return sportParam
    })

    const sportNameForComponent = computed(() => {
        const sportParam = route.query.sport as string
        return sportParam.toLowerCase()
    })

    const date = computed(() => {
        const dateParam = route.query.date as string
        return dateParam ? parseInt(dateParam) + 16 : NaN
    })

    console.log(`sport: ${sportName.value}, date: ${date.value}`)

    const componentMap: Record<string, any>  = {
        badminton,
        basketball,
        chess,
        football,
        frisbee,
        ultimate_frisbee: frisbee,
        larong_pinoy,
        lawn_tennis,
        pickleball,
        softball,
        spikeball,
        swimming,
        table_tennis,
        track: track_and_field,
        track_and_field,
        volleyball,
        cod,
        dota,
        ml,
        valorant
    }

    const currentComponent = computed(() => {
        return componentMap[sportNameForComponent.value] || null
    })

    // Fetch games
    //TODO: pass an hour parameter for it to work
    const { data: games, pending } = await useAsyncData(
        `games-${sportName.value}-${date.value}`,
        () => useGamesBySport(sportName.value, date.value as number)
    )

    // const formattedGames = computed(() => {
    //     const gamesList = games.value as any[] | null
    //     if (!gamesList) return []
    //     console.log(gamesList)
        
    //     return gamesList.map((game: any) => {
    //         const sets = game.sets || []
    //         // Sort sets by set_number just in case
    //         sets.sort((a: any, b: any) => a.set_number - b.set_number)

    //         const participants = sets.length > 0 ? sets[0].set_participants : []
    //         const teamLeftName = participants[0] || 'TBD'
    //         const teamRightName = participants[1] || 'TBD'

    //         // Calculate overall score (sets won)
    //         let leftWins = 0
    //         let rightWins = 0
    //         const setScores: [number, number][] = []

    //         sets.forEach((set: any) => {
    //             const s = set.scores || [0, 0]
    //             setScores.push([s[0], s[1]])
    //             if (set.is_completed) {
    //                 if (s[0] > s[1]) leftWins++
    //                 else if (s[1] > s[0]) rightWins++
    //             }
    //         })

    //         return {
    //             id: game.id,
    //             sport: game.sport as Sport, // Assuming DB sport matches Sport enum or close enough
    //             game_status: getStatus(game.status),
    //             team_left: getTeam(teamLeftName),
    //             team_right: getTeam(teamRightName),
    //             left_score: leftWins,
    //             right_score: rightWins,
    //             set_scores: setScores,
    //             start_date: game.start_date
    //         }
    //     })
    // })

    const getTeam = (name: string): Team => {
        // Check if name is a key in Team (e.g. "COA")
        if (name in Team && typeof Team[name as keyof typeof Team] === 'number') {
            return Team[name as keyof typeof Team]
        }
        
        // Check if name matches a value in TeamNames (e.g. "Aggies Bulls")
        const entry = Object.entries(TeamNames).find(([k, v]) => v === name)
        if (entry) {
            return Number(entry[0]) as Team
        }

        return Team.DEFAULT
    }

    const getStatus = (status: string): GameStatus => {
        if (!status) return GameStatus.DEFAULT
        switch(status.toLowerCase()) {
            case 'soon': return GameStatus.SOON
            case 'ongoing': return GameStatus.ONGOING
            case 'finished': return GameStatus.FINISHED
            case 'cancelled': return GameStatus.CANCELLED
            default: return GameStatus.DEFAULT
        }
    }
</script>