import { View, StyleSheet } from 'react-native'
import { Text } from '@/components/ui/Text'
import { ACCENT, ACCENT_DIM, TEXT_PRIMARY, TEXT_SECONDARY } from '@/lib/theme'

type StreakCardProps = {
  streakDays: number
}

export function StreakCard({ streakDays }: StreakCardProps) {
  return (
    <View style={s.card}>
      <View style={s.badge}>
        <Text style={s.badgeValue}>{streakDays}</Text>
      </View>
      <View style={{ flex: 1, gap: 3 }}>
        <Text style={s.title}>Day streak</Text>
        <Text style={s.subtitle}>Consistent logging builds better estimates and better habits.</Text>
      </View>
    </View>
  )
}

const s = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  badge: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ACCENT_DIM,
    borderWidth: 1,
    borderColor: 'rgba(14,165,164,0.24)',
  },
  badgeValue: {
    color: ACCENT,
    fontSize: 18,
    fontWeight: '800',
  },
  title: {
    color: TEXT_PRIMARY,
    fontSize: 14,
    fontWeight: '700',
  },
  subtitle: {
    color: TEXT_SECONDARY,
    fontSize: 12,
    lineHeight: 18,
  },
})
