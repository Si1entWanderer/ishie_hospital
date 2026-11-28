<script setup lang="ts">
import type { ITextBlock } from '@/@types/blocks'
import { ETitleTag } from '@/assets/ts/enums'
import { computed } from 'vue'

const props = withDefaults(
    defineProps<{
        data: ITextBlock
        titleTag?: ETitleTag
    }>(),
    {
        titleTag: ETitleTag.h2,
    },
)

const descriptionFormatted = computed(() => {
    if (!props.data.description) {
        return ''
    }

    if (typeof props.data.description === 'string') {
        return props.data.description
    }

    return props.data.description.map((item) => `<p>${item}</p>`).join('')
})
</script>

<template>
    <div :class="$style.TextBlock">
        <component :class="$style.title" :is="titleTag">
            <div v-html="data.title" />
        </component>

        <div
            v-if="descriptionFormatted"
            :class="$style.description"
            v-html="descriptionFormatted"
        />
    </div>
</template>

<style lang="scss" module>
.TextBlock {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include respond-to(mobile) {
        gap: 16px;
    }
}

.title {
    margin: 0;
    text-transform: uppercase;
    color: var(--color-text-accent);

    @include text(t1);

    @include respond-to(mobile) {
        @include text(t2);
    }

    @media print {
        @include text(p3-b);
    }
}

.description {
    color: var(--color-text-body);

    @include text(p1);

    @include respond-to(mobile) {
        @include text(p3);
    }

    @media print {
        @include text(p4);
    }

    & > * {
        &:not(:last-child) {
            margin-bottom: 8px;
        }
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
        margin-top: 0;
        margin-bottom: 8px;
    }

    p {
        margin-top: 0;
        margin-bottom: 0;
    }

    a {
        color: var(--color-text-accent);
    }

    b {
        color: var(--color-text-accent);
    }

    ul {
        margin: 0;
        padding-left: 28px;

        li {
            @include text(p3);

            @media print {
                @include text(p4);
            }
        }
    }

    li {
        &:not(:last-child) {
            margin-bottom: 4px;
        }
    }
}
</style>
