<template>
  <div class="sportscard valorant-card">
    <h2>Valorant eSports</h2>
    <div class="teams">
      <div class="team" v-for="team in teams" :key="team.id">
        <img :src="team.logo" :alt="team.name" class="team-logo" />
        <span class="team-name">{{ team.name }}</span>
      </div>
    </div>
    <div class="match-info">
      <span class="match-time">{{ matchTime }}</span>
      <span class="match-status">{{ matchStatus }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
interface Team {
  id: number;
  name: string;
  logo: string;
}
const teams = ref<Team[]>([
  { id: 1, name: 'Team A', logo: '/images/team-a-logo.png' },
  { id: 2, name: 'Team B', logo: '/images/team-b-logo.png' },
]);
const matchTime = ref('2024-07-15 18:00 UTC');
const matchStatus = ref('Upcoming');
</script>