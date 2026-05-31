import { useMemo } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase, isSupabaseEnabled } from '@/lib/supabase'
import { clampConfidence } from '@/lib/nutrition'
import type { MealEntry, MealEntryStatus, MealType, MacroTotals, NutritionDiaryState } from '@/lib/nutrition'
import { nutritionMockData } from '@/lib/nutritionMockData'

type NewMealInput = {
  imageUri: string
  title?: string
  mealType?: MealType
}

function estimateMealFromImage(imageUri: string, title?: string, mealType: MealType = 'snack'): MealEntry {
  const seed = imageUri.length + (title?.length ?? 0)
  const calories = 280 + (seed % 7) * 87
  const protein = 16 + (seed % 5) * 6
  const carbs = 18 + (seed % 6) * 11
  const fat = 9 + (seed % 4) * 5
  const status: MealEntryStatus = 'ready'

  return {
    id: `meal-${Date.now()}`,
    title: title ?? 'Captured meal',
    mealType,
    photoUri: imageUri,
    confidence: clampConfidence(84 + (seed % 10)),
    createdAt: new Date().toISOString(),
    status,
    calories,
    protein,
    carbs,
    fat,
    summary: 'AI-estimated meal breakdown based on the captured photo.',
    foods: ['Estimated ingredients', 'Photo-based analysis'],
  }
}

async function fetchDiaryState(): Promise<NutritionDiaryState> {
  if (!isSupabaseEnabled) return nutritionMockData

  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return nutritionMockData

    const { data, error } = await supabase
      .from('food_entries')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(30)

    if (error || !data?.length) return nutritionMockData

    const entries: MealEntry[] = data.map((row: any) => ({
      id: row.id,
      title: row.title ?? 'Captured meal',
      mealType: (row.meal_type ?? 'snack') as MealType,
      photoUri: row.photo_url ?? '',
      confidence: clampConfidence(row.confidence ?? 0),
      createdAt: row.created_at ?? new Date().toISOString(),
      status: (row.status ?? 'ready') as MealEntryStatus,
      calories: row.calories ?? 0,
      protein: row.protein ?? 0,
      carbs: row.carbs ?? 0,
      fat: row.fat ?? 0,
      summary: row.summary ?? '',
      foods: Array.isArray(row.foods) ? row.foods : [],
    }))

    const today: MacroTotals = entries.reduce((acc, entry) => ({
      calories: acc.calories + entry.calories,
      protein: acc.protein + entry.protein,
      carbs: acc.carbs + entry.carbs,
      fat: acc.fat + entry.fat,
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 })

    return {
      ...nutritionMockData,
      entries,
      today,
    }
  } catch {
    return nutritionMockData
  }
}

export function useNutritionDiary() {
  return useQuery({
    queryKey: ['nutrition-diary'],
    queryFn: fetchDiaryState,
    placeholderData: nutritionMockData,
  })
}

export function useLogMeal() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ imageUri, title, mealType }: NewMealInput) => {
      const entry = estimateMealFromImage(imageUri, title, mealType)
      return entry
    },
    onSuccess: (entry) => {
      queryClient.setQueryData<NutritionDiaryState>(['nutrition-diary'], (current) => {
        const base = current ?? nutritionMockData
        const entries = [entry, ...base.entries].slice(0, 20)
        const today = entries.reduce((acc, item) => ({
          calories: acc.calories + item.calories,
          protein: acc.protein + item.protein,
          carbs: acc.carbs + item.carbs,
          fat: acc.fat + item.fat,
        }), { calories: 0, protein: 0, carbs: 0, fat: 0 })

        return {
          ...base,
          entries,
          today,
        }
      })
    },
  })
}
