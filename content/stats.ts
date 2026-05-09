// All stats sourced from the 2024 WASC self-study.
// Do not change values without updating the source citation.

export interface Stat {
  value: string
  label: string
  context?: string
  source: string
}

export const winningStats: Stat[] = [
  {
    value: '76%',
    label: 'Class of 2023 graduation rate',
    context: 'Up from 65% in 2020. Now above the district average of ~74%.',
    source: 'WASC · Academic Performance Metrics',
  },
  {
    value: '91.7%',
    label: 'African American student graduation rate, Class of 2023',
    context:
      'Up from approximately 80% in 2020 — one of the fastest-rising rates in Oakland Unified.',
    source: 'WASC · Academic Performance Metrics',
  },
  {
    value: '53%',
    label: 'A–G college-eligibility rate among recent graduates',
    context:
      'Up from 23.5% in 2016–17. More than half of Fremont graduates now qualify for UC and CSU admission.',
    source: 'WASC · Academic Performance Metrics',
  },
]

export const attendanceStat: Stat = {
  value: '50%+',
  label: 'reduction in chronic absenteeism in two years',
  context: 'From 67.7% in 2020–21 to 32.8% in 2022–23.',
  source: 'WASC · Attendance and Chronic Absenteeism',
}

export const extracurricularStat: Stat = {
  value: '74.1%',
  label: 'of students involved in leadership clubs or activities (2023–24)',
  context: 'A major increase from earlier years.',
  source: 'WASC · School Culture and Climate Data',
}
