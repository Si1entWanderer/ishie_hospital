<script setup lang="ts">
import { computed, ref, useCssModule } from 'vue'

import type { IPatient, IPatientExamination } from '@/@types/patient'
import { EPatientCardThemes } from '@/assets/ts/enums'

import SEAL_IMAGE from '@/assets/images/seal.png'

import BlockWrapper from '@/components/common/BlockWrapper.vue'
import TextBlock from '@/components/common/TextBlock.vue'
import VButton from '@/components/ui/VButton.vue'
import StaffStatus from '@/components/patient/StaffStatus.vue'
import PatientAvatar from '@/components/patient/PatientAvatar.vue'
import { EXAMINATIONS } from '@/assets/ts/examinations'

const SEAL_IMAGE_ALT = 'шуточная печать'

const FIRST_EXAMINATION_LABEL = 'Первичный'

const LABELS = {
    STAFF_EXPERIENCE: 'Стаж работы',
    NAME: 'Имя',
    SEX: 'Пол',
    BIRTH_DATE: 'Дата рождения',
    RESIDENTAL_ADDRESS: 'Адрес проживания',
    LAST_EXAMINATION: 'Последний прием',
    OTHER_EXAMINATIONS: 'Прошлые приемы',
}

const $style = useCssModule()

const props = withDefaults(
    defineProps<{
        patient: IPatient
        theme?: EPatientCardThemes
    }>(),
    {
        theme: EPatientCardThemes.default,
    },
)

const isLastExamination = ref(true)
const examinationIndex = ref(0)

const activeTitle = computed(() => `МЕДИЦИНСКАЯ КАРТА ПАЦИЕНТА №${props.patient?.id}`)

const buttonsClassList = computed(() => ({
    lastExamination: {
        [$style._active]: isLastExamination.value,
    },
    otherExaminations: {
        [$style._active]: !isLastExamination.value,
    },
}))

const classList = computed(() => ({
    [$style[`_theme-${props.theme}`] as string]: props.theme,
}))

const lastExaminationIndex = computed(() => (props.patient?.examinations?.length ?? 1) - 1)
const lastExamination = computed(() => props.patient?.examinations?.[lastExaminationIndex.value])

const otherExaminations = computed(() =>
    props.patient?.examinations?.slice(0, lastExaminationIndex.value),
)
const activeOtherExamination = computed(() => props.patient?.examinations?.[examinationIndex.value])

const activeExamination = computed(() =>
    isLastExamination.value ? lastExamination.value : activeOtherExamination.value,
)

function getNumberClassList(index: number) {
    return {
        [$style._active]: examinationIndex.value === index,
    }
}

function getPatientTextBlock(item: IPatientExamination) {
    const examination = EXAMINATIONS.find((examination) => examination.pk === item.pk)
    return {
        id: item.pk?.toString(),
        title: examination?.label || '',
        description: item.elements,
    }
}
</script>

<template>
    <BlockWrapper :class="[$style.PatientCard, classList]">
        <div :class="$style.sidebar">
            <h2 :class="$style.title">
                {{ activeTitle }}
            </h2>

            <PatientAvatar :class="$style.avatar" :image="patient?.image" />

            <StaffStatus v-if="patient?.staffName" :staff-name="patient.staffName" />

            <div v-if="patient?.staffExperience" :class="$style.dataBlock">
                <h3 :class="$style.dataTitle">
                    {{ LABELS.STAFF_EXPERIENCE }}
                </h3>

                <p :class="$style.dataDescription">
                    {{ patient?.staffExperience }}
                </p>
            </div>

            <div :class="$style.dataBlock">
                <h3 :class="$style.dataTitle">
                    {{ LABELS.NAME }}
                </h3>

                <p :class="$style.dataDescription">
                    {{ patient?.name }}
                </p>
            </div>

            <div :class="$style.dataBlock">
                <h3 :class="$style.dataTitle">
                    {{ LABELS.SEX }}
                </h3>

                <p :class="$style.dataDescription">
                    {{ patient?.sex }}
                </p>
            </div>

            <div :class="$style.dataBlock">
                <h3 :class="$style.dataTitle">
                    {{ LABELS.BIRTH_DATE }}
                </h3>

                <p :class="$style.dataDescription">
                    {{ patient?.birthDate }}
                </p>
            </div>

            <div :class="$style.dataBlock">
                <h3 :class="$style.dataTitle">
                    {{ LABELS.RESIDENTAL_ADDRESS }}
                </h3>

                <p :class="$style.dataDescription">
                    {{ patient?.residentalAddress }}
                </p>
            </div>
        </div>

        <div :class="$style.content">
            <div :class="$style.tabs">
                <button
                    :class="[$style.tab, buttonsClassList.lastExamination]"
                    @click="isLastExamination = true"
                >
                    {{ LABELS.LAST_EXAMINATION }}
                </button>

                <button
                    v-if="otherExaminations?.length"
                    :class="[$style.tab, buttonsClassList.otherExaminations]"
                    @click="isLastExamination = false"
                >
                    {{ LABELS.OTHER_EXAMINATIONS }}
                </button>
            </div>

            <VButton :class="$style.button" @click="isLastExamination = !isLastExamination">
                <Transition name="fade" mode="out-in">
                    <span :key="isLastExamination.toString()">
                        {{
                            isLastExamination ? LABELS.OTHER_EXAMINATIONS : LABELS.LAST_EXAMINATION
                        }}
                    </span>
                </Transition>
            </VButton>

            <div
                :class="$style.examinations"
                v-if="otherExaminations?.length && !isLastExamination"
            >
                <button
                    v-for="(item, index) in otherExaminations"
                    :class="[$style.number, getNumberClassList(index)]"
                    :key="`examination-button-${index}`"
                    @click="examinationIndex = index"
                >
                    {{ index === 0 ? FIRST_EXAMINATION_LABEL : `#${index + 1}` }}
                </button>
            </div>

            <TextBlock
                v-for="examination in activeExamination"
                :class="$style.text"
                :key="examination?.pk"
                :data="getPatientTextBlock(examination)"
            />
        </div>

        <img :class="$style.seal" :src="SEAL_IMAGE" :alt="SEAL_IMAGE_ALT" />
    </BlockWrapper>
