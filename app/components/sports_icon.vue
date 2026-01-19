<template>
    <div class="m-1 w-10 h-10 flex items-center justify-center rounded-md" :style="{ backgroundColor: sportColor }">
        <icon :name="iconName" class="h-8 w-8" :style="{ color: 'white' }"/>
    </div>
</template>

<script setup lang="ts">
    import { computed } from 'vue'
import Football from './sportscards/football.vue';

    interface SportID {
        sport?: string;
    }

    const sport_id = withDefaults(defineProps<SportID>(), {
        sport: 'none'
    });

    const iconMap: Record<string, string> = {
        badminton: 'i-material-symbols:badminton',
        basketball: 'i-material-symbols:sports-basketball',
        chess: 'i-material-symbols:chess-knight',
        frisbee: 'i-material-symbols:orbit-outline-rounded',
        football: 'i-material-symbols:sports-soccer',
        larong_pinoy: 'i-material-symbols:sports',
        lawn_tennis: 'i-material-symbols:fitbit-raquetball',
        pickleball: 'i-material-symbols:pickleball',
        softball: 'i-material-symbols:sports-baseball',
        spikeball: 'i-material-symbols:sports-handball-rounded',
        swimming: 'i-material-symbols:pool',
        table_tennis: 'i-material-symbols:sports-tennis',
        track: 'i-material-symbols:sprint-rounded',
        volleyball: 'i-material-symbols:sports-volleyball',
        //e-games
        cod: 'simple-icons:counterstrike',
        dota: 'simple-icons:dota2',
        ml: 'simple-icons:leagueoflegends',
        valorant: 'simple-icons:valorant',
        none: 'i-material-symbols:question-mark'
    };

    const colorMap: Record<string, string> = {
        badminton: '#3E7B7D',
        basketball: '#C9663E',
        chess: '#333333',
        football: '#435B3B',
        frisbee: '#5B859E',
        larong_pinoy: '#B33939',
        lawn_tennis: '#889E48',
        pickleball: '#FF00A0',
        softball: '#B3CF19',
        spikeball: '#7E638E',
        swimming: '#4682B4',
        table_tennis: '#C9522E',
        track: '#D98800',
        volleyball: '#D4AF37',
        //e-games
        cod: '#4A5700',
        dota: '#BF2E1A',
        ml: '#000B82',
        valorant: '#6D5EAC',
        none: '#808080'
    };

    const iconName = computed(() => (iconMap[sport_id.sport] || iconMap['none']) as string);
    const sportColor = computed(() => (colorMap[sport_id.sport] || colorMap['none']) as string);
</script>

<style scoped>

</style>