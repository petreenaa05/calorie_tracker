import { View, StyleSheet } from 'react-native'
import Svg, { G, Rect, Text as SvgText } from 'react-native-svg'
import { Text } from '@/components/ui/Text'
import { TEXT_PRIMARY, TEXT_SECONDARY, ACCENT } from '@/lib/theme'
import type { WeeklyPoint } from '@/lib/nutrition'

type WeeklyMacroChartProps = {
  data: WeeklyPoint[]
}

export function WeeklyMacroChart({ data }: WeeklyMacroChartProps) {
  const width = 312
  const height = 142
  const barWidth = 24
  const barGap = 14
  const maxCalories = Math.max(...data.map((point) => point.calories), 1)

  return (
    <View style={s.card}>
      <View style={s.header}>
        <Text style={s.title}>Weekly calories</Text>
        <Text style={s.sub}>Last 7 days</Text>
      </View>
      <Svg width={width} height={height}>
        {data.map((point, index) => {
          const barHeight = Math.max(12, (point.calories / maxCalories) * 94)
          const x = 8 + index * (barWidth + barGap)
          const y = 110 - barHeight
          const isToday = index === data.length - 1

          return (
            <G key={point.label}>
              <Rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx={10}
                fill={isToday ? ACCENT : 'rgba(255,255,255,0.14)'}
              />
              <SvgText
                x={x + barWidth / 2}
                y={128}
                fill="rgba(255,255,255,0.56)"
                fontSize="10"
                textAnchor="middle"
              >
                {point.label}
              </SvgText>
              <SvgText
                x={x + barWidth / 2}
                y={y - 8}
                fill="rgba(255,255,255,0.75)"
                fontSize="9"
                textAnchor="middle"
              >
                {Math.round(point.calories / 10)}
              </SvgText>
            </G>
          )
        })}
      </Svg>
    </View>
  )
}

const s = StyleSheet.create({
  card: {
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: TEXT_PRIMARY,
    fontSize: 14,
    fontWeight: '700',
  },
  sub: {
    color: TEXT_SECONDARY,
    fontSize: 11,
  },
})
