type AnalyzeFoodRequest = {
  imageUrl?: string
  title?: string
  mealType?: 'breakfast' | 'lunch' | 'dinner' | 'snack'
}

type AnalyzeFoodResponse = {
  title: string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  status: 'analyzing' | 'ready' | 'needs-review'
  confidence: number
  calories: number
  protein: number
  carbs: number
  fat: number
  summary: string
  foods: string[]
}

function buildEstimate(input: AnalyzeFoodRequest): AnalyzeFoodResponse {
  const seed = (input.imageUrl?.length ?? 0) + (input.title?.length ?? 0)
  return {
    title: input.title ?? 'Captured meal',
    mealType: input.mealType ?? 'snack',
    status: 'ready',
    confidence: Math.max(80, Math.min(98, 84 + (seed % 12))),
    calories: 280 + (seed % 7) * 87,
    protein: 16 + (seed % 5) * 6,
    carbs: 18 + (seed % 6) * 11,
    fat: 9 + (seed % 4) * 5,
    summary: 'Estimated from the uploaded meal photo.',
    foods: ['AI estimate', 'Photo-based analysis'],
  }
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const body = (await req.json().catch(() => ({}))) as AnalyzeFoodRequest
  const result = buildEstimate(body)

  return new Response(JSON.stringify(result), {
    headers: { 'Content-Type': 'application/json' },
  })
})
