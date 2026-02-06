import { useCallback, useMemo, useRef, useState } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet, ViewToken } from 'react-native';
import { router } from 'expo-router';

import { Text, View } from '@/components/Themed';
import { track } from '@/integrations/analytics/analytics';
import { useFeatureFlag } from '@/integrations/featureFlags/featureFlags';
import type { Deal } from '../model/deal';
import type { DealsSortDirection, DealsSortKey } from '../logic/dealsListLogic';
import { DealListItem } from '../components/DealListItem';
import { DealsSpotlightDisabled } from '../components/DealsSpotlightDisabled';
import { SortFilterBar } from '../components/SortFilterBar';
import { useDealsSpotlightList } from '../hooks/useDealsSpotlight';

const SCORE_FILTER_PRESET = 85;

export function DealsSpotlightScreen() {
  const enabled = useFeatureFlag('showDealsSpotlight');

  const [sortKey, setSortKey] = useState<DealsSortKey>('price');
  const [direction, setDirection] = useState<DealsSortDirection>('asc');
  const [minScore, setMinScore] = useState<number | null>(null);

  const query = useMemo(() => ({ sortKey, direction, minScore }), [sortKey, direction, minScore]);
  const { deals, isLoading, error, refresh } = useDealsSpotlightList(query);

  const seenImpressions = useRef(new Set<string>());

  const onPressDeal = useCallback(
    (deal: Deal) => {
      track('deal_click', { dealId: deal.id, sortKey, direction, minScore: minScore ?? null });
      router.push({ pathname: '/deals-spotlight/[dealId]', params: { dealId: deal.id } });
    },
    [direction, minScore, sortKey]
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Deal>) => <DealListItem deal={item} onPress={onPressDeal} />,
    [onPressDeal]
  );

  const viewabilityConfig = useMemo(() => ({ itemVisiblePercentThreshold: 60 }), []);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: Array<ViewToken> }) => {
      for (const viewable of viewableItems) {
        if (!viewable.isViewable) continue;
        const deal = viewable.item as Deal | undefined;
        if (!deal) continue;
        if (seenImpressions.current.has(deal.id)) continue;
        seenImpressions.current.add(deal.id);
        track('deal_impression', {
          dealId: deal.id,
          position: viewable.index ?? null,
          sortKey,
          direction,
          minScore: minScore ?? null,
        });
      }
    }
  ).current;

  if (!enabled) return <DealsSpotlightDisabled />;

  if (isLoading) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Loading deals…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Failed to load deals</Text>
        <Text style={styles.body}>{error.message}</Text>
        <Text style={styles.link} onPress={refresh}>
          Retry
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SortFilterBar
        sortKey={sortKey}
        direction={direction}
        minScore={minScore}
        onChangeSortKey={(key) => setSortKey(key)}
        onToggleDirection={() => setDirection((d) => (d === 'asc' ? 'desc' : 'asc'))}
        onToggleMinScore={() => setMinScore((s) => (s == null ? SCORE_FILTER_PRESET : null))}
      />

      <FlatList
        data={deals}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onRefresh={refresh}
        refreshing={false}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
        contentContainerStyle={deals.length === 0 ? styles.emptyList : undefined}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.title}>No deals match your filter</Text>
            <Text style={styles.body}>Try clearing the score filter.</Text>
          </View>
        }
        initialNumToRender={8}
        windowSize={7}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyList: {
    flexGrow: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  body: {
    marginTop: 8,
    fontSize: 14,
    opacity: 0.8,
    textAlign: 'center',
  },
  link: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '700',
    color: '#2e78b7',
  },
});


