import type { IPatientExamination } from '@/@types/patient'
import type { TFieldsValues } from '@/@types/ui'
import { EXAMINATIONS_FORM } from '@/assets/ts/examinations'
import type { Ref } from 'vue'

const MIN_ID = 10_000
const MAX_ID = 99_999

export function generatePatientId() {
    return Math.floor(Math.random() * (MAX_ID - MIN_ID + 1)) + MIN_ID
}

export function prepareExamination(fieldsValues: Ref<TFieldsValues>, name: Ref<string>) {
    const patientObj = {
        id: generatePatientId(),
        name: name.value,
        registrationDate: Date.now(),
    }
    const examinationArr: IPatientExamination[] = []
    let therapies = ''

    EXAMINATIONS_FORM.forEach((field) => {
        const key = field.pk
        const values = fieldsValues.value[key]

        if (values?.length) {
            if (key === 'therapyReferral') {
                therapies = field.variants
                    .filter((variant) => values.includes(variant.pk))
                    .map((variant) => variant.label)
                    .join('\r\n')
            } else {
                const valuesNamesString = field.variants
                    .filter((variant) => values.includes(variant.pk))
                    .map((variant) => variant.label)

                examinationArr.push({
                    pk: field.pk,
                    elements: valuesNamesString,
                })
            }
        }
    })

    return `${JSON.stringify(patientObj)}\r\n\r\n${JSON.stringify(examinationArr)}\r\n\r\n${therapies}`
}
