import { ESex, ETherapyMarksIds, ETherapyMarksGrades } from '@/assets/ts/enums'

export interface IPatientExamination {
    pk: string
    elements: string[]
}

export interface IPatient {
    id: string
    name: string
    image: string | null
    sex?: ESex
    birthDate?: string
    residentalAddress?: string
    examinations?: IPatientExamination[][]
    therapyMarks?: ETherapyMarksIds[]
    staffName?: string
    staffExperience?: string
    registrationDate?: number
}

export interface ITherapyMark {
    id: ETherapyMarksIds
    image: string
    name: string
    grade: ETherapyMarksGrades
    description?: string
}
