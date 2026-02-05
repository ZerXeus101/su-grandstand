<template>
    <div class="bg-[#F7EDE3] text-black">
        <UForm
            class="space-y-4 bg-[#F7EDE3]" 
            :state="state" 
            :schema="schema" 
            @submit="onSubmit"
            @error="onError"
        >
            <UFormField
                label="Email:"
                name="email"
                :ui="{label: 'text-black'}"
            >
                <UInput
                    v-model="state.email"
                    placeholder="Enter your email"
                    class="w-full"
                    variant="none"
                    :ui="{base: 'bg-main-color placeholder:text-white'}"
                    color="primary"
                >
                    <template v-if="state.email?.length" #trailing>
                        <UButton
                            variant="link"
                            size="sm"
                            icon="i-lucide-circle-x"
                            :ui="{base:'bg-main-color text-white'}"
                            aria-label="Clear input"
                            @click="state.email = ''"
                        />
                    </template>
                </UInput>
            </UFormField>

            <UFormField
                label="Password:"
                name="password"
                :ui="{label: 'text-black'}">
                <UInput
                    v-model="state.password"
                    placeholder="Enter your password"
                    :type="show ? 'text' : 'password'"
                    :ui="{base: 'bg-main-color placeholder:text-white', trailing: 'pe-1'}"
                    class="w-full"
                    variant="none"
                >
                    <template #trailing>
                        <UButton
                            variant="link"
                            size="sm"
                            :icon="show ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                            :aria-label="show ? 'Hide password' : 'Show password'"
                            :aria-pressed="show"
                            aria-controls="password"
                            @click="show = !show"
                        />
                    </template>
                </UInput>
            </UFormField>
            
            <UButton type="submit" :ui="{base:'bg-main-color text-white'}" variant="link">Login</UButton>
        </UForm>
    </div>
</template>

<script setup lang="ts">
    const show = ref(false)

    import * as v from 'valibot'
    import type { FormSubmitEvent } from '@nuxt/ui'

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
        toast.add({ title: 'Success', description: 'The form has been submitted.', color: 'success' })
        console.log(event.data)
    }

    function onError(event: any) {
        console.log('Validation failed:', event.errors)
    }
</script>

<style scoped>

</style>