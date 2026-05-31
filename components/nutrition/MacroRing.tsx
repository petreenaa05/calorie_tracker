import { View, StyleSheet } from 'react-native'
import Svg, { Circle } from 'react-native-svg'
import { Text } from '@/components/ui/Text'
import { ACCENT, TEXT_PRIMARY, TEXT_SECONDARY } from '@/lib/theme'

type MacroRingProps = {
  label: string
  value: number
  goal: number
  color: string
  unit: string
}

export function MacroRing({ label, value, goal, color, unit }: MacroRingProps) {
  const size = 104
  const strokeWidth = 10
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progress = goal > 0 ? Math.min(1, value / goal) : 0
  const dashOffset = circumference - circumference * progress

  return (
    <View style={s.card}>
      <View style={s.ringWrap}>
        <Svg width={size} height={size}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={dashOffset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>
        <View style={s.centerLabel}>
          <Text style={s.value}>{Math.round(value)}</Text>
          <Text style={s.unit}>{unit}</Text>
        </View>
      </View>
      <Text style={s.label}>{label}</Text>
      <Text style={[s.goal, { color: TEXT_SECONDARY }]}>{Math.round(goal)} target</Text>
    </View>
  )
}

const s = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  ringWrap: {
    width: 104,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerLabel: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    color: TEXT_PRIMARY,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  unit: {
    color: TEXT_SECONDARY,
    fontSize: 11,
    marginTop: -1,
  },
  label: {
    color: TEXT_PRIMARY,
    fontSize: 13,
    fontWeight: '700',
  },
  goal: {
    fontSize: 11,
  },
})
