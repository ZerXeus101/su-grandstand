<template>
  <div class="group relative perspective-1000">
    <!-- Subtle Ambient Glow on Hover -->
    <div 
      class="absolute -inset-2 rounded-[2.5rem] opacity-0 group-hover:opacity-10 transition-opacity duration-1000 blur-2xl bg-main-color"
    ></div>
    
    <div class="relative rounded-[2.2rem] border border-gray-100 shadow-md transition-all duration-700 ease-out-expo bg-white group-hover:shadow-2xl group-hover:border-main-color/10 group-hover:-translate-y-2 overflow-hidden">
      <!-- Header -->
      <div class="flex items-center justify-between px-6 py-4 bg-main-color border-b border-white/10">
        <div class="flex items-center gap-4">
          <div 
            class="w-10 h-10 flex-none rounded-2xl flex items-center justify-center bg-white text-main-color shadow-lg transition-transform duration-700 group-hover:rotate-10"
          >
            <UIcon :name="SportIcon[(game_data.sport as Sport) ?? Sport.DEFAULT]" class="h-5 w-5" />
          </div>
          <div class="flex flex-col">
            <span class="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none mb-1">
              {{ game_data.name ?? SportName[(game_data.sport as Sport) ?? Sport.DEFAULT] }}
            </span>
            <span class="text-[9px] font-bold text-white/70 uppercase tracking-widest opacity-80">Championship Series</span>
          </div>
        </div>

        <div 
          class="flex items-center gap-2.5 px-4 py-2 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md shadow-sm"
        >
          <div 
            class="h-2 w-2 rounded-full shadow-sm" 
            :class="[
              GameStatusColor[game_data.game_status ?? GameStatus.DEFAULT],
              { 'animate-pulse': game_data.game_status === GameStatus.ONGOING }
            ]"
          />
          <span class="text-[9px] font-black text-white uppercase tracking-widest">
            {{ GameStatusText[game_data.game_status ?? GameStatus.DEFAULT] }}
          </span>
        </div>
      </div>

      <!-- Body -->
      <div class="p-1 relative z-10">
        <div class="flex items-center justify-between ">
          <!-- Team Left -->
          <div v-if="!unique_content" class="flex-1 flex flex-col items-center group/team">
            <div class="relative mb-4">
              <img 
                :src="TeamLogo[game_data.team_left ?? Team.DEFAULT].toString()" 
                class="w-16 h-16 md:w-20 md:h-20 object-contain relative z-10"
                :alt="TeamNames[game_data.team_left ?? Team.DEFAULT].toString()"
              />
            </div>
            <h3 class="font-black text-[#491e32] text-xs md:text-sm uppercase tracking-tight text-center">
              {{ TeamNames[game_data.team_left ?? Team.DEFAULT] }}
            </h3>
            <p class="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">
              {{ TeamMascots[game_data.team_left ?? Team.DEFAULT] }}
            </p>
          </div>

          <!-- Score Section -->
          <div v-if="!unique_content" class="flex flex-col items-center md:px-6 border-x border-gray-50/80">
            <div class="flex items-center gap-4 mb-2">
              <span class="text-4xl md:text-5xl font-black text-placeholder tracking-tighter tabular-nums transition-transform duration-700 group-hover:scale-110">
                <slot name="left-score" />
              </span>
              <span class="text-gray-200 font-thin text-2xl animate-pulse">:</span>
              <span class="text-4xl md:text-5xl font-black text-placeholder tracking-tighter tabular-nums transition-transform duration-700 group-hover:scale-110">
                <slot name="right-score" />
              </span>
            </div>
            
            <div v-if="game_data.set_scores" class="flex flex-col items-center gap-1.5 mt-2">
              <div class="flex gap-2.5">
                <slot name="set-scores" />
              </div>
            </div>
          </div>

          <!-- Team Right -->
          <div v-if="!unique_content" class="flex-1 flex flex-col items-center group/team">
            <div class="relative mb-4">
              <img 
                :src="TeamLogo[game_data.team_right ?? Team.DEFAULT].toString()" 
                class="w-16 h-16 md:w-20 md:h-20 object-contain relative z-10"
                :alt="TeamNames[game_data.team_right ?? Team.DEFAULT].toString()"
              />
            </div>
            <h3 class="font-black text-[#491e32] text-xs md:text-sm uppercase tracking-tight text-center">
              {{ TeamNames[game_data.team_right ?? Team.DEFAULT] }}
            </h3>
            <p class="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">
              {{ TeamMascots[game_data.team_right ?? Team.DEFAULT] }}
            </p>
          </div>
          <!-- Custom Content (ex. Rank Type Games and Softball) -->
          <div v-if="unique_content" class="w-full">
            <slot name="middle-content" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Sport, SportIcon, SportColor, SportName, GameStatus, GameStatusText, GameStatusColor } from '~/utils/games';
import { Team, TeamNames, TeamMascots, TeamLogo } from '~/utils/teams';
import type { GameData, RankPair, ScorePair } from '~/utils/games';

interface Props {
    game_data: GameData<ScorePair | RankPair>,
    unique_content?: boolean
}

const props = defineProps<Props>()
</script>

<style scoped>
.ease-out-expo {
  transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
}

@keyframes card-shine {
  0% { transform: translateX(-100%) skewX(-15deg); }
  100% { transform: translateX(200%) skewX(-15deg); }
}

.score-card-container {
  perspective: 1500px;
}
</style>