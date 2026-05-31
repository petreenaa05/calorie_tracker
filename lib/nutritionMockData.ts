import type { NutritionDiaryState } from './nutrition'

function mealArt(label: string, from: string, to: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${from}" />
          <stop offset="100%" stop-color="${to}" />
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="#0d0d0d" />
      <rect x="80" y="80" width="1040" height="740" rx="72" fill="url(#g)" opacity="0.95" />
      <circle cx="880" cy="300" r="150" fill="#ffffff" opacity="0.14" />
      <circle cx="360" cy="560" r="220" fill="#ffffff" opacity="0.09" />
      <text x="120" y="700" fill="#ffffff" font-size="96" font-weight="700" font-family="Inter, Arial, sans-serif">${label}</text>
    </svg>
  `
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const nutritionMockData: NutritionDiaryState = {
  entries: [
    {
      id: 'meal-1',
      title: 'Chicken grain bowl',
      mealType: 'lunch',
      photoUri: mealArt('Chicken Bowl', '#0ea5a4', '#164e63'),
      confidence: 96,
      createdAt: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
      status: 'ready',
      calories: 642,
      protein: 41,
      carbs: 53,
      fat: 28,
      summary: 'High-protein bowl with rice, greens, avocado, and grilled chicken.',
      foods: ['Grilled chicken', 'Brown rice', 'Avocado', 'Leafy greens'],
    },
    {
      id: 'meal-2',
      title: 'Greek yogurt parfait',
      mealType: 'breakfast',
      photoUri: mealArt('Yogurt Parfait', '#a855f7', '#7c2d12'),
      confidence: 92,
      createdAt: new Date(Date.now() - 1000 * 60 * 164).toISOString(),
      status: 'ready',
      calories: 318,
      protein: 21,
      carbs: 34,
      fat: 11,
      summary: 'Layered yogurt with berries, oats, and honey.',
      foods: ['Greek yogurt', 'Berries', 'Oats', 'Honey'],
    },
    {
      id: 'meal-3',
      title: 'Banana protein shake',
      mealType: 'snack',
      photoUri: mealArt('Protein Shake', '#f59e0b', '#7c3aed'),
      confidence: 88,
      createdAt: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
      status: 'needs-review',
      calories: 246,
      protein: 24,
      carbs: 19,
      fat: 8,
      summary: 'Smoothie with whey, banana, almond milk, and peanut butter.',
      foods: ['Whey protein', 'Banana', 'Almond milk', 'Peanut butter'],
    },
  ],
  today: {
    calories: 1206,
    protein: 86,
    carbs: 106,
    fat: 47,
  },
  goal: {
    calories: 2100,
    protein: 150,
    carbs: 220,
    fat: 70,
  },
  streakDays: 12,
  weeklyHistory: [
    { label: 'Mon', calories: 1720, protein: 132, carbs: 141, fat: 61 },
    { label: 'Tue', calories: 1840, protein: 142, carbs: 157, fat: 65 },
    { label: 'Wed', calories: 1980, protein: 149, carbs: 165, fat: 69 },
    { label: 'Thu', calories: 1770, protein: 136, carbs: 149, fat: 58 },
    { label: 'Fri', calories: 1940, protein: 152, carbs: 171, fat: 63 },
    { label: 'Sat', calories: 1680, protein: 124, carbs: 138, fat: 55 },
    { label: 'Sun', calories: 1206, protein: 86, carbs: 106, fat: 47 },
  ],
}
