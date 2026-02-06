<template>
  <div class="w-full max-w-sm mx-auto p-2">
    <!-- Header Section -->
    <div class="text-center mb-10">
      <div class="inline-flex p-4 rounded-3xl bg-white/5 border border-white/10 mb-6 shadow-2xl backdrop-blur-xl group hover:scale-110 transition-transform duration-500">
        <AppLogo class="h-12 w-12" />
      </div>
      <h3 class="text-3xl font-black text-white uppercase tracking-tighter italic">Welcome Back</h3>
      <p class="text-white/50 text-xs font-bold uppercase tracking-widest mt-2">Sign in to your dashboard</p>
    </div>

    <UForm
      class="space-y-6" 
      :state="state" 
      :schema="schema" 
      @submit="onSubmit"
      @error="onError"
    >
      <UFormField
        name="email"
        :ui="{ error: 'text-red-400 text-[10px] font-black uppercase mt-1 tracking-widest' }"
      >
        <UInput
          v-model="state.email"
          placeholder="EMAIL ADDRESS"
          class="w-full"
          size="xl"
          :ui="{
            base: 'bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:ring-main-color focus:border-main-color transition-all duration-500 rounded-2xl font-black text-xs tracking-widest uppercase py-4',
          }"
        >
          <template #leading>
            <UIcon name="i-heroicons-envelope" class="text-white/20 ml-2" />
          </template>
        </UInput>
      </UFormField>

      <UFormField
        name="password"
        :ui="{ error: 'text-red-400 text-[10px] font-black uppercase mt-1 tracking-widest' }"
      >
        <UInput
          v-model="state.password"
          placeholder="PASSWORD"
          :type="show ? 'text' : 'password'"
          class="w-full"
          size="xl"
          :ui="{
            base: 'bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:ring-main-color focus:border-main-color transition-all duration-500 rounded-2xl font-black text-xs tracking-widest uppercase py-4',
          }"
        >
          <template #leading>
            <UIcon name="i-heroicons-lock-closed" class="text-white/20 ml-2" />
          </template>
          <template #trailing>
            <UButton
              variant="ghost"
              color="neutral"
              size="sm"
              :icon="show ? 'i-heroicons-eye-slash' : 'i-heroicons-eye'"
              class="text-white/20 hover:text-white hover:bg-transparent mr-2"
              @click="show = !show"
            />
          </template>
        </UInput>
      </UFormField>
      
      <div class="flex flex-col gap-6 pt-4">
        <UButton
          type="submit"
          block
          size="xl"
          class="bg-white text-placeholder hover:bg-main-color hover:text-white font-black py-5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-500 uppercase tracking-[0.2em] text-xs italic"
        >
          Authorize Access
        </UButton>
        
        <div class="flex flex-col items-center gap-4">
          <p class="text-center text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
            Don't have an account? 
            <NuxtLink to="/register" class="text-white hover:text-main-color transition-colors underline decoration-main-color/30 underline-offset-4">Create one</NuxtLink>
          </p>
          
        </div>
      </div>
    </UForm>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import * as v from 'valibot'
import type { FormSubmitEvent } from '@nuxt/ui'

const show = ref(false)
const emit = defineEmits(['success'])

const schema = v.object({
  email: v.pipe(v.string(), v.email('Invalid email')),
  password: v.pipe(v.string(), v.minLength(8, 'Must be at least 8 characters'))
})

type Schema = v.InferOutput<typeof schema>

const state = reactive({
  email: '',
  password: ''
})

const toast = useToast()

async function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ 
    title: 'ACCESS GRANTED', 
    description: 'AUTHORIZATION SUCCESSFUL.', 
    color: 'success',
    icon: 'i-heroicons-shield-check'
  })
  console.log(event.data)
  emit('success')
}

function onError(event: any) {
  console.log('Validation failed:', event.errors)
}
</script>

<style scoped>
</style>
