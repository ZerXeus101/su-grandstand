<template>
    <div 
        v-if="isOpen"
        @click="isOpen = false"
        class="fixed inset-0 z-40 transition-opacity"
    >
    </div>
    <aside 
        class="w-40 bg-[#854462] p-5 text-white z-50 fixed h-screen transition-transform duration-300"
        :class="isOpen ? 'translate-x-0' : '-translate-x-full'"
        aria-label="Sidebar"
    >
        <div @click="handleLoginClick" class="overflow-y-auto inline-flex items-center gap-5 bg-[#491e32] px-3 py-1 rounded-md">
            <icon name="lucide:log-in" class="text-white"></icon>Login
        </div>
    </aside>
</template>

<script setup lang="ts">
    import { ref } from 'vue'
    
    //for sidebar toggle
    const isOpen = ref(false)
    const isLoginOpen = useState('login-state')

    const toggle = () => {
        isOpen.value = !isOpen.value
    }

    //for login toggle
    const handleLoginClick = () => {
        isOpen.value = false
        isLoginOpen.value = true
    }

    defineExpose({ toggle })
</script>

<style scoped>

</style>