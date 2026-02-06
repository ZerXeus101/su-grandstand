<template>
  <div class="min-h-screen bg-[#F7EDE3] font-sans flex flex-col">
    <!-- Header -->
    <Header />
    
    <div class="flex-1 flex flex-col">
      <main class="flex-1 w-full max-w-7xl mx-auto px-4 py-6 md:py-10">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
// Layout is now a simple vertical stack
</script>
