export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export type MacroTotals = {
  calories: number
  protein: number
  carbs: number
  fat: number
}

export type MealEntryStatus = 'analyzing' | 'ready' | 'needs-review'

export type MealEntry = MacroTotals & {
  id: string
  title: string
  mealType: MealType
  photoUri: string
  confidence: number
  createdAt: string
  status: MealEntryStatus
  summary: string
  foods: string[]
}

export type DailyGoal = {
  calories: number
  protein: number
  carbs: number
  fat: number
}

export type WeeklyPoint = {
  label: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

export type NutritionDiaryState = {
  entries: MealEntry[]
  today: MacroTotals
  goal: DailyGoal
  streakDays: number
  weeklyHistory: WeeklyPoint[]
}

export function formatMacro(value: number, unit: string) {
  return `${Math.round(value)}${unit}`
}

export function macroPercent(value: number, goal: number) {
  if (goal <= 0) return 0
  return Math.min(100, Math.round((value / goal) * 100))
}

export function clampConfidence(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)))
}
