<template>
    <div class="m-1 w-10 h-10 flex items-center justify-center rounded-md" :style="{ backgroundColor: sportColor }">
        <icon :name="iconName" class="h-8 w-8" :style="{ color: 'white' }"/>
    </div>
</template>

<script setup lang="ts">
    import { computed } from 'vue'
    import { Sport, SportsIcons } from '~/utils/games'

    interface SportID {
        sport?: string;
    }

    const sport_id = withDefaults(defineProps<SportID>(), {
        sport: 'none'
    });

    console.log(sport_id.sport);

    const iconMap: Record<string, string> = {
        BADMINTON: SportsIcons[Sport.BADMINTON],
        BASKETBALL: 'i-material-symbols:sports-basketball',
        CHESS: 'i-material-symbols:chess-knight',
        FRISBEE: 'i-material-symbols:orbit-outline-rounded',
        FOOTBALL: 'i-material-symbols:sports-soccer',
        LARONG_PINOY: 'i-material-symbols:sports',
        LAWN_TENNIS: 'i-material-symbols:fitbit-raquetball',
        PICKLEBALL: 'i-material-symbols:pickleball',
        SOFTBALL: 'i-material-symbols:sports-baseball',
        SPIKEBALL: 'i-material-symbols:sports-handball-rounded',
        SWIMMING: 'i-material-symbols:pool',
        TABLE_TENNIS: 'i-material-symbols:sports-tennis',
        TRACK: 'i-material-symbols:sprint-rounded',
        VOLLEYBALL: 'i-material-symbols:sports-volleyball',
        //e-games
        COD: 'simple-icons:counterstrike',
        DOTA: 'simple-icons:dota2',
        ML: 'simple-icons:leagueoflegends',
        VALORANT: 'simple-icons:valorant',
        none: 'i-material-symbols:question-mark'
    };

    const colorMap: Record<string, string> = {
        BADMINTON: '#3E7B7D',
        BASKETBALL: '#C9663E',
        CHESS: '#333333',
        FOOTBALL: '#435B3B',
        FRISBEE: '#5B859E',
        LARONG_PINOY: '#B33939',
        LAWN_TENNIS: '#889E48',
        PICKLEBALL: '#FF00A0',
        SOFTBALL: '#B3CF19',
        SPIKEBALL: '#7E638E',
        SWIMMING: '#4682B4',
        TABLE_TENNIS: '#C9522E',
        TRACK: '#D98800',
        VOLLEYBALL: '#D4AF37',
        //e-games
        COD: '#4A5700',
        DOTA: '#BF2E1A',
        ML: '#000B82',
        VALORANT: '#6D5EAC',
        none: '#808080'
    };

    const iconName = computed(() => (iconMap[sport_id.sport] || iconMap['none']) as string);
    const sportColor = computed(() => (colorMap[sport_id.sport] || colorMap['none']) as string);
</script>
