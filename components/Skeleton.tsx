import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  style?: any;
}

export const Skeleton: React.FC<SkeletonProps> = ({ width, height = 16, style }) => {
  return (
    <View
      style={[
        styles.skeleton,
        { width: width || '100%', height },
        style,
      ]}
    />
  );
};

export const CardSkeleton: React.FC = () => (
  <View style={styles.card}>
    <Skeleton width={40} height={40} style={styles.avatar} />
    <View style={styles.cardContent}>
      <Skeleton width={150} height={16} style={styles.title} />
      <Skeleton width={100} height={12} style={styles.subtitle} />
    </View>
  </View>
);

export const ListSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <CardSkeleton key={i} />
    ))}
  </>
);

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.surface2,
    borderRadius: 8,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    borderRadius: 20,
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    width: '60%',
  },
});