</template>

<style lang="scss" module>
.PatientCard {
    position: relative;
    display: flex;
    background-color: var(--color-fill-light);

    @include respond-to(mobile) {
        flex-direction: column;
    }

    @media print {
        flex-direction: row;
    }
}

.sidebar {
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    flex-basis: 325px;
    gap: 24px;
    padding: 40px;
    border-right: 2px solid var(--color-stroke-secondary);

    @include respond-to(mobile) {
        flex-basis: 100%;
        gap: 20px;
        padding: 24px;
        border-right: none;
        border-bottom: 2px solid var(--color-stroke-secondary);
    }

    @media print {
        flex-basis: 325px;
        padding: 40px;
        gap: 24px;
        border-right: 2px solid var(--color-stroke-secondary);
        border-bottom: none;
    }
}

.content {
    position: relative;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    gap: 36px;
    padding: 40px 40px 40px 24px;
    border-radius: 0 52px 52px 0;
    background: white;

    @include respond-to(mobile) {
        gap: 24px;
        padding: 24px;
        border-radius: 0 0 30px 30px;
    }

    @media print {
        gap: 12px;
    }

    :global {
        ol {
            padding-left: 24px;
            margin: 0;
        }

        p {
            margin-top: 0;
            margin-bottom: 8px;

            &:last-child {
                margin-bottom: 0;
            }
        }
    }
}

.tabs {
    position: absolute;
    top: 0;
    right: 48px;
    display: flex;
    align-items: flex-end;
    transform: translateY(-100%);

    @include respond-to(mobile) {
        display: none;
    }

    @media print {
        display: none;
    }
}

.tab {
    padding: 8px 24px 4px;
    background-color: var(--color-fill-light);
    border: 3px solid var(--color-stroke-secondary);
    border-bottom-width: 4px;
    border-radius: 12px 12px 0 0;
    color: var(--color-text-body);
    cursor: pointer;

    @include text(p-4);

    &._active {
        padding-bottom: 8px;
        border-bottom: none;
        background-color: white;
        cursor: default;
    }
}

.button {
    display: none;

    @include respond-to(mobile) {
        display: flex;
    }

    @media print {
        display: none;
    }
}

.examinations {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;

    @media print {
        display: none;
    }
}

.number {
    padding: 8px 16px;
    border: 3px solid var(--color-stroke-secondary);
    border-radius: 12px;
    background-color: white;
    color: var(--color-text-body);
    cursor: pointer;

    &._active {
        background-color: var(--color-fill-light);
        cursor: default;
    }
}

.title {
    margin: 0;
    color: var(--color-text-body);

    @include text(t2);
}

.avatar {
    position: relative;
    width: 100%;
    height: auto;
    aspect-ratio: 1/1;
}

.dataBlock {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.dataTitle {
    margin: 0;
    color: var(--color-text-body);

    @include text(l1);

    @include respond-to(mobile) {
        @include text(l2);
    }
}

.dataDescription {
    margin: 0;
    color: var(--color-text-body);

    @include text(p2-b);

    @include respond-to(mobile) {
        @include text(p3-b);
    }
}

.seal {
    display: none;
    position: absolute;
    bottom: 40px;
    right: 40px;
    width: 200px;
    height: 200px;
    opacity: 0.8;

    @media print {
        display: block;
    }

    @include respond-to(mobile) {
        @media print {
            right: unset;
            left: 35%;
            transform: translateX(-50%);
        }
    }
}
</style>
