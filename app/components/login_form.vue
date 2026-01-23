<template>
    <div class="bg-[#854462] text-white">
        <UForm class="space-y-4 bg-[#854462]" @submit="onSubmit">
            <UFormField
                label="Email:"
                name="email"
                :ui="{label: 'text-white'}"
            >
                <UInput
                    v-model="state.email"
                    placeholder="Enter your email"
                    class="w-full bg-[#854462]"
                    :ui="{base: 'bg-[#D46A83]'}"
                >
                    <template v-if="state.email?.length" #trailing>
                        <UButton
                            variant="link"
                            size="sm"
                            icon="i-lucide-circle-x"
                            :ui="{base:'bg-[#D46A83] text-white'}"
                            aria-label="Clear input"
                            @click="state.email = ''"
                        />
                    </template>
                </UInput>
            </UFormField>

            <UFormField
                label="Password:"
                name="password"
                :ui="{label: 'text-white'}">
                <UInput
                    v-model="state.password"
                    placeholder="Enter your password"
                    :type="show ? 'text' : 'password'"
                    :aria-invalid="score < 4"
                    aria-describedby="password-strength"
                    :ui="{base: 'bg-[#D46A83]', trailing: 'pe-1'}"
                    class="w-full"
                    :color="color"
                >
                    <template #trailing>
                        <UButton
                            color="neutral"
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
            <UProgress
                :color="color"
                :indicator="text"
                :model-value="score"
                :max="4"
                size="sm"
            />
            <p id="password-strength" class="text-sm font-medium">
                {{ text }}. Must contain:
            </p>

            <ul class="space-y-1" aria-label="Password requirements">
                <li
                    v-for="(req, index) in strength"
                    :key="index"
                    class="flex items-center gap-0.5"
                    :class="req.met ? 'text-success' : 'text-muted'"
                >
                    <UIcon :name="req.met ? 'i-lucide-circle-check' : 'i-lucide-circle-x'" class="size-4 shrink-0" />
                    <span class="text-xs font-light">
                        {{ req.text }}
                        <span class="sr-only">
                            {{ req.met ? ' - Requirement met' : ' - Requirement not met' }}
                        </span>
                    </span>
                </li>
            </ul>
            <UButton type="submit" color="secondary">Login</UButton>
        </UForm>
    </div>
</template>

<script setup lang="ts">
    const show = ref(false)
    const password = ref('')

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

    function checkStrength(str: string) {
        const requirements = [
            { regex: /.{8,}/, text: 'At least 8 characters' },
            { regex: /\d/, text: 'At least 1 number' },
            { regex: /[a-z]/, text: 'At least 1 lowercase letter' },
            { regex: /[A-Z]/, text: 'At least 1 uppercase letter' }
        ]
        return requirements.map(req => ({ met: req.regex.test(str), text: req.text }))
    }

    const strength = computed(() => checkStrength(password.value))
    const score = computed(() => strength.value.filter(req => req.met).length)

    const color = computed(() => {
        if (score.value === 0) return 'neutral'
        if (score.value <= 1) return 'error'
        if (score.value <= 2) return 'warning'
        if (score.value === 3) return 'warning'
        return 'success'
    })
    const text = computed(() => {
        if (score.value === 0) return 'Enter a password'
        if (score.value <= 2) return 'Weak password'
        if (score.value === 3) return 'Medium password'
        return 'Strong password'
    })
</script>

<style scoped>

</style>