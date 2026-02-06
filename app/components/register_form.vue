<template>
  <div class="w-full max-w-md mx-auto p-2">
    <!-- Header Section -->
    <div class="text-center mb-10">
      <div class="inline-flex p-4 rounded-3xl bg-white/5 border border-white/10 mb-6 shadow-2xl backdrop-blur-xl">
        <AppLogo class="h-12 w-12" />
      </div>
      <h3 class="text-3xl font-black text-white uppercase tracking-tighter italic">Create Account</h3>
      <p class="text-white/50 text-xs font-bold uppercase tracking-widest mt-2">Join the Silliman Grandstand</p>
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

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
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

        <UFormField
          name="passwordConfirm"
          :ui="{ error: 'text-red-400 text-[10px] font-black uppercase mt-1 tracking-widest' }"
        >
          <UInput
            v-model="state.passwordConfirm"
            placeholder="CONFIRM"
            :type="showConfirm ? 'text' : 'password'"
            class="w-full"
            size="xl"
            :ui="{
              base: 'bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:ring-main-color focus:border-main-color transition-all duration-500 rounded-2xl font-black text-xs tracking-widest uppercase py-4',
            }"
          >
            <template #trailing>
              <UButton
                variant="ghost"
                color="neutral"
                size="sm"
                :icon="showConfirm ? 'i-heroicons-eye-slash' : 'i-heroicons-eye'"
                class="text-white/20 hover:text-white hover:bg-transparent mr-2"
                @click="showConfirm = !showConfirm"
              />
            </template>
          </UInput>
        </UFormField>
      </div>

      <!-- Password Strength Indicator -->
      <div class="bg-black/20 p-5 rounded-3xl border border-white/5 backdrop-blur-xl">
        <div class="flex items-center justify-between mb-4">
          <span class="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Security Check: {{ text }}</span>
          <div class="flex gap-1.5">
            <div 
              v-for="i in 4" 
              :key="i" 
              class="h-1 w-6 rounded-full transition-all duration-500"
              :class="i <= score ? strengthColors[color] : 'bg-white/5'"
            ></div>
          </div>
        </div>
        
        <ul class="grid grid-cols-2 gap-x-4 gap-y-2">
          <li
            v-for="(req, index) in strength"
            :key="index"
            class="flex items-center gap-2 transition-all duration-500"
            :class="req.met ? 'text-green-400' : 'text-white/10'"
          >
            <UIcon :name="req.met ? 'i-heroicons-check-circle-solid' : 'i-heroicons-no-symbol'" class="h-3.5 w-3.5" />
            <span class="text-[9px] font-black uppercase tracking-widest">{{ req.text }}</span>
          </li>
        </ul>
      </div>

      <div class="flex flex-col gap-6 pt-4">
        <UButton
          type="submit"
          block
          size="xl"
          class="bg-white text-placeholder hover:bg-main-color hover:text-white font-black py-5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-500 uppercase tracking-[0.2em] text-xs italic"
        >
          Launch Account
        </UButton>
        
        <p class="text-center text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
          Have an account? 
          <NuxtLink to="/login" class="text-white hover:text-main-color transition-colors underline decoration-main-color/30 underline-offset-4">Sign in</NuxtLink>
        </p>
      </div>
    </UForm>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import * as v from 'valibot'
import type { FormSubmitEvent } from '@nuxt/ui'

const show = ref(false)
const showConfirm = ref(false)

const schema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.email('Invalid email')),
    password: v.pipe(v.string(), v.minLength(8, 'Must be at least 8 characters')),
    passwordConfirm: v.string()
  }),
  v.forward(
    v.check((input) => input.password === input.passwordConfirm, 'Passwords do not match'),
    ['passwordConfirm']
  )
)

type Schema = v.InferOutput<typeof schema>

const state = reactive({
  email: '',
  password: '',
  passwordConfirm: ''
})

const strengthColors: Record<string, string> = {
  neutral: 'bg-white/10',
  error: 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]',
  warning: 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]',
  success: 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]'
}

const toast = useToast()

async function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ 
    title: 'MISSION COMPLETE', 
    description: 'YOUR ACCOUNT HAS BEEN CREATED.', 
    color: 'success',
    icon: 'i-heroicons-check-badge'
  })
  console.log(event.data)
}

function checkStrength(str: string) {
  const requirements = [
    { regex: /.{8,}/, text: '8+ CHARS' },
    { regex: /\d/, text: '1+ NUM' },
    { regex: /[a-z]/, text: 'LOWERCASE' },
    { regex: /[A-Z]/, text: 'UPPERCASE' }
  ]
  return requirements.map(req => ({ met: req.regex.test(str), text: req.text }))
}

const strength = computed(() => checkStrength(state.password))
const score = computed(() => strength.value.filter(req => req.met).length)

const color = computed(() => {
  if (score.value === 0) return 'neutral'
  if (score.value <= 1) return 'error'
  if (score.value <= 3) return 'warning'
  return 'success'
})

const text = computed(() => {
  if (score.value === 0) return 'VOID'
  if (score.value <= 1) return 'VULNERABLE'
  if (score.value <= 3) return 'STABLE'
  return 'SECURE'
})

function onError(event: any) {
  console.log('Validation failed:', event.errors)
}
</script>

<style scoped>
/* Any custom animations can go here */
</style>
