export type TExaminationTypes =
    | 'heartAge'
    | 'mainDiagnosis'
    | 'groupOfRisk'
    | 'symptoms'
    | 'therapy'
    | 'cardiacLoad'
    | 'therapyReferral'

export interface IExaminationVariant {
    pk: string
    label: string
}

export interface IExamination {
    pk: TExaminationTypes
    label: string
    variants: IExaminationVariant[]
}
