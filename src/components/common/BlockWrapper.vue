<script setup lang="ts">
interface IProps {
    title?: string
}
defineProps<IProps>()
</script>

<template>
    <div :class="$style.BlockWrapper">
        <p v-if="title" :class="$style.title" v-html="title" />

        <slot />
    </div>
</template>

<style lang="scss" module>
.BlockWrapper {
    outline: 4px solid var(--color-stroke-secondary);
    border-radius: var(--desktop-border-radius, 48px);
    background-color: white;

    @include respond-to(mobile) {
        border-radius: var(--mobile-border-radius, 32px);
    }
}

.title {
    margin: 0;
    padding: var(--vertical-padding, 12px) var(--horizontal-padding, 24px);
    border-bottom: 2px solid var(--color-stroke-secondary);
    color: var(--color-text-body);

    @include text(p2);
}
</style>
