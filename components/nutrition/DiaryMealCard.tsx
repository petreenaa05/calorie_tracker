import { Image, Pressable, StyleSheet, View } from 'react-native'
import { router } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { Card } from '@/components/ui/Card'
import { Text } from '@/components/ui/Text'
import { ACCENT, SUCCESS, WARNING, TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY } from '@/lib/theme'
import type { MealEntry } from '@/lib/nutrition'

type DiaryMealCardProps = {
  entry: MealEntry
}

export function DiaryMealCard({ entry }: DiaryMealCardProps) {
  const statusColor = entry.status === 'needs-review' ? WARNING : entry.status === 'analyzing' ? ACCENT : SUCCESS

  return (
    <Pressable onPress={() => router.push(`/diary/${entry.id}`)} style={({ pressed }) => pressed && { opacity: 0.76 }}>
      <Card style={s.card}>
        <Image source={{ uri: entry.photoUri }} style={s.image} />
        <View style={s.body}>
          <View style={s.topRow}>
            <View style={{ flex: 1 }}>
              <Text style={s.title}>{entry.title}</Text>
              <Text style={s.subtitle}>{entry.mealType} · {new Date(entry.createdAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</Text>
            </View>
            <View style={[s.statusPill, { borderColor: `${statusColor}55`, backgroundColor: `${statusColor}14` }]}>
              <Text style={[s.statusText, { color: statusColor }]}>{entry.status}</Text>
            </View>
          </View>

          <Text style={s.summary}>{entry.summary}</Text>

          <View style={s.metrics}>
            <Metric label="Cal" value={entry.calories} />
            <Metric label="P" value={entry.protein} />
            <Metric label="C" value={entry.carbs} />
            <Metric label="F" value={entry.fat} />
          </View>
        </View>
      </Card>
    </Pressable>
  )
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <View style={s.metric}>
      <Text style={s.metricLabel}>{label}</Text>
      <Text style={s.metricValue}>{Math.round(value)}</Text>
    </View>
  )
}

const s = StyleSheet.create({
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 170,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  body: {
    gap: 10,
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  title: {
    color: TEXT_PRIMARY,
    fontSize: 15,
    fontWeight: '700',
  },
  subtitle: {
    color: TEXT_SECONDARY,
    fontSize: 12,
    marginTop: 2,
  },
  statusPill: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 10.5,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  summary: {
    color: TEXT_SECONDARY,
    fontSize: 12.5,
    lineHeight: 18,
  },
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  metric: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  metricLabel: {
    color: TEXT_TERTIARY,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  metricValue: {
    color: TEXT_PRIMARY,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 3,
  },
})
