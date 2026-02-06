import { StyleSheet } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';

import { Text, View } from '@/components/Themed';
import { useFeatureFlag } from '@/integrations/featureFlags/featureFlags';
import { DealsSpotlightDisabled } from '../components/DealsSpotlightDisabled';
import { useDealDetails } from '../hooks/useDealsSpotlight';
import { formatPriceEUR } from '../ui/format';

export function DealDetailsScreen() {
  const enabled = useFeatureFlag('showDealsSpotlight');
  const { dealId } = useLocalSearchParams<{ dealId?: string }>();

  const { deal, isLoading, error, refresh } = useDealDetails(dealId ?? null);

  if (!enabled) return <DealsSpotlightDisabled />;

  if (isLoading) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Deal' }} />
        <Text style={styles.title}>Loading deal…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Deal' }} />
        <Text style={styles.title}>Failed to load deal</Text>
        <Text style={styles.body}>{error.message}</Text>
        <Text style={styles.link} onPress={refresh}>
          Retry
        </Text>
      </View>
    );
  }

  if (!deal) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Deal' }} />
        <Text style={styles.title}>Deal not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: deal.title }} />

      <Text style={styles.headline}>{deal.title}</Text>

      <View style={styles.card}>
        <Row label="Price" value={formatPriceEUR(deal.price)} />
        <Row label="Discount" value={`${deal.discountPercentage}%`} />
        <Row label="Refurbed score" value={`${deal.refurbedScore}/100`} />
        <Row label="Category" value={deal.category} />
        <Row label="Rating" value={`${deal.rating.toFixed(1)} / 5`} />
      </View>

      <Text style={styles.sectionTitle}>Details</Text>
      <Text style={styles.body}>{deal.description}</Text>
    </View>
  );
}

function Row(props: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{props.label}</Text>
      <Text style={styles.rowValue}>{props.value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  headline: {
    fontSize: 20,
    fontWeight: '800',
  },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.15)',
    borderRadius: 12,
    padding: 12,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowLabel: {
    fontSize: 13,
    fontWeight: '700',
    opacity: 0.75,
  },
  rowValue: {
    fontSize: 13,
    fontWeight: '700',
  },
  sectionTitle: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: '800',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  body: {
    fontSize: 14,
    opacity: 0.85,
  },
  link: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '700',
    color: '#2e78b7',
  },
});


