<template>
  <header class="bg-placeholder sticky top-0 z-50 w-full shadow-lg h-16 flex items-center px-4 md:px-6 border-b border-white/5">
    <div class="flex items-center gap-4 w-full max-w-7xl mx-auto">
      <NuxtLink to="/" class="flex items-center gap-2 group">
        <AppLogo class="h-8 w-8 transition-transform group-hover:rotate-12 duration-500" />
        <h1 class="text-white text-xl font-black uppercase tracking-tighter hidden sm:block">
          Grandstand
        </h1>
      </NuxtLink>

      <div class="flex-1"></div>

      <div class="flex items-center gap-3">
        <UButton
          v-if="!isLoggedIn"
          to="/login"
          label="Sign In"
          variant="ghost"
          class="text-white font-black text-[10px] uppercase tracking-widest bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all"
        />
        <UAvatar v-else :src="userAvatar" size="sm" class="ring-2 ring-white/20" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const isLoggedIn = ref(false) // Replace with actual auth logic
const userAvatar = ref('')
</script>

<style scoped>

</style>