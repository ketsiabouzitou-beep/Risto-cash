import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Svg, Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { colors } from '../constants/colors';
import { fonts } from '../constants/typography';

interface ScoreGaugeProps {
  value: number;
  size?: 'sm' | 'lg';
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ value, size = 'lg' }) => {
  const dimensions = size === 'lg' ? 200 : 120;
  const strokeWidth = size === 'lg' ? 16 : 10;
  const radius = (dimensions - strokeWidth) / 2;
  const center = dimensions / 2;
  
  const percentage = Math.min(Math.max(value, 0), 100);
  const startAngle = 180;
  const endAngle = startAngle + (percentage / 100) * 180;
  
  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians)),
    };
  };
  
  const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return [
      'M', start.x, start.y,
      'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
    ].join(' ');
  };
  
  const getScoreColor = (score: number) => {
    if (score >= 90) return colors.greenDark;
    if (score >= 75) return colors.greenMid;
    if (score >= 60) return colors.yellow;
    if (score >= 40) return colors.yellowLight;
    return colors.redSoft;
  };
  
  const scoreColor = getScoreColor(value);
  
  return (
    <View style={[styles.container, { width: dimensions, height: dimensions / 2 + 20 }]}>
      <Svg width={dimensions} height={dimensions / 2 + 20}>
        <Defs>
          <LinearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={colors.redSoft} />
            <Stop offset="40%" stopColor={colors.yellow} />
            <Stop offset="70%" stopColor={colors.greenLight} />
            <Stop offset="100%" stopColor={colors.greenDark} />
          </LinearGradient>
        </Defs>
        
        {/* Background arc */}
        <Path
          d={describeArc(center, center, radius, 180, 360)}
          stroke={colors.surface2}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Value arc */}
        <Path
          d={describeArc(center, center, radius, startAngle, endAngle)}
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
      </Svg>
      
      <View style={[styles.scoreContainer, { top: dimensions / 2 - 10 }]}>
        <Text style={[styles.score, size === 'sm' && styles.scoreSmall]}>
          {value}
        </Text>
        <Text style={[styles.label, size === 'sm' && styles.labelSmall]}>/100</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  score: {
    fontFamily: fonts.hammersmith,
    fontSize: 48,
    color: colors.textDark,
    fontWeight: '400',
  },
  scoreSmall: {
    fontSize: 28,
  },
  label: {
    fontFamily: fonts.dmMono.medium,
    fontSize: 14,
    color: colors.textMuted,
  },
  labelSmall: {
    fontSize: 10,
  },
});
