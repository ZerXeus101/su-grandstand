<script setup>
  import LoginForm from '~/components/login_form.vue'

  const isLoginOpen = useState('login-state', () => false)
</script>

<template>
  <div>
    <NuxtPage>
    </NuxtPage>
    <UModal 
      v-model:open="isLoginOpen"
      title="Login"
      :ui="{content: 'ring-[#491e32] text-white!'}"
      :overlay="false"
      class="bg-[#854462] text-white"
    >
      <template #content>
        <div class="p-4">
          <LoginForm />
        </div>
      </template>
    </UModal>
  </div>
</template>
