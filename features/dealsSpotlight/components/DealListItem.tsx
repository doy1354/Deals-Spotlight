import { memo } from 'react';
import { Pressable, StyleSheet, View as RNView } from 'react-native';

import { Text, View, useThemeColor } from '@/components/Themed';
import type { Deal } from '../model/deal';
import { formatPriceEUR } from '../ui/format';

type Props = {
  deal: Deal;
  onPress: (deal: Deal) => void;
};

export const DealListItem = memo(function DealListItem({ deal, onPress }: Props) {
  const tint = useThemeColor({}, 'tint');

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(deal)}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <View style={styles.topRow}>
        <Text style={styles.title}>{deal.title}</Text>
        <Text style={styles.price}>{formatPriceEUR(deal.price)}</Text>
      </View>

      <RNView style={styles.metaRow}>
        <Badge label={`${deal.discountPercentage}% off`} color={tint} />
        <Badge label={`Score ${deal.refurbedScore}/100`} color={tint} />
      </RNView>
    </Pressable>
  );
});

function Badge(props: { label: string; color: string }) {
  return (
    <RNView style={[styles.badge, { borderColor: props.color }]}>
      <Text style={styles.badgeText}>{props.label}</Text>
    </RNView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.12)',
  },
  pressed: {
    opacity: 0.7,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
    flexWrap: 'wrap',
  },
  badge: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});


