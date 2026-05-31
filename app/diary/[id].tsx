import { View, ScrollView, StyleSheet, Pressable, Image } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { Card } from '@/components/ui/Card'
import { Text } from '@/components/ui/Text'
import { BG, ACCENT, BORDER, SUCCESS, WARNING, ERROR, TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY } from '@/lib/theme'
import { useNutritionDiary } from '@/hooks/useNutritionDiary'

export default function DiaryDetailScreen() {
  const insets = useSafeAreaInsets()
  const { id } = useLocalSearchParams<{ id: string }>()
  const { data } = useNutritionDiary()

  const entry = data?.entries.find((item) => item.id === id)

  if (!entry) {
    return (
      <View style={[s.centered, { backgroundColor: BG }]}>
        <Text style={s.title}>Meal not found</Text>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <Text style={s.backText}>Go back</Text>
        </Pressable>
      </View>
    )
  }

  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color="rgba(255,255,255,0.65)" />
        </Pressable>
        <Text style={s.headerTitle}>{entry.title}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={[s.body, { paddingBottom: insets.bottom + 28 }]} showsVerticalScrollIndicator={false}>
        <Card style={s.photoCard}>
          <Image source={{ uri: entry.photoUri }} style={s.photo} />
          <View style={s.photoOverlay}>
            <View style={getStatusPillStyle(entry.status)}>
              <Text style={getStatusTextStyle(entry.status)}>{entry.status}</Text>
            </View>
            <Text style={s.confidence}>{entry.confidence}% confidence</Text>
          </View>
        </Card>

        <Card style={s.summaryCard}>
          <View style={s.summaryTop}>
            <View>
              <Text style={s.summaryLabel}>Nutrition estimate</Text>
              <Text style={s.summaryValue}>{entry.calories} calories</Text>
            </View>
            <Text style={s.time}>{new Date(entry.createdAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</Text>
          </View>

          <Text style={s.summaryCopy}>{entry.summary}</Text>

          <View style={s.metricGrid}>
            <Metric label="Protein" value={`${entry.protein}g`} color={ACCENT} />
            <Metric label="Carbs" value={`${entry.carbs}g`} color={WARNING} />
            <Metric label="Fat" value={`${entry.fat}g`} color={SUCCESS} />
            <Metric label="Meal" value={entry.mealType} color={TEXT_PRIMARY} />
          </View>
        </Card>

        <Text style={s.sectionTitle}>Detected foods</Text>
        <Card compact style={s.listCard}>
          {entry.foods.map((food, index) => (
            <View key={food} style={[s.foodRow, index < entry.foods.length - 1 && s.foodDivider]}>
              <Ionicons name="ellipse" size={8} color={ACCENT} />
              <Text style={s.foodText}>{food}</Text>
            </View>
          ))}
        </Card>

        <Text style={s.sectionTitle}>Review</Text>
        <Card style={s.reviewCard}>
          <Text style={s.reviewTitle}>If the AI missed something, adjust it before saving the final log.</Text>
          <Text style={s.reviewCopy}>This route is ready for a correction sheet, manual macro edits, and upload retry states in the next pass.</Text>
        </Card>
      </ScrollView>
    </View>
  )
}

function Metric({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={[s.metric, { borderColor: `${color}44` }]}>
      <Text style={s.metricLabel}>{label}</Text>
      <Text style={s.metricValue}>{value}</Text>
    </View>
  )
}

const s = StyleSheet.create({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  title: { color: TEXT_PRIMARY, fontSize: 18, fontWeight: '700' },
  backBtn: { borderWidth: 1, borderColor: BORDER, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  backText: { color: TEXT_SECONDARY, fontSize: 13, fontWeight: '600' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  headerTitle: { flex: 1, color: TEXT_PRIMARY, fontSize: 16.5, fontWeight: '700', textAlign: 'center' },
  body: { padding: 20, gap: 12 },
  photoCard: { padding: 0, overflow: 'hidden' },
  photo: { width: '100%', height: 280, backgroundColor: 'rgba(255,255,255,0.04)' },
  photoOverlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  confidence: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowRadius: 8,
  },
  summaryCard: { gap: 10 },
  summaryTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  summaryLabel: { color: TEXT_TERTIARY, fontSize: 11, fontWeight: '700', letterSpacing: 0.8, textTransform: 'uppercase' },
  summaryValue: { color: TEXT_PRIMARY, fontSize: 24, fontWeight: '800', letterSpacing: -0.5, marginTop: 2 },
  time: { color: TEXT_TERTIARY, fontSize: 11 },
  summaryCopy: { color: TEXT_SECONDARY, fontSize: 13, lineHeight: 19 },
  metricGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 2 },
  metric: {
    flexBasis: '48%',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  metricLabel: { color: TEXT_TERTIARY, fontSize: 11 },
  metricValue: { color: TEXT_PRIMARY, fontSize: 15, fontWeight: '700', marginTop: 2 },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: TEXT_TERTIARY, letterSpacing: 0.8, textTransform: 'uppercase', marginTop: 3 },
  listCard: { padding: 0, overflow: 'hidden' },
  foodRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 13, paddingVertical: 11 },
  foodDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: BORDER },
  foodText: { fontSize: 13.5, color: TEXT_PRIMARY, fontWeight: '600' },
  reviewCard: { gap: 6 },
  reviewTitle: { color: TEXT_PRIMARY, fontSize: 14, fontWeight: '700', lineHeight: 20 },
  reviewCopy: { color: TEXT_SECONDARY, fontSize: 12.5, lineHeight: 18 },
})

function getStatusPillStyle(status: string) {
  return {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: status === 'needs-review' ? `${WARNING}55` : status === 'analyzing' ? `${ACCENT}55` : `${SUCCESS}55`,
    backgroundColor: status === 'needs-review' ? `${WARNING}14` : status === 'analyzing' ? `${ACCENT}14` : `${SUCCESS}14`,
  }
}

function getStatusTextStyle(status: string) {
  return {
    color: status === 'needs-review' ? WARNING : status === 'analyzing' ? ACCENT : SUCCESS,
    fontSize: 11,
    fontWeight: '700' as const,
    textTransform: 'capitalize' as const,
  }
}
