<script setup lang="ts">
import type { TCheckboxValues } from '@/@types/ui'

import { EXAMINATIONS_FORM } from '@/assets/ts/examinations'

import BlockWrapper from '@/components/common/BlockWrapper.vue'
import VCheckboxGroup from '@/components/ui/VCheckboxGroup.vue'

export type TCheckupBlockEmit = {
    key: string
    value: string
}

const TITLE = 'Чекап vior_j'
const NAME_LABEL = 'Имя пациента:'

defineProps<{
    values: TCheckboxValues
    nameValue: string
}>()

const emit = defineEmits<{
    change: [TCheckupBlockEmit]
    'change:name': [value: string]
}>()

function onInput(event: Event) {
    const target = event.target as HTMLInputElement
    emit('change:name', target.value)
}
</script>

<template>
    <BlockWrapper :class="$style.CheckupBlock">
        <h2 :class="$style.title">
            {{ TITLE }}
        </h2>

        <div :class="$style.form">
            <div :class="$style.name">
                <p :class="$style.label">
                    {{ NAME_LABEL }}
                </p>

                <input
                    :class="$style.input"
                    :value="nameValue"
                    placeholder="vior_j"
                    @input="onInput"
                    type="text"
                />
            </div>

            <VCheckboxGroup
                v-for="field in EXAMINATIONS_FORM"
                :class="$style.group"
                :key="field.pk"
                :data="field"
                :values="values"
                @change="emit('change', { key: field.pk, value: $event })"
            />
        </div>
    </BlockWrapper>
</template>

<style lang="scss" module>
.CheckupBlock {
    //
}

.title {
    display: flex;
    justify-content: center;
    margin: 0;
    padding: 8px 24px;
    border-bottom: 2px solid var(--color-stroke-secondary);
    color: var(--color-text-accent);

    @include text(t2);
}

.form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    padding: 40px;

    @include respond-to(mobile) {
        grid-template-columns: 1fr;
        padding: 24px;
    }
}

.group {
    grid-column: span 1;
}

.name {
    grid-column: span 2;
    display: flex;
    justify-content: flex-start;
    gap: 12px;

    @include respond-to(mobile) {
        grid-column: span 1;
        flex-direction: column;
    }
}

.label {
    margin: 0;
    color: var(--color-text-accent);

    @include text(t2);
}

.input {
    border: none;
    border-bottom: 2px solid var(--color-stroke-secondary);
    color: var(--color-text-body);

    @include text(l1);

    &::placeholder {
        color: var(--color-placeholder);
    }

    &:focus {
        outline: none;
    }
}
</style>
