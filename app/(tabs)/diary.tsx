import { useMemo, useState } from 'react'
import { Alert, Pressable, RefreshControl, ScrollView, StyleSheet, View, Image } from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Text } from '@/components/ui/Text'
import { DiaryMealCard } from '@/components/nutrition/DiaryMealCard'
import { MacroRing } from '@/components/nutrition/MacroRing'
import { StreakCard } from '@/components/nutrition/StreakCard'
import { WeeklyMacroChart } from '@/components/nutrition/WeeklyMacroChart'
import { TAB_BAR_CLEARANCE } from '@/components/TabBar'
import { BG, ACCENT, ACCENT_DIM, TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY, WARNING, SUCCESS } from '@/lib/theme'
import { macroPercent } from '@/lib/nutrition'
import { useLogMeal, useNutritionDiary } from '@/hooks/useNutritionDiary'

export default function DiaryScreen() {
  const insets = useSafeAreaInsets()
  const [refreshing, setRefreshing] = useState(false)
  const { data, refetch } = useNutritionDiary()
  const logMeal = useLogMeal()

  const diary = data ?? {
    entries: [],
    today: { calories: 0, protein: 0, carbs: 0, fat: 0 },
    goal: { calories: 2100, protein: 150, carbs: 220, fat: 70 },
    streakDays: 0,
    weeklyHistory: [],
  }

  const topEntries = useMemo(() => diary.entries.slice(0, 4), [diary.entries])

  const handleCapture = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!permission.granted) {
      Alert.alert('Permission required', 'Allow photo access to scan a meal.')
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9,
      allowsEditing: false,
      base64: false,
    })

    if (result.canceled || !result.assets[0]) return

    logMeal.mutate({ imageUri: result.assets[0].uri, mealType: 'snack', title: 'Captured meal' })
  }

  const onRefresh = async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: BG }}
      contentContainerStyle={[s.container, { paddingTop: insets.top + 12, paddingBottom: TAB_BAR_CLEARANCE + 20 }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={ACCENT} />}
      showsVerticalScrollIndicator={false}
    >
      <View style={s.hero}>
        <View style={s.heroTop}>
          <View style={s.heroBadge}>
            <Ionicons name="nutrition-outline" size={16} color={ACCENT} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.kicker}>Daily diary</Text>
            <Text style={s.title}>Photo to macros in one tap.</Text>
          </View>
        </View>
        <Text style={s.subtitle}>Snap a meal, see calories and macros instantly, and keep your day on track without any paywall in the core flow.</Text>

        <View style={s.heroActions}>
          <Button label={logMeal.isPending ? 'Analyzing…' : 'Capture meal'} onPress={handleCapture} loading={logMeal.isPending} fullWidth />
          <Pressable onPress={() => router.push('/support')} style={({ pressed }) => [s.secondaryAction, pressed && { opacity: 0.75 }]}>
            <Text style={s.secondaryActionText}>How it works</Text>
          </Pressable>
        </View>
      </View>

      <Card style={s.summaryCard}>
        <View style={s.summaryTop}>
          <View>
            <Text style={s.sectionLabel}>Today</Text>
            <Text style={s.summaryValue}>{Math.round(diary.today.calories)} calories</Text>
          </View>
          <View style={s.goalBadge}>
            <Text style={s.goalLabel}>Goal</Text>
            <Text style={s.goalValue}>{Math.round(diary.goal.calories)}</Text>
          </View>
        </View>

        <View style={s.ringRow}>
          <MacroRing label="Protein" value={diary.today.protein} goal={diary.goal.protein} color={ACCENT} unit="g" />
          <MacroRing label="Carbs" value={diary.today.carbs} goal={diary.goal.carbs} color={WARNING} unit="g" />
          <MacroRing label="Fat" value={diary.today.fat} goal={diary.goal.fat} color={SUCCESS} unit="g" />
        </View>

        <View style={s.progressLine}>
          <View style={[s.progressFill, { width: `${macroPercent(diary.today.calories, diary.goal.calories)}%` }]} />
        </View>
      </Card>

      <StreakCard streakDays={diary.streakDays} />

      <Card style={s.chartCard}>
        <WeeklyMacroChart data={diary.weeklyHistory} />
      </Card>

      <View style={s.sectionHeader}>
        <Text style={s.sectionLabel}>Recent meals</Text>
        <Text style={s.sectionHint}>{topEntries.length} logged today</Text>
      </View>

      <View style={{ gap: 12 }}>
        {topEntries.map((entry) => <DiaryMealCard key={entry.id} entry={entry} />)}
      </View>

      {!topEntries.length && (
        <Card style={s.emptyCard}>
          <Ionicons name="camera-outline" size={24} color={ACCENT} />
          <Text style={s.emptyTitle}>No meals logged yet</Text>
          <Text style={s.emptyCopy}>Use Capture meal to start the diary and populate your macro rings.</Text>
        </Card>
      )}
    </ScrollView>
  )
}

const s = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 14,
  },
  hero: {
    gap: 14,
    padding: 18,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroBadge: {
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ACCENT_DIM,
    borderWidth: 1,
    borderColor: 'rgba(14,165,164,0.18)',
  },
  kicker: {
    color: ACCENT,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  title: {
    color: TEXT_PRIMARY,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.8,
    marginTop: 2,
  },
  subtitle: {
    color: TEXT_SECONDARY,
    fontSize: 13.5,
    lineHeight: 20,
  },
  heroActions: {
    gap: 10,
  },
  secondaryAction: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  secondaryActionText: {
    color: TEXT_PRIMARY,
    fontSize: 14,
    fontWeight: '700',
  },
  summaryCard: {
    gap: 14,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  sectionLabel: {
    color: TEXT_TERTIARY,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  summaryValue: {
    color: TEXT_PRIMARY,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginTop: 2,
  },
  goalBadge: {
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
  },
  goalLabel: {
    color: TEXT_TERTIARY,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  goalValue: {
    color: TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  ringRow: {
    flexDirection: 'row',
    gap: 8,
  },
  progressLine: {
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.05)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: ACCENT,
  },
  chartCard: {
    paddingVertical: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionHint: {
    color: TEXT_SECONDARY,
    fontSize: 11,
  },
  emptyCard: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 20,
  },
  emptyTitle: {
    color: TEXT_PRIMARY,
    fontSize: 15,
    fontWeight: '700',
  },
  emptyCopy: {
    color: TEXT_SECONDARY,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 250,
  },
})
